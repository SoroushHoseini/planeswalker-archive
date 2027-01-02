"""Static archive integrity checks; run with Python 3, optionally Node for JS."""
from pathlib import Path
import json,re,xml.etree.ElementTree as ET,hashlib,subprocess,shutil
from html.parser import HTMLParser
root=Path(__file__).resolve().parents[1]
files=[p for p in root.rglob('*') if p.is_file() and '.git' not in p.parts]
dirs=[root]+[p for p in root.rglob('*') if p.is_dir() and '.git' not in p.parts]
max_entries=max(sum(x.name!='.git' for x in p.iterdir()) for p in dirs)
registry=json.loads((root/'characters/registry.json').read_text())
for row in registry:
    for key in ('icon','href'):assert (root/row[key]).is_file(),row
    assert row['href'] in (root/'index.html').read_text()
class Links(HTMLParser):
    def __init__(self):super().__init__();self.links=[]
    def handle_starttag(self,tag,attrs):
        self.links.extend(v for k,v in attrs if k in ('src','href') and v and not re.match(r'^(?:[a-z]+:|#|//)',v,re.I))
for p in [root/'index.html',root/'shared/rules/authority-scale.html']+[root/r['href'] for r in registry]:
    parser=Links();parser.feed(p.read_text())
    for link in parser.links:assert (p.parent/link.split('#')[0].split('?')[0]).exists(),(p,link)
svgs=[p for p in files if p.suffix=='.svg']
for p in svgs:assert ET.parse(p).getroot().tag.endswith('svg'),p
assert len({hashlib.sha256(p.read_bytes()).digest() for p in svgs})==len(svgs)
for r in registry:
    char=(root/r['href']).parent; manifest=json.loads((char/'data/art-manifest.json').read_text());
    # Alice's manifest has a different shape than Solomon's; traverse recursively for local asset paths.
    def paths(obj):
        if isinstance(obj,dict):
            for x in obj.values():yield from paths(x)
        elif isinstance(obj,list):
            for x in obj:yield from paths(x)
        elif isinstance(obj,str) and obj.startswith('assets/') and not '\n' in obj:yield obj
    count=0
    for path in paths(manifest):assert (char/path).is_file(),path;count+=1
    assert count>0
    print(r['name'],count,'manifest links')
sol=root/'characters/solomon'; records=json.loads((sol/'data/catalog.json').read_text()); assert len(records)==1038,len(records)
assert next(x for x in records if x['id']=='spell-absolute-epoch')['tier']=='15'
epoch=next(x for x in records if x['id']=='weapon-epoch-key'); assert epoch['tier'].endswith('T14') and epoch['section']=='WEAPONS — NORMAL LOADOUT'
assert '1,420' in epoch['body'] and 'internal mana reserve' in epoch['body'] and 'lock PP recovery' in epoch['body']
assert len(re.findall(r'^ULTIMATE:',epoch['body'],re.M))==2 and len(epoch['subart'])==2
assert (sol/epoch['artwork']).is_file() and all((sol/a['artwork']).is_file() for a in epoch['subart'])
assert next(x for x in records if x['id']=='spell-existential-reinforcement-ii')['tier']=='13'
alice=json.loads((root/'characters/alice/data/master.json').read_text()); assert len(alice['spells'])==616
assert next(x for x in alice['spells'] if x['id']=='spell-existential-reinforcement-ii')['bi_cost']==2
void=next(x for x in records if x['id']=='spell-create-void'); assert void['tier']=='13' and '150 mana + 5 PP' in void['body'] and 'Mastery: Mastered' in void['body']; assert (sol/void['artwork']).is_file()
r=next(x for x in records if x['id']=='ability-temporal-interdiction');assert r['tier']=='T13';assert 'no action, bonus action or reaction' in r['body'];assert 'eleven attempts leave 1 PP' in r['body'];assert 'no free reaction' not in r['body']
js=(sol/'data/solomon-data.js').read_text().strip();assert json.loads(js.removeprefix('window.SOLOMON_DATA=').removesuffix(';'))==records
for p in [sol/'reference/ai-text/Solomon_AI_01_Character_Rules_Lore.txt',sol/'reference/ai-text/Solomon_AI_04_Crossverse_Register.txt',sol/'data/crossverse.js']:
    s=p.read_text();assert not any(x in s for x in ['2 PP and one reaction','2 PP and reaction','2 PP and 1 available reaction','third hostile time effect after reactions are spent']),p
nix=root/'characters/nixie'; nd=json.loads((nix/'data/catalog.json').read_text()); nr=nd['records']; nm=json.loads((nix/'data/art-manifest.json').read_text())
assert len(nr)==340 and len({r['id'] for r in nr})==len(nr)
assert nd['character']['independent_spell_count']==0 and nd['character']['hp']==9228 and nd['character']['pp']==182
assert sum(r['group']=='Engineering' and r['section']=='Devices' for r in nr)==40
assert sum(r['group']=='Gear' and r['section']=='Modules' for r in nr)==20
assert sum(r['group']=='Gear' and r['section']=='Inventory' for r in nr)==28
assert sum(r['group']=='Abilities' for r in nr)==35
assert sum(r['group']=='Engineering' and r['section']=='Blueprints' for r in nr)==19
assert sum(r['group']=='Estate' for r in nr)==55
assert all(r['group'] in nd['navigation'] and r['section'] in nd['navigation'][r['group']] for r in nr)
assert all(r['kind']==next(x['group'] for x in nr if x['id']==r['id']) for r in nm)
illustrated=[r for r in nr if r.get('artwork')]
assert [r['id'] for r in nr if not r.get('artwork')]==['lore-transit-manifestation']
assert len(nm)==len(illustrated) and {r['artwork'] for r in nm}=={r['artwork'] for r in illustrated}
assert (nix/nd['body_map_preview']).is_file()
assert json.loads((nix/'data/nixie-data.js').read_text().strip().removeprefix('window.NIXIE_DATA=').removesuffix(';'))==nd
def ultimate_count(t):
    return max(0,(t-9)//2)
def named_ultimates(body):
    return [name.strip() for name in re.findall(r'^ULTIMATE:\s*([^|\n]+)',body,re.M)]
def check_ultimates(t,names,record_id):
    if t>=11:
        assert len(names)==ultimate_count(t) and len(set(names))==len(names) and all(names),(record_id,t,names)
assert [ultimate_count(t) for t in range(11,21)]==[1,1,2,2,3,3,4,4,5,5]
for x in alice['items']+alice['weapons']:
    if 'ARTIFACT' in x.get('tier',''):
        t=int(re.search(r'T(\d+)',x['tier']).group(1))
        check_ultimates(t,[u['name'] for u in x.get('ultimates',[])],x['id'])
for x in records:
    if 'ARTIFACT' in x.get('tier',''):
        t=int(re.search(r'T(\d+)',x['tier']).group(1))
        check_ultimates(t,named_ultimates(x['body']),x['id'])
for x in nr:
    if (x['group'] in ('Gear','Machines') or x['section'] in ('Installations','Stations') or x['id'] in ('workshop-mana-extraction-and-storage','workshop-universe-construction-apparatus','workshop-research-archives-and-logistics')) and re.search(r'T\d+',x['tier']):
        t=max(map(int,re.findall(r'T(\d+)',x['tier'])));check_ultimates(t,named_ultimates(x['body']),x['id'])
assert nd['character']['field_mana_capacity']==120000 and nd['character']['coat_ac']==52 and nd['character']['integrity']==120000
new_assets=[x for x in nr if x['id'].startswith('architect-')]
assert len(new_assets)==92
assert sum(x['tier']=='T14' for x in new_assets)==32
assert all('ACTIVE:' in x['body'] and 'ULTIMATE:' in x['body'] for x in new_assets)
assert all('force' in x['body'].lower() and 'mana capacity' in x['body'].lower() for x in new_assets if x['group']=='Machines')
assert 'natural 20' in next(x for x in records if x['id']=='ability-creative-resurgence')['body']
assert 'annihilated, unwilling' not in next(x for x in records if x['id']=='spell-true-resurrection')['body']
assert void['visualization']['kind']=='void-worldtube' and len(void['subart'])==6
assert all((sol/a['artwork']).is_file() for a in void['subart'])
assert all('DETAIL: '+s in void['body'] for s in ('Permanent excision','Transient excision','Reflecting boundary','Reference frames','Coherence and duration math'))
assert len(re.findall(r'^MODE:',epoch['body'],re.M))==7
eq=next(x for x in records if x['id']=='ability-multiversal-acclimatization')
assert eq['tier']=='T13' and 'T12 independent soul engraving' in eq['body']
assert 'T13 active genuine spark' in next(x for x in alice['abilities'] if x['id']=='abilities-multiversal-adaptation')['authority']
assert 'T13 with an active integrated genuine spark' in next(x for x in nr if x['id']=='faculties-ageless-spark')['body']
for data in (records,alice,nd):assert '305.011008649 ns' in json.dumps(data,ensure_ascii=False)
assert json.loads((root/'characters/alice/data/alice-data.js').read_text().strip().removeprefix('window.ALICE_DATA=').removesuffix(';'))==alice
if shutil.which('node'):
    subprocess.run(['node',str(root/'tools/test_worldtube_visual.js')],check=True)
    subprocess.run(['node',str(root/'tools/test_shared_display.js')],check=True)
    for p in files:
        if p.suffix=='.js':subprocess.run(['node','--check',str(p)],check=True,stdout=subprocess.DEVNULL)
print(f'{len(files)} files, {len(dirs)} directories, {len(svgs)} unique valid SVGs, maximum {max_entries} immediate directory entries')
