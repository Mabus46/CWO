#!/usr/bin/env python3
"""
CyberWorldOne v0.5 — Zero-Duplication Local Game Server
Serves game_v05/ at / and maps canonical workspace assets & JSONs directly.
Supports HTTP Byte-Range requests for seamless MP3/WAV playback & seeking.
Binds to 0.0.0.0 so the Arena live preview proxy can reach it.
"""
import http.server, mimetypes, os, pathlib, re, socketserver, sys
from urllib.parse import urlparse, unquote

PORT = int(os.environ.get("PORT", "8080"))
ROOT = pathlib.Path(__file__).resolve().parents[1]  # /home/user/cyberworldone
GAME_DIR = pathlib.Path(__file__).resolve().parent

ROUTES = [
    ("/assets/images/", GAME_DIR / "assets" / "images"),
    ("/assets/vo_ru/",  GAME_DIR / "assets" / "vo_ru"),
    ("/assets/music/",  GAME_DIR / "assets" / "music"),
    ("/data/dialogues_database.json", GAME_DIR / "data" / "dialogues_database.json"),
    ("/data/dialogues_continents_complete.json", GAME_DIR / "data" / "dialogues_continents_complete.json"),
    ("/data/nft_samples.json", GAME_DIR / "data" / "nft_samples.json"),
    ("/data/quests_database.json", ROOT / "03_Quests_And_Dialogues" / "quests_database.json"),
    ("/data/show_simulation_samples.json", ROOT / "05_Show_CWO_System" / "show_simulation_samples.json"),
    ("/data/vo_manifest.json", ROOT / "11_Audio_VO_And_Music" / "vo_manifest.json"),
    ("/data/generated_images_manifest.json", ROOT / "08_Asset_Prompts" / "generated_images_manifest.json"),
]

mimetypes.add_type("audio/mpeg", ".mp3")
mimetypes.add_type("audio/wav", ".wav")
mimetypes.add_type("text/javascript", ".js")
mimetypes.add_type("application/json", ".json")

def resolve_path(req_path: str):
    clean = unquote(urlparse(req_path).path)
    if clean in ("/", ""):
        return GAME_DIR / "index.html"
    for prefix, target in ROUTES:
        if prefix.endswith("/") and clean.startswith(prefix):
            rel = clean[len(prefix):]
            cand = (target / rel).resolve()
            if str(cand).startswith(str(target.resolve())) and cand.is_file():
                return cand
            return None
        elif clean == prefix:
            return target if target.is_file() else None
    rel = clean.lstrip("/")
    cand = (GAME_DIR / rel).resolve()
    if str(cand).startswith(str(GAME_DIR.resolve())) and cand.is_file():
        return cand
    return None

class CWOHandler(http.server.BaseHTTPRequestHandler):
    def log_message(self, fmt, *args):
        sys.stderr.write("[CWO] " + (fmt % args) + "\n")

    def _serve_file(self, fpath: pathlib.Path, send_body: bool = True):
        ctype, _ = mimetypes.guess_type(str(fpath))
        ctype = ctype or "application/octet-stream"
        if ctype in ("text/html", "text/css", "text/javascript", "application/json", "application/javascript"):
            ctype = f"{ctype}; charset=utf-8"
        size = fpath.stat().st_size
        rng = self.headers.get("Range")
        if rng and rng.startswith("bytes="):
            m = re.match(r"bytes=(\d*)-(\d*)", rng)
            if m:
                start = int(m.group(1)) if m.group(1) else 0
                end = int(m.group(2)) if m.group(2) else size - 1
                end = min(end, size - 1)
                if start <= end and start < size:
                    length = end - start + 1
                    self.send_response(206)
                    self.send_header("Content-Type", ctype)
                    self.send_header("Content-Range", f"bytes {start}-{end}/{size}")
                    self.send_header("Content-Length", str(length))
                    self.send_header("Accept-Ranges", "bytes")
                    self.send_header("Access-Control-Allow-Origin", "*")
                    self.send_header("Access-Control-Expose-Headers", "Content-Range, Accept-Ranges, Content-Length")
                    self.send_header("Cache-Control", "no-store, no-cache, must-revalidate")
                    self.end_headers()
                    if send_body:
                        try:
                            with open(fpath, "rb") as f:
                                f.seek(start)
                                self.wfile.write(f.read(length))
                        except (BrokenPipeError, ConnectionResetError):
                            return
                    return
        self.send_response(200)
        self.send_header("Content-Type", ctype)
        self.send_header("Content-Length", str(size))
        self.send_header("Accept-Ranges", "bytes")
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Access-Control-Expose-Headers", "Content-Range, Accept-Ranges, Content-Length")
        self.send_header("Cache-Control", "no-store, no-cache, must-revalidate")
        self.end_headers()
        if send_body:
            try:
                with open(fpath, "rb") as f:
                    while chunk := f.read(65536):
                        self.wfile.write(chunk)
            except (BrokenPipeError, ConnectionResetError):
                return

    def do_OPTIONS(self):
        self.send_response(204)
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Access-Control-Allow-Methods", "GET, HEAD, OPTIONS")
        self.send_header("Access-Control-Allow-Headers", "Range, Content-Type")
        self.end_headers()

    def do_HEAD(self):
        if urlparse(self.path).path == "/favicon.ico":
            self.send_response(204)
            self.end_headers()
            return
        if urlparse(self.path).path == "/healthz":
            self.send_response(200)
            self.send_header("Content-Type", "application/json")
            self.send_header("Content-Length", "39")
            self.end_headers()
            return
        fpath = resolve_path(self.path)
        if not fpath:
            self.send_error(404, "Not found")
            return
        self._serve_file(fpath, send_body=False)

    def do_GET(self):
        p = urlparse(self.path).path
        if p == "/favicon.ico":
            self.send_response(204)
            self.end_headers()
            return
        if p == "/healthz":
            body = b'{"ok":true,"game":"CyberWorldOne v0.5"}'
            self.send_response(200)
            self.send_header("Content-Type", "application/json")
            self.send_header("Content-Length", str(len(body)))
            self.end_headers()
            self.wfile.write(body)
            return
        fpath = resolve_path(self.path)
        if not fpath:
            self.send_error(404, f"Not found: {self.path}")
            return
        self._serve_file(fpath, send_body=True)

class ThreadedHTTPServer(socketserver.ThreadingMixIn, http.server.HTTPServer):
    allow_reuse_address = True
    daemon_threads = True
    request_queue_size = 64

if __name__ == "__main__":
    print(f"CyberWorldOne v0.5 listening on http://0.0.0.0:{PORT} (root={ROOT})", flush=True)
    with ThreadedHTTPServer(("0.0.0.0", PORT), CWOHandler) as httpd:
        httpd.serve_forever()
