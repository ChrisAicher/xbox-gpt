from pathlib import Path
from urllib.parse import quote

root = Path(__file__).resolve().parent
source = (root / 'history.js').read_text(encoding='utf-8')
(root / 'bookmarklet.txt').write_text('javascript:' + quote(source, safe="()!~*'"), encoding='utf-8')
