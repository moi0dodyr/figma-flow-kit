"""Lets the Figma plugin read local script files: python3 serve.py <folder> [<folder> ...]

The plugin can only reach localhost ports 9223-9232, and every open Claude session takes one of
them, so the first free one is used. Listens on this computer only. Files are found by name in the
given folders, nothing else is served. Stop it when the work in Figma is done.
"""
import socket
import sys
import threading
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

folders = [Path(p).resolve() for p in sys.argv[1:]]
if not folders or not all(f.is_dir() for f in folders):
    sys.exit(__doc__)


class Handler(BaseHTTPRequestHandler):
    def do_GET(self):
        name = Path(self.path.split("?")[0]).name
        file = next((f / name for f in folders if name.endswith(".js") and (f / name).is_file()), None)
        body = file.read_bytes() if file else b"not found"
        self.send_response(200 if file else 404)
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Cache-Control", "no-store")
        self.send_header("Content-Type", "text/plain; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def log_message(self, *args):
        pass


class Server6(ThreadingHTTPServer):
    address_family = socket.AF_INET6


for port in range(9223, 9233):
    try:
        v4 = ThreadingHTTPServer(("127.0.0.1", port), Handler)
    except OSError:
        continue
    try:
        v6 = Server6(("::1", port), Handler)
    except OSError:
        v4.server_close()
        continue
    print(f"http://localhost:{port}", flush=True)
    threading.Thread(target=v6.serve_forever, daemon=True).start()
    v4.serve_forever()
sys.exit("no free port between 9223 and 9232: close a Claude session that uses Figma")
