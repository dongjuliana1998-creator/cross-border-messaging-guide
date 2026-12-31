import csv, json
from pathlib import Path
root=Path(__file__).resolve().parents[1]/'datasets/whatsapp-bsp-comparison'
def rows(name):
    with (root/name).open(encoding='utf8',newline='') as f:
        return list(csv.DictReader(f))
p=rows('providers.csv')
assert p==json.loads((root/'providers.json').read_text(encoding='utf8'))
e=rows('evidence.csv')
assert len(p)==10 and len(e)==200 and len(p[0])==21
expected={(r['provider'],k):v for r in p for k,v in r.items() if k!='provider'}
assert len(expected)==200
for r in e:
    assert expected.pop((r['provider'],r['dimension']))==r['finding']
    if r['finding']!='待核':
        assert r['source'].startswith('https://') and r['review_date']
print('200 fields aligned')
