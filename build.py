from pathlib import Path
import re,base64,json
R=Path(__file__).resolve().parent
S=R/'site'
D=R/'data'
def uri(b,m):return 'data:'+m+';base64,'+base64.b64encode(b).decode()
def read(n):return (S/n).read_text(encoding='utf8')
def dump(v):return json.dumps(v,ensure_ascii=False,separators=(',',':')).replace('<',r'\u003c')
html=read('index.html')
logo=uri((R/'anooz-logo.png').read_bytes(),'image/png')
home=f'<a class="home" href="#/" aria-label="ANOOZ, home"><img class="mark" src="{logo}" alt="" width="32" height="32" style="border-radius:8px"><b>ANOOZ</b></a>'
html=re.sub(r'<a class="home" href="#/" aria-label="Whooz, home">.*?</a>',lambda _:home,html)
html=re.sub(r'(<link rel="icon" href=")[^"]+(">)',lambda m:m[1]+logo+m[2],html)
html=re.sub(r'<a id="x"[^>]*>.*?</a>\s*','',html)
html=re.sub(r'<meta name="twitter:site"[^>]*>\r?\n','',html)
html=re.sub(r'(<meta property="og:image" content=")[^"]+(">)',r'\g<1>https://ghostxrun.github.io/ANOOZ/anooz-logo.png\2',html)
html=html.replace('Whooz: hidden dev, visible bags','ANOOZ').replace('Whooz','ANOOZ')
html=re.sub(r'(<meta (?:name="description"|property="og:description") content=")[^"]+(">)',r'\g<1>ANOOZ read-only token dashboard and market snapshot.\2',html)
css=read('style.css')
for f in S.glob('*.woff2'):css=css.replace('/'+f.name,uri(f.read_bytes(),'font/woff2'))
html=html.replace('<link rel="stylesheet" href="/style.css">','<style>'+css+'</style>').replace('/logo.svg',uri((S/'logo.svg').read_bytes(),'image/svg+xml')).replace('https://whooz.fun/og.png','og.png')
html=re.sub('<link rel="preload".*?>','',html)
for n in ['charts.js','theme.js']:html=html.replace('src="/'+n+'">','>'+read(n))
mods={}
for f in S.glob('*.js'):
 if f.name in ['charts.js','theme.js']:continue
 s=read(f.name)
 if f.name in ['app.js','vault.js','launch.js','docs.js','ui.js']:
  s=s.replace('Whooz','ANOOZ').replace('launched on whooz','launched on ANOOZ')
 if f.name == 'app.js':s=s.replace("const me = () => { const b = $('#me'), w = V.active()","const me = () => { if ($('#me').dataset.previewConnected) return; const b = $('#me'), w = V.active()")
 if f.name == 'keys.js':s='export {}'
 s=s.replace("from '/","from 'whooz/").replace('await V.resume();','').replace("ok ? 'Live' : 'Trying again'","window.previewStatus").replace("l.className = ok ? 'ok' : 'no'","l.className = window.previewOnline ? 'ok' : 'no'")
 s=s.replace('export function start() {',"""export function start() { return toast('只读预览，钱包连接和签名已停用'); """)
 s=s.replace('fetch(\'/api/\' + p','window.previewFetch(\'/api/\' + p')
 s=s.replace('localization: { priceFormatter:',"localization: { locale: 'en-US', priceFormatter:")
 s=s.replace('esc(t.icon)','esc(window.previewIcon(t.icon))')
 mods['whooz/'+f.name]=uri(s.encode(),'text/javascript')
mods['whooz/preview-wallet.js']=uri((R/'preview-wallet.js').read_bytes(),'text/javascript')
data={f.stem:json.loads(f.read_bytes()) for f in D.glob('*.json')}
icons={f.name:uri(f.read_bytes(),'image/webp') for f in D.glob('*.webp')}
js='const db='+dump(data)+',icons='+dump(icons)+';'+(R/'preview.js').read_text(encoding='utf8')
html=html.replace('<script type="module" src="/app.js"></script>','<script>'+js+'</script><script type="importmap">'+dump({'imports':mods})+'</script><script type="module">import "whooz/app.js"; import "whooz/preview-wallet.js"</script>')
(R/'index.html').write_text(html,encoding='utf8')
