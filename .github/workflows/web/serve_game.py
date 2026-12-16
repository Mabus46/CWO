#!/usr/bin/env python3
"""
CyberWorldOne — Self-Contained Local Web/PWA Server (Mabus46/CWO)
Serves web/ directly with Byte-Range support for MP3/WAV, .webmanifest MIME,
/healthz, /favicon.ico 204, and hardened request_queue_size=64.
"""
import http.server
import mimetypes
import os
import pathlib
import re
import socketserver
import sys
from urllib.parse import unquote, urlparse

PORT = int(os.environ.get("PORT", "8080"))
GAME_DIR = pathlib.Path(__file__).resolve().parent

mimetypes.add_type("audio/mpeg", ".mp3")
mimetypes.add_type("audio/wav", ".wav")
mimetypes.add_type("text/javascript", ".js")
mimetypes.add_type("application/json", ".json")
mimetypes.add_type("application/manifest+json", ".webmanifest")


def resolve_path(req_path: str):
    clean = unquote(urlparse(req_path).path)
    if clean in ("/", ""):
        return GAME_DIR / "index.html"
    rel = clean.lstrip("/")
    cand = (GAME_DIR / rel).resolve()
    if str(cand).startswith(str(GAME_DIR.resolve())) and cand.is_file():
        return cand
    return None


class CWOHandler(http.server.BaseHTTPRequestHandler):
    def log_message(self, fmt, *args):
        sys.stderr.write("[CWO] " + (fmt % args) + "\n")

    def _serve(self, send_body: bool = True):
        path = urlparse(self.path).path
        if path == "/healthz":
            self.send_response(200)
            self.send_header("Content-Type", "text/plain; charset=utf-8")
            self.send_header("Content-Length", "2")
            self.end_headers()
            if send_body:
                self.wfile.write(b"ok")
            return
        if path == "/favicon.ico":
            self.send_response(204)
            self.end_headers()
            return

        fpath = resolve_path(self.path)
        if not fpath:
            self.send_response(404)
            self.end_headers()
            return

        ctype, _ = mimetypes.guess_type(str(fpath))
        ctype = ctype or "application/octet-stream"
        if ctype in ("text/html", "text/css", "text/javascript", "application/json", "application/manifest+json"):
            ctype = f"{ctype}; charset=utf-8"

        size = fpath.stat().st_size
        rng = self.headers.get("Range")
        try:
            if rng:
                m = re.match(r"bytes=(\d*)-(\d*)", rng)
                if m:
                    start = int(m.group(1)) if m.group(1) else 0
                    end = int(m.group(2)) if m.group(2) else size - 1
                    end = min(end, size - 1)
                    length = end - start + 1
                    self.send_response(206)
                    self.send_header("Content-Type", ctype)
                    self.send_header("Content-Range", f"bytes {start}-{end}/{size}")
                    self.send_header("Content-Length", str(length))
                    self.send_header("Accept-Ranges", "bytes")
                    self.send_header("Cache-Control", "no-store")
                    self.end_headers()
                    if send_body:
                        with open(fpath, "rb") as f:
                            f.seek(start)
                            self.wfile.write(f.read(length))
                    return
            self.send_response(200)
            self.send_header("Content-Type", ctype)
            self.send_header("Content-Length", str(size))
            self.send_header("Accept-Ranges", "bytes")
            self.send_header("Cache-Control", "no-store")
            self.end_headers()
            if send_body:
                with open(fpath, "rb") as f:
                    self.wfile.write(f.read())
        except (BrokenPipeError, ConnectionResetError):
            pass

    def do_GET(self):
        self._serve(True)

    def do_HEAD(self):
        self._serve(False)


class ThreadedServer(socketserver.ThreadingMixIn, http.server.HTTPServer):
    allow_reuse_address = True
    daemon_threads = True
    request_queue_size = 64


if __name__ == "__main__":
    srv = ThreadedServer(("0.0.0.0", PORT), CWOHandler)
    print(f"CyberWorldOne Act I PWA listening on http://0.0.0.0:{PORT}")
    try:
        srv.serve_forever()
    except KeyboardInterrupt:
        pass
