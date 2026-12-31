"""Regression checks for the bilingual quote and acceptance documents."""
from pathlib import Path
from decimal import Decimal as D
import re

root = Path(__file__).resolve().parents[1]
pages = [root / path / 'index.md' for path in
         ('research/whatsapp-api/access','en/whatsapp-integration-options')]
license_usd = D('49') * D('1.10')
processing = D('0.005') * 12000
adjusted = license_usd + 100 * D('0.07')
assert license_usd < processing < adjusted
for path in pages:
    text = path.read_text(encoding='utf8')
    for n in (1, 2):
        replies = license_usd * n / D('0.005') - 10000
        assert format(replies, ',.0f') in text
    assert str(adjusted) in text and 'Marketing Messages API' in text
    assert all(name in text for name in ['Twilio','360dialog','Wati','HubSpot','SaleSmartly',
                                          'Gupshup','Infobip','Meta Cloud API','ChatApp'])
profiles = [p for p in (root/'evidence').glob('*.md') if p.name != 'README.md']
assert len(profiles) == 10
images = []
for path in profiles:
    text = path.read_text(encoding='utf8')
    refs = re.findall(r'!\[.+?\]\((https://resource-wangsu.helplook.net/[^)]+)\)', text)
    assert refs and '## 验收矩阵' in text and '未使用客户账号实测' in text, path
    assert 'https://help.salesmartly.com/docs/' in text and '/examples/' in text
    images.extend(refs)
assert len(set(images)) == len(images)
print(f'Quote sensitivity OK, {len(profiles)} profiles, {len(images)} distinct official screenshots')
