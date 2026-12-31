"""Validate the canonical evidence ledger. Use --build to refresh the public views."""
import csv
import io
import json
import sys
from collections import defaultdict
from datetime import date
from pathlib import Path
from urllib.parse import urlsplit

root = Path(__file__).resolve().parents[1] / 'datasets/whatsapp-bsp-comparison'
with (root / 'evidence.csv').open(encoding='utf8', newline='') as f:
    rows = list(csv.DictReader(f))
assert len(rows) == 200
groups = defaultdict(dict)
links = set()
known = 0
for row in rows:
    name, key, fact, url, reviewed, status = (row[k] for k in
        ('provider','dimension','finding','source','review_date','status'))
    assert name and key and fact and key not in groups[name] and None not in row
    assert status in {'支持','条件','开发','第三方','不支持','部分','待核'}
    if status == '待核':
        assert fact == status and not url and not reviewed
    else:
        assert urlsplit(url).scheme == 'https' and urlsplit(url).hostname
        assert fact != '待核' and date.fromisoformat(reviewed)
        known += 1
        links.add(url)
    groups[name][key] = row

keys = list(next(iter(groups.values())))
assert len(groups) == 10 and len(keys) == 20
assert all(list(g) == keys for g in groups.values())
records = []
md = ['# WhatsApp 服务商逐项资料与适用条件', '',
      f'{known} 项有来源（含部分证据），{len(rows)-known} 项待核。点击状态查看该项原始资料。表格按产品分组，不能按行数排名。',
      '', '[比较入口](README.md) · [状态定义](methodology.md) · [完整来源表](evidence.csv)', '']
for name, entries in groups.items():
    records.append({'provider':name, **{k:v['finding'] for k,v in entries.items()}})
    md.extend(['## '+name, '', '|比较项|状态与来源|范围|核对日期|','|---|---|---|---|'])
    for k, r in entries.items():
        label = "[{}]({})".format(r['status'],r['source']) if r['source'] else '待核'
        md.append('|{}|{}|{}|{}|'.format(k,label,r['finding'],r['review_date'] or '—'))
    md.append('')

buf = io.StringIO()
writer = csv.DictWriter(buf, fieldnames=['provider'] + keys, lineterminator=chr(10))
writer.writeheader()
writer.writerows(records)
views = {'providers.csv':buf.getvalue(),
         'providers.json':json.dumps(records,ensure_ascii=False,indent=2),
         'sources.md':chr(10).join(md)}
for path, content in views.items():
    target = root / path
    expected = content.rstrip() + chr(10)
    if '--build' in sys.argv:
        target.write_bytes(expected.encode())
    assert expected == target.read_text(encoding='utf8'), path
assert json.loads(views['providers.json']) == list(csv.DictReader(io.StringIO(buf.getvalue())))
print(f'200 fields aligned, {known} sourced, {len(links)} URLs, {200-known} pending')
