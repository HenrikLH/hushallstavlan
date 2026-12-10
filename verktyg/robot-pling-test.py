#!/usr/bin/env python3
# Dammsugarens start mot falsk-ha.py: bara inställningar som ändras skickas (varje kommando = ett pling i roboten, Henrik 6/12)
# och rumsordningen sparas i roboten (set_clean_sequence) före app_segment_clean, bara när den ändrats.
# Kör: python3 verktyg/robot-pling-test.py   (startar själv falsk-ha på port 18127 och använder en tillfällig HOME)
import importlib.util, json, os, subprocess, sys, tempfile, time, urllib.request
sys.dont_write_bytecode = True
ROT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.environ['HOME'] = tempfile.mkdtemp(); os.makedirs(os.environ['HOME'] + '/.config')
json.dump({'url': 'http://127.0.0.1:18127', 'token': 'test', 'lampor': [], 'scener': [], 'givare': []}, open(os.environ['HOME'] + '/.config/hushallstavlan-ha.json', 'w'))
fha = subprocess.Popen([sys.executable, ROT + '/verktyg/emu/falsk-ha.py', '18127']); time.sleep(.6)
spec = importlib.util.spec_from_file_location('ls', ROT + '/kiosk/ljussensor.py'); L = importlib.util.module_from_spec(spec); spec.loader.exec_module(L)
L.time.sleep = lambda s: None
fel = []
def koll(namn, ok, *info):
    print(('ok   ' if ok else 'FEL  ') + namn, *info); ok or fel.append(namn)
def ha(vag, data=None):
    r = urllib.request.Request('http://127.0.0.1:18127' + vag, method='POST' if data is not None else 'GET', data=json.dumps(data).encode() if data is not None else None, headers={'Authorization': 'Bearer test'})
    return json.loads(urllib.request.urlopen(r).read() or b'null')
rob = lambda: next(a for a in L.ha_las(L.ha_cfg())['apparater'] if a['typ'] == 'robot')
installn = lambda log: [x for x in log if x[1] in ('select_option', 'set_fan_speed')]
try:
    c = L.ha_cfg(); a = rob(); ha('/api/services/select/select_option', {'entity_id': a['lageId'], 'option': 'vacuum'}); a = rob(); r1, r2 = [r['id'] for r in a['rum'][:2]]
    val = {'sug': a.get('sug'), 'rutt': a.get('rutt'), 'vatten': a.get('vatten')}
    n0 = len(ha('/logg'))
    L.ha_app_styr(c, dict(app=a['id'], gor='start', rum=[r2, r1], damm=[r2, r1], mopp=[], **val))
    log = ha('/logg')[n0:]
    koll('dammsugning med oförändrade val: inga inställningskommandon', not installn(log), installn(log))
    s = [x[2] for x in log if x[1] == 'send_command']
    koll('rumsordningen sparas före starten, valda rum först', len(s) == 2 and s[0]['command'] == 'set_clean_sequence' and s[0]['params'][:2] == [r2, r1] and s[1]['command'] == 'app_segment_clean' and s[1]['params'][0]['segments'] == [r2, r1], s)
    n0 = len(ha('/logg')); L.PLAN.clear()
    L.ha_app_styr(c, dict(app=a['id'], gor='start', rum=[r2, r1], damm=[r2, r1], mopp=[], **val))
    s = [x[2]['command'] for x in ha('/logg')[n0:] if x[1] == 'send_command']
    koll('samma ordning igen: ingen ny set_clean_sequence', s == ['app_segment_clean'], s)
    n0 = len(ha('/logg')); L.PLAN.clear()
    L.ha_app_styr(c, dict(app=a['id'], gor='start', rum=[r1], damm=[], mopp=[r1], **val))
    i = installn(ha('/logg')[n0:])
    koll('moppning: bara lägesbytet (inte vatten och rutt igen när de redan stämmer)', [x[2]['option'] for x in i] == ['mop'], i)
    # bara dammsugning när roboten står i läge vacuum med vattnet av: inget vattenflöde skickas (då byter roboten till
    # dammsug + mopp och tvättar moppen, Henrik 9/12)
    ha('/api/services/select/select_option', {'entity_id': a['lageId'], 'option': 'vacuum'})
    if a.get('vattenId'): ha('/api/services/select/select_option', {'entity_id': a['vattenId'], 'option': 'off'})
    n0 = len(ha('/logg')); L.PLAN.clear(); a = rob()
    L.ha_app_styr(c, dict(app=a['id'], gor='start', rum=[r1, r2], damm=[r1, r2], mopp=[], sug=val['sug'], rutt=val['rutt'], vatten='custom_water_flow'))
    i = installn(ha('/logg')[n0:])
    koll('dammsugning: inget vattenflöde eller moppläge skickas', not any(x[2].get('entity_id') in (a.get('vattenId'), a.get('ruttId')) for x in i), i)
    koll('planen minns vattnet Custom till moppningen', L.PLAN[a['id']]['val']['vatten'] == 'custom_water_flow' or 'custom_water_flow' not in (a.get('vattenAlt') or []), L.PLAN[a['id']]['val'])
finally:
    fha.terminate()
print('ALLT OK' if not fel else 'FEL: ' + ', '.join(fel)); sys.exit(1 if fel else 0)
