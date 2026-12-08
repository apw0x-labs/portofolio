"""Generate static HTML sections and JS metadata from assets/data/content.json.
Python standard library only. Run tools/build-local.py, which calls this module.
"""
from pathlib import Path
import hashlib, json, re, html
from urllib.parse import urlsplit
root=Path(__file__).resolve().parents[1]
d=json.loads((root/'assets/data/content.json').read_text(encoding='utf-8'))
config=d['siteConfig']; projects=d['projects']; experiences=d['experiences']; certs=d['certificates']; gallery=d['gallery']; commands=d['commands']
esc=lambda v:html.escape(str(v),quote=True)
warn=[]
def local(path,extensions=None):
    if not isinstance(path,str) or not path or path.startswith(('/', '\\')) or '\\' in path or any(c in path for c in ['?','#',':']):return ''
    p=(root/path).resolve()
    if not p.is_relative_to(root) or not p.is_file() or (extensions and p.suffix.lower() not in extensions):return ''
    return path
asset_hashes={}
def asset_url(path):
    """Version emitted assets by their bytes; source JSON always keeps plain paths."""
    valid=local(path)
    if not valid:return path
    if valid not in asset_hashes:
        asset_hashes[valid]=hashlib.sha256((root/valid).read_bytes()).hexdigest()[:12]
    return f'{valid}?v={asset_hashes[valid]}'
def version_data(value):
    """Copy runtime data and version only local images/documents, never page links."""
    if isinstance(value,dict):return {key:version_data(item) for key,item in value.items()}
    if isinstance(value,list):return [version_data(item) for item in value]
    if isinstance(value,str) and value.startswith('assets/') and local(value,images|{'.svg','.pdf'}):return asset_url(value)
    return value
def web(url):
    if not isinstance(url,str):return ''
    try:
        u=urlsplit(url)
        return url if u.scheme in ('https','http') and u.hostname and not u.username and not u.password and not any(ord(c)<32 or c=='\\' for c in url) else ''
    except ValueError:return ''
def dest(url):
    if web(url):return url
    if not isinstance(url,str):return ''
    return url if local(url.split('#')[0]) else ''
images={'.jpg','.jpeg','.png','.webp','.avif','.gif'}
def photo(path,optional=False):
    if not path:return ''
    valid=local(path,images)
    if not valid and not optional:warn.append('Foto tidak ditemukan/didukung: '+str(path))
    return valid
def img(path,title,cls='',eager=False):
    priority=' fetchpriority="high"' if eager else ''
    return f'<img class="{esc(cls)}" src="{esc(asset_url(path))}" alt="{esc(title)}" loading="{"eager" if eager else "lazy"}" decoding="async"{priority}/>'
def photo_link(path,title,group,cls=''):
    return f'<a class="photo-link {esc(cls)}" href="{esc(asset_url(path))}" data-photo-open data-photo-group="{esc(group)}" data-photo-title="{esc(title)}" aria-label="Buka foto: {esc(title)}">{img(path,title)}<span class="photo-expand" aria-hidden="true">+</span></a>'
def replace(s,key,value):
    a=f'<!-- V5:{key}:START -->'; b=f'<!-- V5:{key}:END -->'
    if s.count(a)!=1 or s.count(b)!=1:raise ValueError('Missing or duplicate HTML marker: '+key)
    return s.split(a,1)[0]+a+'\n'+value+'\n'+b+s.split(b,1)[1]
def external(url,label,cls='text-link'):
    return f'<a class="{cls}" href="{esc(asset_url(url))}" target="_blank" rel="noopener noreferrer">{esc(label)}</a>'
# Validate IDs and links early, so mistakes never silently produce broken navigation.
for collection in (projects,certs):
    ids=[x['id'] for x in collection]
    if len(ids)!=len(set(ids)) or not all(re.fullmatch(r'[a-z0-9-]+',i) for i in ids):raise ValueError('ID harus unik: huruf kecil, angka, dan tanda hubung.')
for p in projects:
    if p['category'] not in ('web','mobile'):raise ValueError('Kategori proyek harus web/mobile.')
    if not dest(p['href']):raise ValueError('Tautan proyek tidak valid: '+p['id'])
    if p.get('demo') and not web(p['demo']):raise ValueError('URL demo tidak valid: '+p['id'])
    if p.get('repository') and not web(p['repository']):raise ValueError('URL repository tidak valid: '+p['id'])
for e in experiences:
    if e['category'] not in ('athletics','campus') or not re.fullmatch(r'\d{4}',str(e['year'])):raise ValueError('Pengalaman: year harus 4 digit, category athletics/campus.')
# Filter missing photos and credentials gracefully. The source JSON is never rewritten.
portrait=photo(config.get('photo'))
visible_certs=[]
for c in certs:
    if photo(c['image']):visible_certs.append(c)
portrait_html=(f'<figure class="profile-portrait" data-portrait>{img(portrait,"Foto profil "+config["name"],eager=True)}<figcaption><span>{esc(config["name"])}</span><span>Sistem Informasi · Atletik</span></figcaption></figure>' if portrait else '')
portrait_control='<button type="button" class="portrait-toggle" data-portrait-toggle aria-pressed="true" hidden>Foto: ON</button>' if portrait else '<span>CODE × TRACK</span>'
rows=[]
for e in sorted(experiences,key=lambda x:str(x['year'])):
    path=photo(e.get('photo'))
    rows.append(f'<li class="timeline-item" data-category="{esc(e["category"])}" data-reveal data-timeline-item><time class="timeline-year" datetime="{esc(e["year"])}">{esc(e["year"])}</time><div class="timeline-body"><span class="category-label">{esc(e["label"])}</span><h3>{esc(e["title"])}</h3><p>{esc(e["description"])}</p>{photo_link(path,"Dokumentasi "+e["title"],"journey","timeline-photo") if path else ""}</div></li>')
certificate_html=[]
for c in visible_certs:
    image=esc(asset_url(c['image'])); ident=esc(c['id']); title=esc(c['title']); date=esc(c['date']); label=esc(c['dateLabel']); issuer=esc(c.get('shortIssuer',c['issuer'])); verify=web(c.get('verifyUrl'))
    attrs=f'data-certificate-id="{ident}" data-certificate-open href="{image}"'
    certificate_html.append(f'<article class="certificate-card" data-reveal><a class="certificate-thumbnail" {attrs} aria-label="Pratinjau sertifikat {title}">{img(c["image"],"Sertifikat "+c["title"])}</a><div class="certificate-body"><div class="certificate-meta"><span>{issuer}</span><time datetime="{date}">{label}</time></div><h3>{title}</h3><p>{esc(c.get("description",""))}</p><div class="certificate-actions"><a class="text-link" {attrs}>Pratinjau dokumen</a>{external(verify,"Verifikasi") if verify else ""}</div></div></article>')
frames=[]
field_categories=set()
for item in gallery:
    path=photo(item.get('image'),item.get('optional',False))
    if path:field_categories.add(item.get("category","Dokumentasi"));frames.append(f'<figure class="field-frame" data-reveal>{photo_link(path,item["title"],"field")}<figcaption><span>{esc(item.get("category","Dokumentasi"))}</span><strong>{esc(item["title"])}</strong></figcaption></figure>')
gallery_html=('<div class="field-gallery" data-reveal><div class="field-heading"><div><p class="eyebrow">FIELD NOTES / DOKUMENTASI</p><h3>'+('Di balik lintasan.' if field_categories=={'Atletik'} else 'Di balik proses.')+'</h3></div><p>Cuplikan proses dan aktivitas. Pilih foto untuk melihat lebih dekat.</p><div class="field-controls"><button type="button" class="button button-secondary" data-gallery-prev hidden>Sebelumnya</button><button type="button" class="button button-secondary" data-gallery-next hidden>Berikutnya</button></div></div><div class="field-grid">'+''.join(frames)+'</div></div>') if frames else ''
social=[]
for key,label in [('github','GitHub'),('linkedin','LinkedIn'),('instagram','Instagram')]:
    u=web(config.get('socials',{}).get(key,''))
    if u:social.append(external(u,label))
    elif config.get('socials',{}).get(key):warn.append(f'{label}: isi URL lengkap untuk menampilkan tautan.')
cv=local(config.get('cv'),images|{'.pdf'})
if cv:social.append(external(cv,'Lihat CV'))
el=''
if portrait:el=f'<div class="contact-identity">{img(portrait,"Foto profil "+config["name"])}<div><strong>{esc(config["name"])}</strong><span>Information Systems × Athletics</span></div></div>'
social_html=el+'<div class="social-links">'+''.join(social)+'</div>'
# Current three handcrafted showcases stay intact. New projects receive generic, static cards.
original={'inventa','libconnect','atletik-tracker-pro'}
extras=[p for p in projects if p['id'] not in original]
def shots(p,mode=''):
    cards=[]
    for i,item in enumerate(p.get('screenshots',[]),1):
        path=photo(item.get('image'),item.get('optional',False))
        if path:cards.append(f'<figure>{photo_link(path,item.get("title",p["title"]+" / "+str(i)),p["id"]+"-"+mode)}<figcaption>{esc(item.get("title",p["title"]))}</figcaption></figure>')
    return '<div class="project-shots '+('detail-shots shell' if mode=='detail' else '')+'" data-reveal><h3>Screenshot asli</h3><div class="shot-grid">'+''.join(cards)+'</div></div>' if cards else ''
def generic(p,i,home):
    ident=esc(p['id']); title=esc(p['title']); href=esc(p['href']); category=esc(p['category'].upper()); tech=''.join('<li>'+esc(t)+'</li>' for t in p['technologies']); attrs=' target="_blank" rel="noopener noreferrer"' if web(p['href']) else ''
    return f'<article class="project-card generic-project" {"id="+chr(34)+ident+chr(34) if home else ""} data-project-card data-project-id="{ident}" data-category="{esc(p["category"])}" data-reveal><div class="project-body"><span class="category-label">{category}</span><h3><a href="{href}"{attrs}>{title}</a></h3><p>{esc(p["summary"])}</p><ul class="tech-list">{tech}</ul><a class="text-link" href="{href}"{attrs}>Lihat proyek</a></div>{shots(p,"home" if home else "catalog")}</article>'
# Preserve the original designed card text, but refresh metadata and optional screenshots.
if not original.issubset({p['id'] for p in projects}):raise ValueError('Tiga proyek bawaan masih memiliki showcase khusus di HTML. Jangan hapus ID bawaan dari content.json sebelum menghapus kartu HTML-nya.')
work_index=''.join(f'<a href="#{esc(p["id"])}"><span>{esc(p["category"].upper())}</span><strong>{esc(p["title"].split(" — ")[0])}</strong></a>' for p in projects)
files={name:(root/name).read_text(encoding='utf-8') for name in ['index.html','karya.html','proyek-inventa.html','proyek-libconnect.html']}
for k,v in {'portrait':portrait_html,'portrait-control':portrait_control,'experiences':''.join(rows),'experience-count':f'{len(rows)} peristiwa','certificates':''.join(certificate_html),'gallery':gallery_html,'socials':social_html,'work-index':work_index,'extra-featured':''.join(generic(p,i,True) for i,p in enumerate(extras,len(original)+1))}.items():files['index.html']=replace(files['index.html'],k,v)
for k,v in {'project-count':f'{len(projects)} karya','extra-catalogue':''.join(generic(p,i,False) for i,p in enumerate(extras,len(original)+1))}.items():files['karya.html']=replace(files['karya.html'],k,v)
for p in projects:
    if p['id'] not in original:continue
    for f,mode in [('index.html','home'),('karya.html','catalog')]:files[f]=replace(files[f],'shots-'+p['id'],shots(p,mode))
    if p['id'] in ('inventa','libconnect'):
        f='proyek-'+p['id']+'.html'; files[f]=replace(files[f],'detail-shots-'+p['id'],shots(p,'detail'))
# Derive searchable entries for added projects, experiences and certificates.
for p in extras:commands.append({'title':p['title'],'subtitle':p['summary'],'href':p['href'],'keywords':' '.join(p['technologies'])})
for c in visible_certs:commands.append({'title':c['title'],'subtitle':c['issuer'],'href':'index.html#sertifikat','keywords':'sertifikat '+c['dateLabel']})
for e in experiences:commands.append({'title':e['title'],'subtitle':e['label']+' · '+str(e['year']),'href':'index.html#perjalanan','keywords':e['description']})
for f,s in files.items():(root/f).write_text(s,encoding='utf-8')
js='// GENERATED from assets/data/content.json. Run tools/build-local.py.\n'
for name,value in [('siteConfig',config),('projects',projects),('certificates',visible_certs),('commands',commands)]:js+=f'export const {name} = {json.dumps(version_data(value),ensure_ascii=False,indent=2)};\n'
(root/'assets/js/data.js').write_text(js,encoding='utf-8')
for msg in sorted(set(warn)):print('CATATAN:',msg)
print(f'Content: {len(projects)} projects, {len(rows)} experiences, {len(visible_certs)} certificates, {len(frames)} gallery photos.')
