# uso: aplicarb.py <informe> <cantidad> <nota>; bloques ```text con el archivo antes entre acentos graves
import re,yaml,sys
V,esp,nota=sys.argv[1],int(sys.argv[2]),sys.argv[3]; t=open(V).read(); ar=None; n=0; buf={}; a=None
for m in re.finditer(r'`(src/content/[\w/.-]+\.(?:yaml|mdx))`|\*\*(Actual|Nuevo):\*\*\n\n(`{3,})\w*\n(.*?)\n\3(?=\n|$)',t,re.S):
    if m[1]: ar=m[1]; continue
    if m[2]=='Actual': a=m[4]; continue
    s=buf.get(ar) or open(ar).read(); assert a and s.count(a)==1,(ar,a and a[:90],s.count(a or '')); buf[ar]=s.replace(a,m[4]); n+=1; a=None
assert n==esp==t.count('**Actual:**'),(n,esp,t.count('**Actual:**'))
for f,s in buf.items(): yaml.safe_load(s if f.endswith('yaml') else s[4:s.index('\n---',4)])
for f,s in buf.items(): open(f,'w').write(s)
open(V,'w').write(t.rstrip()+f'\n\n## Cierre (2026-12-25, director)\n\n{nota}\n\nEstado: APROBADA · 0 abiertos\n'); print(n,'aplicados en',*buf,sep='\n ')
