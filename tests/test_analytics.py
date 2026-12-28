from pathlib import Path
import unittest

DOCS = Path(__file__).resolve().parents[1] / 'docs'


class AnalyticsTests(unittest.TestCase):
    def test_every_page_loads_consent_and_analytics_once(self):
        for page in [DOCS / 'index.html', *DOCS.glob('*/index.html')]:
            with self.subTest(page=str(page.relative_to(DOCS))):
                head = page.read_text().split('</head>')[0]
                self.assertEqual(head.count('<script defer src="/analytics.js'), 1)
                self.assertEqual(head.count('href="/analytics.css'), 1)


if __name__ == '__main__':
    unittest.main()
