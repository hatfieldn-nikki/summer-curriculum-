#!/usr/bin/env python3
"""Static file server with Cache-Control: no-store for development."""
from http.server import SimpleHTTPRequestHandler, HTTPServer

class NoCacheHandler(SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header("Cache-Control", "no-store, no-cache, must-revalidate, max-age=0")
        self.send_header("Pragma", "no-cache")
        self.send_header("Expires", "0")
        super().end_headers()

    def log_message(self, fmt, *args):
        print(fmt % args)

if __name__ == "__main__":
    server = HTTPServer(("0.0.0.0", 5000), NoCacheHandler)
    print("Serving on http://0.0.0.0:5000 (no-cache mode)")
    server.serve_forever()
