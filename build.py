from pathlib import Path
import re,base64,json
R=Path(__file__).resolve().parent
S=R/'site'
D=R/'data'
def uri(b,m):return 'data:'+m+';base64,'+base64.b64encode(b).decode()
def read(n):return (S/n).read_text(encoding='utf8')
def dump(v):return json.dumps(v,ensure_ascii=False,separators=(',',':')).replace('<',r'\u003c')
html=read('index.html')
css=read('style.css')
for f in S.glob('*.woff2'):css=css.replace('/'+f.name,uri(f.read_bytes(),'font/woff2'))
html=html.replace('<link rel="stylesheet" href="/style.css">','<style>'+css+'</style>').replace('/logo.svg',uri((S/'logo.svg').read_bytes(),'image/svg+xml')).replace('https://whooz.fun/og.png','og.png')
html=re.sub('<link rel="preload".*?>','',html)
for n in ['charts.js','theme.js']:html=html.replace('src="/'+n+'">','>'+read(n))
mods={}
for f in S.glob('*.js'):
 if f.name in ['charts.js','theme.js']:continue
 s=read(f.name)
 if f.name in ['connect.js','keys.js']:s='export {}'
 s=s.replace("from '/","from 'whooz/").replace('await V.resume();','').replace("ok ? 'Live' : 'Trying again'","window.previewStatus")
 s=s.replace('export function start() {',"""export function start() { return toast('只读预览，钱包连接和签名已停用'); """)
 s=s.replace('fetch(\'/api/\' + p','window.previewFetch(\'/api/\' + p')
 s=s.replace('localization: { priceFormatter:',"localization: { locale: 'en-US', priceFormatter:")
 s=s.replace('esc(t.icon)','esc(window.previewIcon(t.icon))')
 mods['whooz/'+f.name]=uri(s.encode(),'text/javascript')
data={f.stem:json.loads(f.read_bytes()) for f in D.glob('*.json')}
icons={f.name:uri(f.read_bytes(),'image/webp') for f in D.glob('*.webp')}
js='const db='+dump(data)+',icons='+dump(icons)+';'+(R/'preview.js').read_text(encoding='utf8')
html=html.replace('<script type="module" src="/app.js"></script>','<script>'+js+'</script><script type="importmap">'+dump({'imports':mods})+'</script><script type="module">import "whooz/app.js"</script>')
(R/'Whooz.html').write_text(html,encoding='utf8')
