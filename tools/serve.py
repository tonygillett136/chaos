"""Local server for the app and the prototypes, never cached. python3 tools/serve.py [port]"""
import http.server,sys,os
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
class H(http.server.SimpleHTTPRequestHandler):
    def translate_path(self,p):
        p=p.split('?')[0].split('#')[0]
        base=R if p.startswith('/app') else os.path.join(R,'prototypes')
        self.directory=base
        return super().translate_path(p)
    def end_headers(self): self.send_header('Cache-Control','no-store'); super().end_headers()
    def log_message(self,*a): pass
http.server.ThreadingHTTPServer(('127.0.0.1',int(sys.argv[1]) if len(sys.argv)>1 else 8798),H).serve_forever()
