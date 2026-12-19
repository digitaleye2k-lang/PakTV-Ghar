"""Fetch latest videos from OFFICIAL, verified Pakistani broadcaster channels on Dailymotion.

Only channels listed in CHANNELS are used (each confirmed as an official, verified
Dailymotion partner channel). Videos are never copied: we store title, thumbnail URL
and the video id, and the site links to / embeds them via Dailymotion's own player.
Videos whose owners disabled embedding, private or explicit videos are skipped.
"""
import json, re, sys, urllib.request, urllib.parse
from datetime import datetime, timedelta, timezone
from pathlib import Path

OUT = Path(__file__).parent / 'data' / 'dailymotion.json'
# username on Dailymotion -> (display name, site category)
CHANNELS = {
    'humtv': ('HUM TV', 'dramas'),
    'GeoNews': ('Geo News', 'news'),
    'dunyanews': ('Dunya News', 'news'),
    'arynews': ('ARY News', 'news'),
    'GeoSuper': ('Geo Super', 'sports'),
}
PER_CHANNEL = 40
KEEP_PER_CHANNEL = 120
RETENTION_DAYS = 90
ID_OK = re.compile(r'^[A-Za-z0-9]{6,24}$')
FIELDS = 'id,title,thumbnail_480_url,created_time,duration,allow_embed,private,explicit,published'


def api(path, **params):
    url = 'https://api.dailymotion.com' + path + '?' + urllib.parse.urlencode(params)
    req = urllib.request.Request(url, headers={'User-Agent': 'PakTVGhar/1.0'})
    with urllib.request.urlopen(req, timeout=25) as r:
        return json.load(r)


def convert(item, username, name, category):
    """Return a site video record, or None if the item must not be listed."""
    vid = str(item.get('id') or '')
    title = str(item.get('title') or '').strip()
    if not ID_OK.match(vid) or not title:
        return None
    if not item.get('allow_embed') or item.get('private') or item.get('explicit') or item.get('published') is False:
        return None
    created = datetime.fromtimestamp(int(item.get('created_time') or 0), tz=timezone.utc)
    thumb = str(item.get('thumbnail_480_url') or '')
    if not thumb.startswith('https://'):
        thumb = ''
    return {
        'id': vid, 'title': title[:200], 'channel': name, 'channelId': 'dm-' + username.lower(),
        'category': category, 'source': 'dailymotion', 'thumb': thumb,
        'date': created.strftime('%Y-%m-%d'), 'published': created.strftime('%Y-%m-%dT%H:%M:%SZ'),
        'durationSeconds': int(item.get('duration') or 0), 'embeddable': True,
    }


def main():
    old = []
    if OUT.exists():
        try:
            old = json.loads(OUT.read_text()).get('videos', [])
        except Exception:
            old = []
    fresh = []
    for username, (name, category) in CHANNELS.items():
        try:
            data = api(f'/user/{username}/videos', fields=FIELDS, sort='recent', limit=PER_CHANNEL, family_filter='true')
            rows = [convert(i, username, name, category) for i in data.get('list', [])]
            fresh += [r for r in rows if r]
            print(username, len(rows), 'fetched')
        except Exception as exc:
            print('Dailymotion', username, 'failed:', exc, file=sys.stderr)
    cutoff = (datetime.now(timezone.utc) - timedelta(days=RETENTION_DAYS)).strftime('%Y-%m-%dT%H:%M:%SZ')
    merged = {v['id']: v for v in old if v.get('published', '') >= cutoff}
    merged.update({v['id']: v for v in fresh if v['published'] >= cutoff})
    per, out = {}, []
    for v in sorted(merged.values(), key=lambda v: v['published'], reverse=True):
        per[v['channelId']] = per.get(v['channelId'], 0) + 1
        if per[v['channelId']] <= KEEP_PER_CHANNEL:
            out.append(v)
    if not fresh and old:
        print('No fresh Dailymotion data; keeping previous file', file=sys.stderr)
        return
    OUT.write_text(json.dumps({'generated': datetime.now(timezone.utc).isoformat(), 'videos': out}, ensure_ascii=False, indent=0))
    print('Dailymotion videos kept:', len(out))


if __name__ == '__main__':
    main()
