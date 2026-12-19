import sys, unittest
sys.path.insert(0, '.')
from dailymotion_fetch import convert

BASE = {'id': 'x9abcde', 'title': 'Episode 1', 'thumbnail_480_url': 'https://s1.dmcdn.net/v/a/x480', 'created_time': 1766100000,
        'duration': 2400, 'allow_embed': True, 'private': False, 'explicit': False, 'published': True}

class T(unittest.TestCase):
    def test_ok(self):
        v = convert(BASE, 'humtv', 'HUM TV', 'dramas')
        self.assertEqual((v['source'], v['category'], v['channel']), ('dailymotion', 'dramas', 'HUM TV'))
    def test_skips(self):
        for patch in ({'allow_embed': False}, {'private': True}, {'explicit': True}, {'id': 'x1'}, {'title': ''}, {'published': False}):
            self.assertIsNone(convert({**BASE, **patch}, 'humtv', 'HUM TV', 'dramas'), patch)
    def test_http_thumb_dropped(self):
        self.assertEqual(convert({**BASE, 'thumbnail_480_url': 'http://x'}, 'u', 'n', 'news')['thumb'], '')

if __name__ == '__main__':
    unittest.main()
