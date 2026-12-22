import re, json, gzip, base64, os
# Baut index.html aus logbuch.js neu:  python tools/rebuild.py
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
OUT = os.path.join(ROOT, "index.html")
html = open(OUT, encoding="utf-8", newline="").read()
js = open(os.path.join(ROOT, "logbuch.js"), "rb").read().replace(b"\r\n", b"\n")
# syntax check would need node; do a basic sanity check on braces
src = js.decode("utf-8")
print("braces:", src.count("{") - src.count("}"), "parens:", src.count("(") - src.count(")"))
m = re.search(r'<script type="__bundler/manifest">\s*(\{.*?\})\s*</script>', html, re.S)
manifest = json.loads(m.group(1))
for u, e in manifest.items():
    if e["mime"] == "application/javascript":
        comp = gzip.compress(js, 9, mtime=0)
        e["data"] = base64.b64encode(comp).decode()
        e["compressed"] = True
        print("new js asset:", len(js), "->", len(e["data"]), "b64")
new_manifest = json.dumps(manifest, separators=(",", ":"))
html2 = html[:m.start(1)] + new_manifest + html[m.end(1):]
open(OUT, "w", encoding="utf-8", newline="").write(html2)
print("written:", OUT, len(html2))
