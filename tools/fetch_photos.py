"""Télécharge les photos listées dans photo-picks.json depuis Wikimedia Commons,
les réduit en WebP et tient à jour assets/photos/credits.json (auteur, licence, source).

Usage : python tools/fetch_photos.py   (dépendances : requests, Pillow)
"""
import datetime, io, json, re, sys, time, urllib.parse
from pathlib import Path

import requests
from PIL import Image, ImageOps

ROOT = Path(__file__).resolve().parent.parent
CREDITS = ROOT / 'assets/photos/credits.json'
API = 'https://commons.wikimedia.org/w/api.php'
ALLOWED = re.compile(r'^(cc0|cc[- ]by(-sa)?([- ][0-9.]+( [a-z]{2})?)?|public domain|pd\b.*)$', re.I)

S = requests.Session()
S.headers['User-Agent'] = 'EquiGalopApp/2.0 (https://github.com/RomainPeter/equitation_galop)'


def get(url, **kw):
    for attempt in range(6):
        r = S.get(url, timeout=60, **kw)
        if r.status_code != 429 and not (r.headers.get('content-type', '').startswith('application/json') and 'too-busy' in r.text):
            r.raise_for_status()
            return r
        time.sleep(5 * (attempt + 1))
    raise RuntimeError(f'Commons indisponible : {url}')


def info(title):
    j = get(API, params=dict(action='query', format='json', titles=title, prop='imageinfo',
                             iiprop='url|extmetadata|size', iiurlwidth=1280)).json()
    page = next(iter(j['query']['pages'].values()))
    return page['imageinfo'][0]


def clean(html):
    return re.sub(r'\s+', ' ', re.sub('<[^>]+>', '', html or '')).strip()


def main():
    picks = json.loads((ROOT / 'tools/photo-picks.json').read_text(encoding='utf-8'))
    credits = json.loads(CREDITS.read_text(encoding='utf-8'))
    have = {c['title']: c for c in credits}
    for pick in picks:
        subject, title = pick['subject'], pick['title']
        slug = subject.replace(':', '-')
        rel = f'assets/photos/{subject.split(":")[0]}/{slug}.webp'
        name = title.removeprefix('File:')
        if (ROOT / rel).exists() and name in have:
            continue
        ii = info(title)
        meta = ii['extmetadata']
        lic = meta.get('LicenseShortName', {}).get('value', '')
        if not ALLOWED.match(lic):
            sys.exit(f'Licence refusée pour {title} : {lic!r}')
        raw = get(ii.get('thumburl') or ii['url']).content
        img = ImageOps.exif_transpose(Image.open(io.BytesIO(raw))).convert('RGB')
        limit = 1280 if subject.startswith('scene:') else 900
        img.thumbnail((limit, limit))
        path = ROOT / rel
        path.parent.mkdir(parents=True, exist_ok=True)
        img.save(path, 'WEBP', quality=80, method=6)
        credits = [c for c in credits if c['file'] != rel]
        credits.append({
            'id': slug, 'file': rel, 'title': name,
            'author': clean(meta.get('Artist', {}).get('value')) or 'Auteur indiqué sur la page source',
            'sourceUrl': ii['descriptionurl'], 'originalUrl': ii['url'], 'license': lic,
            'licenseUrl': meta.get('LicenseUrl', {}).get('value') or ii['descriptionurl'],
            'adaptationLicense': lic,
            'modifications': f'Réduction proportionnelle ({limit} px maximum) et conversion WebP. Aucun recadrage ni retouche des couleurs.',
            'retrieved': datetime.date.today().isoformat(), 'subject': subject, 'role': 'all',
            'width': img.width, 'height': img.height, 'bytes': path.stat().st_size,
        })
        CREDITS.write_text(json.dumps(credits, ensure_ascii=False, indent=1) + '\n', encoding='utf-8')
        print(f'{subject:20} {img.width}x{img.height} {path.stat().st_size // 1024} ko  {lic}')
        time.sleep(1)


if __name__ == '__main__':
    main()
