from pathlib import Path
import json
root=Path(__file__).resolve().parents[1]
data=json.loads((root/'data/catalog.json').read_text())
(root/'data/nixie-data.js').write_text('window.NIXIE_DATA='+json.dumps(data,ensure_ascii=False,separators=(',',':'))+';\n',encoding='utf-8')
