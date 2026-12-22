import { test, expect } from '@playwright/test';
import { meta } from '../../src/core/meta';

const ROUTES = [
  '/index.php',
  '/events/list',
  '/news/list',
  '/index.php?view=cart',
  '/index.php?view=login',
  '/app.php?view=faq',
  '/agb',
  '/datenschutz',
];

test.describe('HTTP health', () => {
  for (const route of ROUTES) {
    test(`HTTP-01 ${route} answers 200 with HTML`, meta('HTTP-01', 'p0'), async ({ request }) => {
      const res = await request.get(route);
      expect(res.status()).toBe(200);
      expect(res.headers()['content-type']).toContain('text/html');
    });
  }

  test('HTTP-02 internal links on the home page are not broken', meta('HTTP-02', 'p1'), async ({ request, baseURL }) => {
    const html = await (await request.get('/index.php')).text();
    const origin = new URL(baseURL!).origin;

    const links = new Set<string>();
    for (const m of html.matchAll(/href="([^"#]+)[^"]*"/g)) {
      const raw = m[1]!.replace(/&amp;/g, '&');
      if (/^(mailto:|tel:|javascript:)/i.test(raw)) continue;
      const url = new URL(raw, origin);
      if (url.origin === origin) links.add(url.href);
    }
    const targets = [...links].slice(0, 60);
    expect(targets.length).toBeGreaterThan(5);

    const broken: string[] = [];
    for (let i = 0; i < targets.length; i += 8) {
      await Promise.all(
        targets.slice(i, i + 8).map(async (href) => {
          const res = await request.get(href);
          if (res.status() >= 400) broken.push(`${res.status()} ${href}`);
        }),
      );
    }
    expect(broken, 'broken internal links').toEqual([]);
  });

  test('HTTP-03 home page exposes basic SEO tags', meta('HTTP-03', 'p2'), async ({ request }) => {
    const html = await (await request.get('/index.php')).text();
    expect(html).toMatch(/<title>[^<]{10,}<\/title>/i);
    expect(html).toMatch(/<meta[^>]+name="description"[^>]+content="[^"]{20,}"/i);
    expect(html).toMatch(/<link[^>]+rel="canonical"[^>]+href="https:\/\//i);
  });
});
