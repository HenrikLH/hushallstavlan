#!/usr/bin/env python3
# Testar notisdelen i kiosk/ljussensor.py utan väggdator: kryptering (RFC 8291), VAPID-signatur, händelser, timrar och /ha/push.
# Kör: python3 verktyg/push-test.py   (kräver python3-cryptography)
import sys; sys.dont_write_bytecode = True
import os, json, tempfile, threading, time, importlib.util, http.server, urllib.request
os.environ['HOME'] = tempfile.mkdtemp()
spec = importlib.util.spec_from_file_location('ls', os.path.join(os.path.dirname(__file__), '..', 'kiosk', 'ljussensor.py'))
L = importlib.util.module_from_spec(spec); spec.loader.exec_module(L)
ec, hashes, ser, dss, AESGCM = L.push_ec()

# 1. kryptering: dekryptera som telefonen gör
mot = ec.generate_private_key(ec.SECP256R1()); auth = os.urandom(16)
keys = {'p256dh': L.b64u(L.push_pub(mot)), 'auth': L.b64u(auth)}
body = L.push_kryptera(keys, b'{"titel":"hej"}')
salt, rs, n = body[:16], int.from_bytes(body[16:20], 'big'), body[20]; ep = body[21:21 + n]; ct = body[21 + n:]
assert rs == 4096 and n == 65
delad = mot.exchange(ec.ECDH(), ec.EllipticCurvePublicKey.from_encoded_point(ec.SECP256R1(), ep))
ikm = L.hkdf(auth, delad, b'WebPush: info\x00' + L.b64d(keys['p256dh']) + ep, 32)
klar = AESGCM(L.hkdf(salt, ikm, b'Content-Encoding: aes128gcm\x00', 16)).decrypt(L.hkdf(salt, ikm, b'Content-Encoding: nonce\x00', 12), ct, None)
assert klar == b'{"titel":"hej"}\x02', klar
print('ok kryptering')

# 2. VAPID: signaturen går att verifiera med den publika nyckeln, och nyckeln är densamma efter omstart
jwt, pub = L.push_jwt('https://web.push.apple.com')
h, c, s = jwt.split('.'); sig = L.b64d(s)
from cryptography.hazmat.primitives.asymmetric.utils import encode_dss_signature
ec.EllipticCurvePublicKey.from_encoded_point(ec.SECP256R1(), L.b64d(pub)).verify(encode_dss_signature(int.from_bytes(sig[:32], 'big'), int.from_bytes(sig[32:], 'big')), (h + '.' + c).encode(), ec.ECDSA(hashes.SHA256()))
assert json.loads(L.b64d(c))['aud'] == 'https://web.push.apple.com'
L.PUSH['k'] = None; L.PUSH['d'] = None; assert L.push_jwt('https://x')[1] == pub, 'nyckeln sparas'
assert oct(os.stat(L.PUSH_FIL).st_mode)[-3:] == '600'
print('ok vapid')

# 3. händelser
L.PUSH['forra'] = None
D = lambda r, d: {'apparater': [{'id': 'vacuum.r', 'typ': 'robot', 'n': 'Robbie', 'st': r}, {'id': 'disk', 'typ': 'disk', 'n': 'Diskmaskinen', 'st': d}]}
assert L.push_kolla(D('docked', 'run')) == []
assert L.push_kolla(D('cleaning', 'run')) == []
u = L.push_kolla(D('returning', 'finished')); assert [x[0] for x in u] == ['klar'] and 'plocka ur' in u[0][2], u
u = L.push_kolla(D('docked', 'finished')); assert [x[1] for x in u] == ['Robbie är klar'], u
assert L.push_kolla(D('charging', 'ready')) == [], 'ingen dubbel'
u = L.push_kolla(D('error', 'ready')); assert u[0][1] == 'Robbie behöver hjälp'
print('ok händelser')

# 4. /ha/push över http, med falsk push-server
skickat = []
L.push_skicka_en = lambda sub, msg: skickat.append((sub['endpoint'], msg)) or True
srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), L.H); threading.Thread(target=srv.serve_forever, daemon=True).start()
url = 'http://127.0.0.1:%d/ha/push' % srv.server_port
def anrop(data=None, origin='https://henriklh.github.io'):
    r = urllib.request.Request(url, data=json.dumps(data).encode() if data is not None else None, headers={'Origin': origin} if origin else {})
    try:
        with urllib.request.urlopen(r) as s: return s.status, json.loads(s.read())
    except urllib.error.HTTPError as e: return e.code, json.loads(e.read())
k, j = anrop(); assert k == 200 and j['nyckel'] == pub
assert anrop(origin=None)[0] == 403 and anrop({'prenum': {}}, origin='https://ond.example')[0] == 403
assert anrop({'prenum': {'endpoint': 'http://x'}})[0] == 400
sub = {'endpoint': 'https://web.push.apple.com/abc', 'keys': keys}
k, j = anrop({'prenum': sub, 'vill': ['robot', 'tm', 'skräp'], 'timers': [{'id': 't1', 't': time.time() + 1.5, 'titel': 'Pastan'}], 'test': 1})
assert k == 200 and j['ok'] and skickat[-1][1]['tag'] == 'test', (k, j, skickat)
assert L.push_las()['prenum'][0]['vill'] == ['robot', 'tm']
assert L.push_skicka('klar', 'x', 'y') == 0, 'vill inte ha disk'
assert L.push_skicka('robot', 'x', 'y') == 1
print('ok http')

# 5. timern skickas av bevakaren när tiden är ute, en gång
L.ha_uppdatera = lambda: None; L.HA['fragad'] = time.time(); n0 = len(skickat)
threading.Thread(target=L.push_bevakare, daemon=True).start(); time.sleep(4.5)
tm = [m for e, m in skickat[n0:] if m['tag'] == 'tm-t1']
assert len(tm) == 1 and tm[0]['titel'] == 'Pastan är klar', skickat[n0:]
assert L.push_las()['prenum'][0]['timers'] == []
# 6. borttagen prenumeration (410) rensas, och bort tar bort
L.push_skicka_en = lambda sub, msg: None
assert L.push_skicka('robot', 'x', 'y') == 0 and L.push_las()['prenum'] == []
anrop({'prenum': sub}); assert len(L.push_las()['prenum']) == 1
anrop({'bort': sub['endpoint']}); assert L.push_las()['prenum'] == []
print('ok timer och städning')

# 7. planen från väggskärmen: skickas en gång, bara till den som vill, inte om den är för gammal
L.push_skicka_en = lambda sub, msg: skickat.append((sub['endpoint'], msg)) or True
anrop({'prenum': sub, 'vill': ['dag', 'kal']}); nu = time.time(); n0 = len(skickat)
k, j = anrop({'plan': [{'id': 'dag-1', 'typ': 'dag', 't': nu - 5, 'titel': 'Måndag', 'text': 'Middag: Soppa'},
                       {'id': 'mat-1', 'typ': 'mat', 't': nu - 5, 'titel': 'Ikväll'},
                       {'id': 'kal-gammal', 'typ': 'kal', 't': nu - 3600, 'titel': 'För sent'},
                       {'id': 'kal-sen', 'typ': 'kal', 't': nu + 3600, 'titel': 'Senare'}, {'typ': 'skräp'}]})
assert k == 200 and j['n'] == 3, j   # mat finns inte längre
L.push_plan_skicka(time.time()); time.sleep(.3); L.push_plan_skicka(time.time()); time.sleep(.3)
ny = [m['titel'] for e, m in skickat[n0:]]
assert ny == ['Måndag'], ny
assert 'kal-gammal' in L.push_las()['skickat'] and 'kal-sen' not in L.push_las()['skickat']
# äldre prenumeration utan kand får nya typer, uttryckliga val respekteras
assert set(L.push_vill({'vill': ['klar']})) == {'klar', 'dag', 'vecka', 'kal', 'att', 'fod', 'slack'}
assert L.push_vill({'vill': ['klar'], 'kand': list(L.PUSH_TYPER)}) == ['klar']
# dagen med datum: klockslaget kommer från telefonens val
idag = time.strftime('%Y-%m-%d'); n0 = len(skickat)
anrop({'prenum': sub, 'vill': ['dag'], 'tid': {'dag': '00:01'}})
anrop({'plan': [{'id': 'dag-' + idag, 'typ': 'dag', 'd': idag, 't': 0, 'titel': 'Idag'}]})
L.push_plan_skicka(L.push_kl(L.push_las()['prenum'][0], 'dag', idag) + 30); L.push_plan_skicka(time.time()); time.sleep(.3)
assert [m['titel'] for e, m in skickat[n0:]] == ['Idag'], skickat[n0:]
# lampor: vid valt klockslag, en gång, bara om något lyser, med länk till Släck allt
L.HA['data'] = {'lampor': [{'n': 'Köket', 'on': True}, {'n': 'Hallen', 'on': False}]}
anrop({'prenum': sub, 'vill': ['slack'], 'tid': {'slack': '22:30'}}); n0 = len(skickat)
t = L.push_kl(L.push_las()['prenum'][0], 'slack', idag)
L.push_slack(t - 60); L.push_slack(t + 60); L.push_slack(t + 120); time.sleep(.3)
ny = [m for e, m in skickat[n0:]]
assert [m['titel'] for m in ny] == ['1 lampa tända'] and ny[0]['url'] == './?gor=slack', ny
print('ok plan och sena lampor')
print('ALLT OK')
