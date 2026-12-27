"""Local read-only preview. Python 3.9+."""
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from urllib.request import urlopen
from pathlib import Path
import json,re,webbrowser
from urllib.parse import urlsplit
page=Path(__file__).with_name('Whooz.html').read_bytes()
mint=r'[1-9A-HJ-NP-Za-km-z]{32,44}'
allowed=rf'prices|pulse|launches|list\?list=(trending|volume|organic)&w=(5m|1h|6h|24h)|search\?q=[^&#\s]{{1,512}}|(?:token|dev)/{mint}|trades/{mint}(?:\?pool={mint})?|candles/{mint}\?tf=(15s|1m|5m|15m|1h|4h|1d)(?:&pool={mint})?'
class Preview(BaseHTTPRequestHandler):
 def do_GET(self):
  if self.headers.get('Host')!=host:return self.send_error(403)
  if self.path in ('/','/?live'):return self.reply(page,'text/html; charset=utf-8')
  if self.path in ('/brand/hero.png', '/brand/launch.png', '/brand/search.png'):
   return self.reply((Path(__file__).parent / self.path[1:]).read_bytes(), 'image/png')
  if not self.path.startswith('/api/') or not re.fullmatch(allowed,self.path[5:]):return self.send_error(404)
  try:
   with urlopen('https://whooz.fun'+self.path,timeout=9) as r:
    body=r.read(4000000)
    json.loads(body)
  except Exception:return self.send_error(502)
  self.reply(body,'application/json')
 def reply(self,body,mime):
  self.send_response(200)
  self.send_header('Content-Type',mime)
  self.send_header('Content-Length',str(len(body)))
  self.send_header('Cache-Control','no-store')
  self.end_headers()
  self.wfile.write(body)
 def log_message(self,*args):pass
if __name__=='__main__':
 with ThreadingHTTPServer(('127.0.0.1',0),Preview) as srv:
  host='127.0.0.1:'+str(srv.server_port)
  url='http://'+host+'/?live#/'
  print(url,flush=True)
  webbrowser.open(url)
  try:srv.serve_forever()
  except KeyboardInterrupt:pass
