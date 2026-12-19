"""Check the YouTube-style, media-first layout and six focus areas."""
from pathlib import Path
import subprocess

root=Path(__file__).resolve().parent.parent
app=(root/"site-app.js").read_text(encoding="utf-8")
css=(root/"yt-style.css").read_text(encoding="utf-8")
for page in ("index","dramas","movies","comedy","news","today","search","show","favourites"):
    html=(root/(page+".html")).read_text(encoding="utf-8")
    assert 'src="./site-app.js' in html, page+" must load the site app"
    assert 'href="./yt-style.css' in html, page+" must load the YouTube-style theme"
    assert 'id="sideNav"' in html and 'id="mobileNav"' in html, page+" navigation missing"
for label in ("TV Shows","Movies","Comedy","Music","News","Games"):
    assert "en:'"+label+"'" in app, "Navigation entry missing: "+label
for removed in ("Sports","Talk Shows","YouTubers","Kids","Learn Quran","Video Archive","Desi Zaika"):
    assert "en:'"+removed+"'" not in app, "Unwanted navigation entry: "+removed
for term in (".yt-chips",".yt-chip.active",".yt-grid",".video-thumb{",".mobile-tabs","aspect-ratio:16/9"):
    assert term in css, "Style missing: "+term
for term in ("function homeFeed(chip)","HOME_CHIPS","data-home-chip","class=\"media-grid yt-grid\""):
    assert term in app, "Home feed code missing: "+term
for gone in ("function hero()","spotlightChoices","renderArchive","renderMyDashboard"):
    assert gone not in app, "Old homepage code still present: "+gone
for page in ("sports","talk","vloggers","archive","my-paktv","kids","learn-quran"):
    assert not (root/(page+".html")).exists(), page+".html should be removed"
result=subprocess.run(["node","--check",str(root/"site-app.js")],capture_output=True,text=True)
assert result.returncode==0, result.stderr[:1400]
print("YouTube-style layout and six-category navigation checks passed.")
