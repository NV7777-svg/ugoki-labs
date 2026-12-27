"""Fail on broken local paths, missing files or corrupt downloadable packages."""
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urljoin, urlsplit
import subprocess
import zipfile

ROOT = Path(__file__).resolve().parents[1]
ROUTES = ["", "library/", "playground/", "power-bi/", "templates/", "docs/"]
ORIGIN = "https://nv7777-svg.github.io"
BASE = "/ugoki-labs/"
errors = []
class Parse(HTMLParser):
    def __init__(self, text):
        super().__init__()
        self.links, self.ids = [], set()
        self.feed(text)
    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if a.get("id"): self.ids.add(a["id"])
        for key in ("href", "src", "poster"):
            if a.get(key): self.links.append(a[key])
def local(path):
    if not path.startswith(BASE): raise ValueError("missing Pages prefix: " + path)
    p = (ROOT / unquote(path[len(BASE):])).resolve()
    if not p.is_relative_to(ROOT): raise ValueError("outside repository")
    return p / "index.html" if p.is_dir() else p
count=0
for route in ROUTES:
    file = ROOT / route / "index.html"
    page = Parse(file.read_text(encoding="utf-8"))
    for raw in page.links:
        u = urlsplit(urljoin(ORIGIN+BASE+route, raw))
        if u.scheme not in ("http","https") or u.netloc != "nv7777-svg.github.io": continue
        if not u.path.startswith(BASE):
            errors.append(f"{route}: {raw}: missing Pages prefix")
            continue
        try:
            target=local(u.path)
            assert target.is_file(), f"missing {target.relative_to(ROOT)}"
            if u.fragment and target.suffix==".html":
                # Recipe and study dialogs have dynamically generated content; fixed page anchors must exist.
                assert unquote(u.fragment) in Parse(target.read_text(encoding="utf-8")).ids, f"missing anchor {u.fragment}"
            count+=1
        except (ValueError, AssertionError) as exc:
            errors.append(f"{route}: {raw}: {exc}")
packs=sorted((ROOT/"assets"/"secure").glob("*.zip"))
assert len(packs)==20, f"Expected 20 Secure packs; got {len(packs)}"
required={"README.md","sample-motion.dax","sample-motion.html","sample-static.dax","sample-static.html"}
for p in packs:
    with zipfile.ZipFile(p) as z:
        assert z.testzip() is None, p.name
        names={Path(n).name for n in z.namelist()}
        assert required <= names, (p.name, required-names)
        if p.stem!="action-feedback":
            assert {"table.dax","measures.dax","data-bound.dax"} <= names, p.name
for name in ("ugoki-powerbi-template-pack.zip","UGOKI-PowerPoint-Source.zip","UGOKI-Starter-Pack.zip","UGOKI-Motion-Keyframes.pptx"):
    with zipfile.ZipFile(ROOT/"assets"/name) as z:
        assert z.testzip() is None, name
for p in sorted(ROOT.glob("*.js")):
    subprocess.run(["node","--check",str(p)],check=True)
assert not errors, "\n".join(errors)
print(f"PASS: {len(ROUTES)} routes, {count} local references, 24 archives, root JS syntax")
