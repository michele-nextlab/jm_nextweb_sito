# Scarica i caratteri (solo latino) usati dai siti: python3 anteprima/_gen/font.py
import json,re,subprocess,os,urllib.parse,hashlib
from concurrent.futures import ThreadPoolExecutor
G=os.path.dirname(os.path.abspath(__file__));F=G+'/../fonts/'
need=json.loads(subprocess.check_output(['node','-e',"const s=require('"+G+"/genera.js');console.log(JSON.stringify([...new Set(s.flatMap(x=>x.font))]))"]))
J=G+'/fonts.json';have=json.load(open(J)) if os.path.exists(J) else {}
UA='Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 Chrome/130 Safari/537.36'
def get(u,b=False):
    r=subprocess.run(['curl','-sf','-m','30','-A',UA,u],capture_output=True);return r.stdout if b else r.stdout.decode()
def one(n):
    css=''
    for ax in (':wght@300..800',':wght@400..700',':wght@400;600',''):
        css=get('https://fonts.googleapis.com/css2?family='+urllib.parse.quote_plus(n)+ax+'&display=swap')
        if '@font-face' in css: break
    out=[]
    for sub,blk in re.findall(r'/\* ([\w-]+) \*/\s*(@font-face \{.*?\})',css,re.S):
        if sub!='latin':continue
        u=re.search(r'url\((.*?)\)',blk).group(1);w=re.search(r'font-weight: ([^;]+)',blk).group(1);d=get(u,True)
        f=re.sub(r'\W','',n)+'-'+hashlib.md5(d).hexdigest()[:6]+'.woff2';open(F+f,'wb').write(d);out.append({'w':w,'f':f})
    return n,out
with ThreadPoolExecutor(8) as p:
    for n,o in p.map(one,[x for x in need if x not in have]):
        if o: have[n]=o
        else: print('NON TROVATO',n)
json.dump(have,open(J,'w'),indent=0);print(len(have),'famiglie')
