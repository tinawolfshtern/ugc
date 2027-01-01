"""Fingerprint the static export after the form has been configured."""
from hashlib import sha256
from pathlib import Path
import json
import re

site = Path('_site')
assets = site / 'assets'
digest = sha256()
for path in sorted(assets.rglob('*')):
    if path.is_file():
        digest.update(path.relative_to(assets).as_posix().encode())
        digest.update(sha256(path.read_bytes()).digest())
version = '?v=' + digest.hexdigest()[:16]


def version_images(text):
    # Also covers JS templates with computed image names.
    return re.sub(r'\.(?:jpg|webp|svg)\b', lambda match: match[0] + version, text)


page = site / 'index.html'
html = version_images(page.read_text())
core = ['assets/' + name + version for name in
        ('eye.svg', '54-420.webp', 'clip.webp', 'tina-full.webp')]
for name in ('style.css', 'cases.css', 'media.js', 'cases.js', 'site.js'):
    path = site / name
    body = version_images(path.read_text())
    path.write_text(body)
    url = name + '?v=' + sha256(body.encode()).hexdigest()[:16]
    html = html.replace('"' + name + '"', '"' + url + '"')
    core.append(url)
page.write_text(html)

worker = site / 'sw.js'
release = sha256(page.read_bytes() + worker.read_bytes()).hexdigest()[:16]
worker.write_text(worker.read_text()
                  .replace("const release = 'local';", f"const release = '{release}';")
                  .replace('const core = [];', 'const core = ' + json.dumps(core) + ';'))
