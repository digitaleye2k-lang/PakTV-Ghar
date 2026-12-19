"""Kids Corner checks: curated sources, JavaScript, discoverability, privacy."""
from pathlib import Path
from html.parser import HTMLParser
import subprocess
import sys

root=Path(__file__).resolve().parent.parent
sys.path.insert(0,str(root))
from channel_sources import CHANNELS

home=(root/"index.html").read_text(encoding="utf-8") + (root/"site-app.js").read_text(encoding="utf-8")
kids=(root/"kids.html").read_text(encoding="utf-8")
client=(root/"kids.js").read_text(encoding="utf-8")
workflow=(root/".github/workflows/publish.yml").read_text(encoding="utf-8")
names={c["id"]:c for c in CHANNELS if c.get("category")=="kids"}
assert {"kidsland","kidsmadani","salamkids","urdukidsstudio","shirazi","haimparishay"}.issubset(names)
assert all(c.get("handle") and c.get("genre") for c in names.values())
assert 'href:\'./kids.html\'' in home, "Kids nav must open standalone kids page"
assert 'href="./kids.html"' in home, "Homepage Kids promo link missing"
assert "Kids Corner · Latest uploads" in home
for token in ("kidsVideos","kidsChannels","playerOverlay","showMore","kids.css","kids.js"):
    assert token in kids, "Kids page missing "+token
for token in ("Cartoons & stories","Rhymes & poems","Learning & values","Family vlogs","Kids creators",
              "youtube-nocookie.com/embed/","textContent","noopener noreferrer"):
    assert token in client or token in kids, "Kids content missing "+token
assert 'signInAnonymously' not in client and 'createClient(' not in client, "Kids page must not have guest chat/auth"
assert 'innerHTML' not in client, "Kids page must not interpolate external video titles as HTML"
assert 'python3 tests/check_kids.py' in workflow
assert 'class="pakistan-flag"' not in home
assert 'pakistan-background-art' not in home, "Remove unwanted flag-bearing figure from website"
assert "en:'Games'" in home and "href:'https://retroworld.eu.cc/'" in home, "RetroWorld Games tab missing"
assert 'href="https://retroworld.eu.cc/" target="_blank" rel="noopener noreferrer"' in kids, "Kids Games link missing"
for f in ("kids.js","home-briefing.js"):
    result=subprocess.run(["node","--check",str(root/f)],capture_output=True,text=True)
    assert result.returncode==0, f+": "+result.stderr[:900]
class Tags(HTMLParser):
    def __init__(self):super().__init__();self.ids=set()
    def handle_starttag(self,tag,attrs):
        for key,value in attrs:
            if key=="id":
                assert value not in self.ids, "Duplicate HTML id "+value
                self.ids.add(value)
for page in (kids,):
    p=Tags();p.feed(page)
print("Kids Corner: curated channels, safe browser scripts and video controls OK")

assert "Green TV, PTV & Express collections" not in home, "Remove old broadcaster collections from homepage"

assert "briefUrdu" in (root/"home-briefing.js").read_text(encoding="utf-8")
assert "Classic Pakistani Movies" in (root/"site-app.js").read_text(encoding="utf-8")
