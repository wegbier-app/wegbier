# the test copy: same app, own folder, own saved data, no statistics, not for search engines
import re,os,hashlib,sys
S,O=sys.argv[1],sys.argv[2]
os.makedirs(O+'/i18n',exist_ok=True)
s=open(S+'/index.html').read()
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a); s=s.replace(a,b)
s=re.sub(r"([\"'(])(img|en|about)/",r"\1../\2/",s)
s=s.replace('wegbier_','wegbiertest_')
v=hashlib.md5(open(S+'/i18n/pt.js','rb').read()+open(S+'/i18n/de.js','rb').read()).hexdigest()[:8]
r("""<script src="i18n/'+lang+'.js">""","""<script src="i18n/'+lang+'.js?v="""+v+"""">""")
r("""<script src="i18n/'+lang+'-'""","""<script src="../i18n/'+lang+'-'""")
r("var GOATCOUNTER='wegbier';","var GOATCOUNTER='';")
r('<link rel="manifest" href="manifest.webmanifest">','<meta name="robots" content="noindex">')
s=re.sub(r"<title>[^<]*</title>","<title>TEST · wegbier</title>",s,count=1)
s=s.replace("document.title=tr(","document.title='TEST · '+tr(")
i=s.index("if('serviceWorker' in navigator&&(location.protocol");j=s.index("\n",i);print(s[i:j]);s=s[:i]+s[j:]
open(O+'/index.html','w').write(s)
for l in('pt','de'): open(f'{O}/i18n/{l}.js','w').write(open(f'{S}/i18n/{l}.js').read())
