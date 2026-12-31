const { test, expect } = require('@playwright/test');

const PAGES = ['/', '/newsletter.html', '/privacy.html'];

function watchTrackers(page) {
  const requests = [];
  page.on('request', (request) => {
    const { pathname } = new URL(request.url());
    if (pathname.startsWith('/collect/') || pathname.startsWith('/trackers/')) requests.push(pathname);
  });
  return requests;
}

async function trackerCookies(context) {
  const cookies = await context.cookies();
  return cookies.map((cookie) => cookie.name).filter((name) => name.startsWith('demo_')).sort();
}

async function visitAllPages(page) {
  for (const path of PAGES) await page.goto(path, { waitUntil: 'networkidle' });
}

const button = (page, name) => page.getByRole('button', { name, exact: true });

test('no tracker loads before the visitor chooses', async ({ page, context }) => {
  const requests = watchTrackers(page);
  await visitAllPages(page);
  expect(requests).toEqual([]);
  expect(await trackerCookies(context)).toEqual([]);
});

test('no tracker loads after Reject all', async ({ page, context }) => {
  const requests = watchTrackers(page);
  await page.goto('/');
  await button(page, 'Reject all').click();
  await visitAllPages(page);
  expect(requests).toEqual([]);
  expect(await trackerCookies(context)).toEqual([]);
});

test('both trackers run after Accept all', async ({ page, context }) => {
  const requests = watchTrackers(page);
  await page.goto('/');
  await button(page, 'Accept all').click();
  await expect.poll(() => requests).toContain('/collect/analytics');
  await expect.poll(() => requests).toContain('/collect/marketing');
  expect(await trackerCookies(context)).toEqual(['demo_analytics_id', 'demo_marketing_id']);
});

test('withdrawal deletes cookies and stops trackers', async ({ page, context }) => {
  const requests = watchTrackers(page);
  await page.goto('/privacy.html');
  await button(page, 'Accept all').click();
  await expect.poll(() => trackerCookies(context)).toHaveLength(2);
  await button(page, 'Turn off all tracking').click();
  await expect.poll(() => trackerCookies(context)).toEqual([]);
  requests.length = 0;
  await visitAllPages(page);
  expect(requests).toEqual([]);
});

test('Reject all and Accept all look the same', async ({ page }) => {
  await page.goto('/');
  const look = (name) => button(page, name).evaluate((element) => {
    const style = getComputedStyle(element);
    return [element.offsetWidth, element.offsetHeight, style.backgroundColor, style.color, style.fontSize];
  });
  expect(await look('Reject all')).toEqual(await look('Accept all'));
});

test('privacy signal keeps ads tracking off after Accept all', async ({ browser }) => {
  const context = await browser.newContext({ extraHTTPHeaders: { 'Sec-GPC': '1' } });
  await context.addInitScript(() => {
    Object.defineProperty(Navigator.prototype, 'globalPrivacyControl', { get: () => true });
  });
  const page = await context.newPage();
  const requests = watchTrackers(page);
  await page.goto('/');
  await button(page, 'Accept all').click();
  await expect.poll(() => requests).toContain('/collect/analytics');
  await visitAllPages(page);
  expect(requests.filter((path) => path.includes('marketing'))).toEqual([]);
  expect(await trackerCookies(context)).toEqual(['demo_analytics_id']);
  await context.close();
});

test('server refuses tracker data without consent', async ({ request }) => {
  const response = await request.post('/collect/marketing', { data: {} });
  expect(response.status()).toBe(403);
});

test('analytics can run without ads', async ({ page, context }) => {
  const requests = watchTrackers(page);
  await page.goto('/');
  await button(page, 'Cookie settings').click();
  await page.locator('label[for="purpose-item-analytics"]').first().click();
  await button(page, 'Save my choice').click();
  await expect.poll(() => requests).toContain('/collect/analytics');
  await visitAllPages(page);
  expect(requests.filter((path) => path.includes('marketing'))).toEqual([]);
  expect(await trackerCookies(context)).toEqual(['demo_analytics_id']);
});

test('choices can be opened from every page', async ({ page }) => {
  for (const path of PAGES) {
    await page.goto(path);
    await button(page, 'Cookie settings').click();
    await expect(page.locator('.cookie-modal')).toBeVisible();
  }
});

test('no tracker loads if the banner tool fails', async ({ page, context }) => {
  await page.route('**/vendor/klaro/**', (route) => route.abort());
  const requests = watchTrackers(page);
  await visitAllPages(page);
  expect(requests).toEqual([]);
  expect(await trackerCookies(context)).toEqual([]);
});
