"""Rebuilds the gallery in index.html from img/photos.json, plus sitemap.xml.
Run:  python3 build.py
"""
import json, re, datetime, pathlib

ROOT = pathlib.Path(__file__).parent
photos = json.loads((ROOT / "img/photos.json").read_text())

ALT = {
    "akad": "Gambar akad nikah oleh Lakarmomen, jurugambar perkahwinan Kedah",
    "sanding": "Gambar majlis sanding oleh Lakarmomen, jurugambar perkahwinan Kuala Ketil",
    "outdoor": "Sesi outdoor pengantin oleh Lakarmomen, wedding photographer Kedah",
    "konvo": "Gambar konvokesyen oleh Lakarmomen, convocation photographer Kedah",
}

# mix: two wedding, one convocation, so "All" shows both
wed = [p for p in photos if p["cat"] == "wedding"]
con = [p for p in photos if p["cat"] == "convo"]
order = []
while wed or con:
    order += wed[:2] + con[:1]
    wed, con = wed[2:], con[1:]

rows = []
for p in order:
    rows.append(
        f'    <figure class="item" data-cat="{p["cat"]}" data-full="img/full/{p["src"]}">'
        f'<img src="img/thumb/{p["src"]}" alt="{ALT[p["kind"]]}" loading="lazy" decoding="async" '
        f'width="{p["w"]}" height="{p["h"]}"></figure>'
    )

html = (ROOT / "index.html").read_text()
html = re.sub(r"<!--GALLERY:START-->.*?<!--GALLERY:END-->",
              "<!--GALLERY:START-->\n" + "\n".join(rows) + "\n<!--GALLERY:END-->", html, flags=re.S)
(ROOT / "index.html").write_text(html)

today = datetime.date.today().isoformat()
imgs = "\n".join(
    f"    <image:image><image:loc>https://lakarmomen.github.io/img/full/{p['src']}</image:loc></image:image>"
    for p in order)
(ROOT / "sitemap.xml").write_text(f"""<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
  <url>
    <loc>https://lakarmomen.github.io/</loc>
    <lastmod>{today}</lastmod>
{imgs}
  </url>
</urlset>
""")
print(f"gallery: {len(rows)} photos, sitemap updated")
