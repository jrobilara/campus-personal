import sys,re,os,glob,html,urllib.parse as u
d=sys.argv[1]; B='/campus-personal/'; ids={}; malos={}; n=0
def leer(p):
    if p not in ids: ids[p]=open(p,encoding='utf8').read()
    return ids[p]
for p in glob.glob(d+'/**/*.html',recursive=True):
    pag='/'+os.path.relpath(p,d).replace('index.html','')
    for h in set(re.findall(r'\s(?:href|src)="([^"]+)"',leer(p))):
        h=html.unescape(h)
        if re.match(r'(https?:|mailto:|data:|javascript:|blob:)',h): continue
        n+=1; r=u.urljoin(B+pag[1:],h); s=u.urlsplit(r); f=u.unquote(s.path)
        if not f.startswith(B): malos.setdefault(('fuera de la base',h),[]).append(pag); continue
        q=os.path.join(d,f[len(B):]); q=os.path.join(q,'index.html') if os.path.isdir(q) or f.endswith('/') else q
        if not os.path.isfile(q): malos.setdefault(('no existe',h),[]).append(pag); continue
        if s.fragment and q.endswith('.html') and f'id="{u.unquote(s.fragment)}"' not in html.unescape(leer(q)): malos.setdefault(('sin ancla',h),[]).append(pag)
print(n,'enlaces internos;',len(malos),'malos')
for k,v in list(malos.items())[:25]: print(k,len(v),v[:3])
