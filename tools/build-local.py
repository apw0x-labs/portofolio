"""Bundle the project's simple ES modules into a classic script for file:// previews.
Run python tools/build-local.py after editing JS. No npm dependencies.
Modules use only named, static imports and named function/const exports.
"""
from pathlib import Path
import re, runpy
runpy.run_path(str(Path(__file__).resolve().with_name("build-content.py")))
root=Path(__file__).resolve().parents[1]/'assets/js'
order=['data','ui','preferences','navigation','command-palette','projects','certificates','contact','motion','editorial','visual-lab','personal','main']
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
