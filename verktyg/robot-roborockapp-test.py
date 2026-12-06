#!/usr/bin/env python3
# Körning startad i Roborock-appen (Henrik 6/12): rummen hittas via robotens position och kartans rum, markeras städade när
# roboten är hemma, och moppad yta läggs till tanken en gång även när roboten tvättar moppen flera gånger.
# Kör: python3 verktyg/robot-roborockapp-test.py   (ingen HA behövs: anropen fejkas)
import importlib.util, json, os, sys, tempfile
sys.dont_write_bytecode = True
ROT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.environ['HOME'] = tempfile.mkdtemp(); os.makedirs(os.environ['HOME'] + '/.config')
json.dump({'url': 'http://x', 'token': 't', 'lampor': [], 'scener': [], 'givare': []}, open(os.environ['HOME'] + '/.config/hushallstavlan-ha.json', 'w'))
spec = importlib.util.spec_from_file_location('ls', ROT + '/kiosk/ljussensor.py'); L = importlib.util.module_from_spec(spec); spec.loader.exec_module(L)
fel = []
def koll(namn, ok, *info):
    print(('ok   ' if ok else 'FEL  ') + namn, *info); ok or fel.append(namn)
E = 'vacuum.dammsugare'; KARTA = {'entity_id': 'image.k', 'attributes': {'rooms': {'16': {'x0': 0, 'y0': 0, 'x1': 100, 'y1': 100}, '17': {'x0': 100, 'y0': 0, 'x1': 300, 'y1': 100}}}}
st = {'vst': 'docked', 'lage': 'custom', 'yta': 0, 'pos': (50, 50)}; klocka = [1000.0]
L.nu_t = lambda: klocka[0]
def anrop(c, vag, data=None, tid=5):
    if vag == '/api/states': return [{'entity_id': E, 'state': st['vst']}, KARTA]
    if 'get_vacuum_current_position' in vag: return {'service_response': {E: {'x': st['pos'][0], 'y': st['pos'][1]}}}
    return []
L.ha_anrop = anrop
L.ha_hitta_appar = lambda c, alla: ([E], None)
L.ha_robot = lambda c, alla, e: {'vst': st['vst'], 'lage': st['lage'], 'yta': st['yta'], 'vatten': 'custom', 'rum': [{'id': 16}, {'id': 17}], 'lageAlt': ['vacuum', 'mop']}
L.ha_karta_info = lambda alla, p: KARTA
def steg(n, **k):
    st.update(k)
    for _ in range(n): klocka[0] += 31; L.ha_folj()
cfg = lambda: L.ha_cfg()
steg(1)
steg(3, vst='cleaning', lage='mop', yta=2, pos=(50, 50))     # rum 16
steg(3, yta=6, pos=(200, 50))                                 # rum 17
steg(1, vst='docked')                                         # tvättar moppen
s = cfg().get('stadat') or {}
koll('båda rummen moppade', s.get('16', {}).get('m') and s.get('17', {}).get('m'), s)
koll('tanken: 6 m² efter första vändan', (cfg().get('tank') or {}).get('m2') == 6, cfg().get('tank'))
steg(3, vst='cleaning', yta=9, pos=(200, 50))
steg(1, vst='docked')
koll('tanken: bara de nya 3 m² läggs till', (cfg().get('tank') or {}).get('m2') == 9, cfg().get('tank'))
steg(1, vst='cleaning', lage='vacuum', yta=1, pos=(50, 50)); steg(1, vst='docked')
koll('ny körning med mindre yta: dammsugning räknar inte tanken', (cfg().get('tank') or {}).get('m2') == 9, cfg().get('tank'))
koll('ett enda positionsprov räcker inte för städat rum', not (cfg().get('stadat') or {}).get('16', {}).get('v'), cfg().get('stadat'))
steg(1, vst='cleaning', lage='mop', yta=0.5, pos=(50, 50)); steg(1, yta=20); steg(1, vst='docked')
koll('ny moppning större än förra: hela ytan räknas', (cfg().get('tank') or {}).get('m2') == 29, cfg().get('tank'))
print('ALLT OK' if not fel else 'FEL: ' + ', '.join(fel)); sys.exit(1 if fel else 0)
