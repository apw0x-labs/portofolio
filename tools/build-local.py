"""Bundle the project's simple ES modules into a classic script for file:// previews.
Run python tools/build-local.py after editing content, photos, CSS or JS.
No npm dependencies. Generated asset URLs use hashes of their file contents.
Modules use only named, static imports and named function/const exports.
"""
from pathlib import Path
import hashlib, html, re, runpy
from urllib.parse import parse_qsl, urlencode, urlsplit, urlunsplit
runpy.run_path(str(Path(__file__).resolve().with_name("build-content.py")))
project_root=Path(__file__).resolve().parents[1]
root=project_root/'assets/js'
order=['data','ui','preferences','navigation','command-palette','projects','certificates','contact','motion','editorial','visual-lab','personal','studio','main']
parts=['/* Generated from local source by tools/build-local.py. Edit source modules, not this file. */','(()=>{\n"use strict";\nconst modules=Object.create(null);']
for name in order:
    source=(root/(name+'.js')).read_text(encoding="utf-8")
    source=re.sub(r"^import\s+\{([^}]+)\}\s+from\s+'\./([^']+)\.js';",lambda m:'const {'+m[1]+'}=modules['+repr(m[2])+'];',source,flags=re.M)
    exports=re.findall(r'^export\s+(?:const|function)\s+(\w+)',source,re.M)
    source=re.sub(r'^export\s+','',source,flags=re.M)
    if re.search(r'^\s*(?:import|export)\s',source,re.M):raise ValueError('Unsupported module syntax in '+name)
    parts.append('modules['+repr(name)+']=(()=>{\n'+source+'\nreturn {'+','.join(exports)+'};\n})();')
parts.append('})();\n')
(root/'site.bundle.js').write_text('\n'.join(parts),encoding='utf-8')

# This runs AFTER bundling, so the script hash represents the final JS bytes.
# Updating a photo under the same name also updates its generated URLs and the
# runtime data inside the bundle. The source JSON and asset bytes stay intact.
extensions={'.css','.js','.webp','.jpg','.jpeg','.png','.avif','.gif','.svg','.pdf','.woff','.woff2'}
hashes={}
attribute=re.compile(r'\b(?P<name>src|href|poster)\s*=\s*(?P<quote>[\"\'])(?P<url>.*?)(?P=quote)',re.IGNORECASE)
def version_attribute(match):
    original=html.unescape(match.group('url'))
    try:parts=urlsplit(original)
    except ValueError:return match.group(0)
    if parts.scheme or parts.netloc or not parts.path.startswith('assets/'):return match.group(0)
    path=(project_root/parts.path).resolve()
    if not path.is_relative_to(project_root) or not path.is_file() or path.suffix.lower() not in extensions:return match.group(0)
    if path not in hashes:hashes[path]=hashlib.sha256(path.read_bytes()).hexdigest()[:12]
    query=[(key,value) for key,value in parse_qsl(parts.query,keep_blank_values=True) if key!='v']
    query.append(('v',hashes[path]))
    url=urlunsplit(('', '', parts.path, urlencode(query), parts.fragment))
    return f'{match.group("name")}={match.group("quote")}{html.escape(url,quote=True)}{match.group("quote")}'
for page in project_root.glob('*.html'):
    content=page.read_text(encoding='utf-8')
    page.write_text(attribute.sub(version_attribute,content),encoding='utf-8')
print(f'Bundle ready. {len(hashes)} local assets use content versions.')
