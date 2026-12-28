"""Run from any directory with Python 3 after editing the JSON catalog/master."""
from pathlib import Path
import json
root = Path(__file__).resolve().parents[1]
source, target, variable = 'catalog.json', 'solomon-data.js', 'SOLOMON_DATA'
data = json.loads((root / 'data' / source).read_text(encoding='utf-8'))
text = json.dumps(data, ensure_ascii=False, separators=(',', ':')).replace('</script', '<\\/script')
(root / 'data' / target).write_text('window.' + variable + '=' + text + ';\n', encoding='utf-8')
print('Updated', target)
