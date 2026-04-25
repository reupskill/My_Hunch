#!/usr/bin/env python3
import os, sys
os.chdir(os.path.dirname(os.path.abspath(__file__)))
sys.argv = ['server', '3456']
from http.server import HTTPServer, SimpleHTTPRequestHandler
print('Serving Hunch on http://localhost:3456', flush=True)
HTTPServer(('', 3456), SimpleHTTPRequestHandler).serve_forever()
