"""Rebuilds the portfolio albums in index.html from img/photos.json, plus sitemap.xml.
Run:  python3 build.py

photos.json: one entry per photo with "src", "cat" (wedding/convo), "album" (name shown on the tile).
COVERS below picks each album's cover photo; albums without one use their first photo.
"""
import json, re, datetime, pathlib, html

ROOT = pathlib.Path(__file__).parent
photos = json.loads((ROOT / "img/photos.json").read_text())

COVERS = {
    "Am & Dina": "wedding-06.jpg",
    "Arsyad & Maryam": "wedding-08.jpg",
    "Rabiatul & Fauzi": "wedding-24.jpg",
    "Fatin": "wedding-17.jpg",
    "Aqilah": "convo-03.jpg",
    "Kak Wa": "convo-11.jpg",
    "Mastura": "convo-20.jpg",
    "Rabiatul": "convo-23.jpg",
    "Alif & Najwa": "convo-29.jpg",
}
ALT = {
    "wedding": "Gambar perkahwinan {n} oleh Lakarmomen, jurugambar perkahwinan Kedah",
    "convo": "Gambar konvokesyen {n} oleh Lakarmomen, convocation photographer Kedah",
}

albums = {}
for p in photos:
    albums.setdefault(p["album"], {"cat": p["cat"], "photos": []})["photos"].append(p["src"])
# weddings first, then convocation
order = sorted(albums.items(), key=lambda kv: kv[1]["cat"] != "wedding")

tiles = []
for name, a in order:
    cover = COVERS.get(name, a["photos"][0])
    pics = [cover] + [x for x in a["photos"] if x != cover]
    n = html.escape(name)
    tiles.append(
        f'    <figure class="album" data-cat="{a["cat"]}" data-name="{n}" data-photos="{",".join(pics)}">'
        f'<img src="img/thumb/{cover}" alt="{ALT[a["cat"]].format(n=n)}" loading="lazy" decoding="async">'
        f'<span class="gloss"></span>'
        f'<figcaption class="cap glass"><span><small data-cat-label="{a["cat"]}"></small><b>{n}</b></span>'
        f'<i data-count="{len(pics)}"></i></figcaption></figure>'
    )

page = (ROOT / "index.html").read_text()
page = re.sub(r"<!--ALBUMS:START-->.*?<!--ALBUMS:END-->",
              "<!--ALBUMS:START-->\n" + "\n".join(tiles) + "\n<!--ALBUMS:END-->", page, flags=re.S)
(ROOT / "index.html").write_text(page)

today = datetime.date.today().isoformat()
imgs = "\n".join(
    f"    <image:image><image:loc>https://lakarmomen.github.io/img/full/{p['src']}</image:loc></image:image>"
    for p in photos)
(ROOT / "sitemap.xml").write_text(f"""<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
  <url>
    <loc>https://lakarmomen.github.io/</loc>
    <lastmod>{today}</lastmod>
{imgs}
  </url>
</urlset>
""")
print(f"{len(tiles)} albums, {len(photos)} photos, sitemap updated")
