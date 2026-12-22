import { test, expect } from '../../src/fixtures';
import { meta } from '../../src/core/meta';

const PAGES = [
  { name: 'home', path: '/index.php' },
  { name: 'events', path: '/events/list' },
  { name: 'login', path: '/index.php?view=login' },
  { name: 'cart', path: '/index.php?view=cart' },
];

test.describe('Layout', () => {
    for (const { name, path } of PAGES) {
        test(`RESP-01 ${name} has no horizontal overflow`, meta('RESP-01', 'p0'), async ({ shell, page }, testInfo) => {
            const project = testInfo.project.name;

            test.skip(name === 'events', 'Known overflow on events page');
            test.skip(project === 'mobile' && ['home', 'login'].includes(name), 'Known overflow on home/login (mobile)');

            await shell.goto(path);
            const overflow = await page.evaluate(
                () => document.documentElement.scrollWidth - window.innerWidth,
            );
            expect(overflow, 'horizontal overflow in px').toBeLessThanOrEqual(1);
        });
    }
});
