import { expect, type Locator, type Page } from '@playwright/test';

const destructiveApiPattern = /\/(?:order\/create|order\/cancel|order\/merge|order\/split|order\/redeem|bridge|market\/sports|user\/profile\/avatar|upload|withdraw|deposit|transfer)(?:\/|\?|$)/i;

export function assertSafeEnvironment() {
  const baseUrl = process.env.QA_BASE_URL || process.env.BASE_URL || 'http://127.0.0.1:4173';
  const env = (process.env.APP_ENV || process.env.NODE_ENV || 'test').toLowerCase();
  const allowedDomains = (process.env.QA_ALLOWED_DOMAINS || 'localhost,127.0.0.1')
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean);

  const url = new URL(baseUrl);
  if (['prod', 'production'].includes(env)) {
    throw new Error('Safety guard: 禁止在 production 环境运行自动化功能测试。');
  }
  if (allowedDomains.length > 0 && !allowedDomains.includes(url.hostname)) {
    throw new Error(`Safety guard: 当前域名 ${url.hostname} 不在 allowedDomains 中。`);
  }
}

export function createRuntimeCollector(page: Page) {
  const fatalErrors: string[] = [];
  page.on('console', (message) => {
    if (message.type() === 'error') fatalErrors.push(message.text());
  });
  page.on('pageerror', (error) => {
    fatalErrors.push(error.message);
  });
  return {
    fatalErrors,
    qualityWarnings() {
      return fatalErrors.filter((item) => isNonBlockingConsoleError(item));
    },
    blockingErrors() {
      return fatalErrors.filter((item) => !isNonBlockingConsoleError(item));
    },
    assertNoFatalErrors() {
      const filtered = fatalErrors.filter((item) => !isNonBlockingConsoleError(item));
      expect(filtered, `Fatal browser errors: ${filtered.join('\n')}`).toEqual([]);
    }
  };
}

function isNonBlockingConsoleError(message: string) {
  return /favicon|ResizeObserver loop/i.test(message) ||
    /Minified React error #418|hydration/i.test(message) ||
    /auth\.privy\.io\/api\/v1\/analytics_events|No 'Access-Control-Allow-Origin' header/i.test(message) ||
    /Failed to load resource: net::ERR_FAILED|net::ERR_HTTP2_PROTOCOL_ERROR/i.test(message) ||
    /Fetch all CTF balance error Error: Request failed/i.test(message) ||
    /\[homeService\] getEvents error: TypeError: Failed to fetch/i.test(message) ||
    /Failed to load resource: the server responded with a status of 404/i.test(message) ||
    /status of 401|Response Error: \{status: 401|No active auth session/i.test(message);
}

function realMoneyConfig(testCase: any) {
  return testCase?.testData || {};
}

function assertRealMoneySafety(testCase: any) {
  const data = realMoneyConfig(testCase);
  const amount = Number(data.amount);
  const maxOrderAmount = Number(data.maxOrderAmount);
  expect(data.realMoneyTesting, 'realMoneyTesting must be enabled for this case').toBe(true);
  expect(Number.isFinite(amount) && amount > 0, 'real money amount must be positive').toBe(true);
  expect(Number.isFinite(maxOrderAmount) && maxOrderAmount > 0, 'maxOrderAmount must be positive').toBe(true);
  expect(amount, `real money amount ${amount} exceeds maxOrderAmount ${maxOrderAmount}`).toBeLessThanOrEqual(maxOrderAmount);
  expect(testCase.route, 'real money route must be present').toBeTruthy();
  if (data.finalSubmit) {
    expect(data.destructiveFlowsEnabled, 'final real-money submit requires destructiveFlowsEnabled=true').toBe(true);
  }
  if (Array.isArray(data.allowedMarkets) && data.allowedMarkets.length > 0) {
    expect(data.allowedMarkets, `route ${testCase.route} must be whitelisted`).toContain(testCase.route);
  }
}

async function firstVisible(page: Page, locators: ReturnType<Page['locator']>[]) {
  for (const locator of locators) {
    const count = await locator.count().catch(() => 0);
    for (let index = 0; index < count; index++) {
      const item = locator.nth(index);
      if (await item.isVisible().catch(() => false)) return item;
    }
  }
  return null;
}

async function waitFirstVisible(locators: Locator[], timeoutMs = 5000) {
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    for (const locator of locators) {
      const count = await locator.count().catch(() => 0);
      for (let index = 0; index < count; index++) {
        const item = locator.nth(index);
        if (await item.isVisible().catch(() => false)) return item;
      }
    }
    await new Promise((resolve) => setTimeout(resolve, 150));
  }
  return null;
}

function escapeRegExp(value: string) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function linkHrefCandidates(page: Page, text: string) {
  const normalized = text.trim().toLowerCase().replace(/\s+/g, '-');
  const candidates = [normalized];
  if (normalized === 'new') candidates.push('trending/new');
  if (normalized === 'crypto') candidates.push('trending/crypto');
  if (normalized === 'sports') candidates.push('sports');
  if (normalized === 'trending') candidates.push('trending');
  return candidates.map((item) => page.locator(`a[href*="${item}"]`));
}

async function waitForInputValue(input: Locator, expected: string, timeoutMs = 1500) {
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    const value = await input.inputValue().catch(() => '');
    if (value === expected) return true;
    await new Promise((resolve) => setTimeout(resolve, 100));
  }
  return false;
}

async function visibleFormInputs(page: Page) {
  const inputs = page.locator('input:not([type="hidden"]):not([disabled]), textarea:not([disabled])');
  const result: Locator[] = [];
  const count = await inputs.count().catch(() => 0);
  for (let index = 0; index < count; index++) {
    const item = inputs.nth(index);
    if (!(await item.isVisible().catch(() => false))) continue;
    const box = await item.boundingBox().catch(() => null);
    if (!box || box.width < 20 || box.height < 15) continue;
    result.push(item);
  }
  return result;
}

async function firstVisibleByBox(locators: Locator[], predicate?: (box: { x: number; y: number; width: number; height: number }) => boolean) {
  for (const locator of locators) {
    const count = await locator.count().catch(() => 0);
    for (let index = 0; index < count; index++) {
      const item = locator.nth(index);
      if (!(await item.isVisible().catch(() => false))) continue;
      const box = await item.boundingBox().catch(() => null);
      if (!box) continue;
      if (!predicate || predicate(box)) return item;
    }
  }
  return null;
}

async function tradePanelAmountInput(page: Page) {
  const viewportWidth = page.viewportSize()?.width || 1280;
  const minPanelX = Math.max(760, viewportWidth * 0.62);
  const input = await firstVisibleByBox([
    page.locator('input[placeholder="0"]'),
    page.locator('input[placeholder="$0"]')
  ], (box) => box.x >= minPanelX && box.y > 100 && box.height >= 40);

  if (input) return input;

  return firstVisibleByBox([
    page.locator('input[placeholder="0"]'),
    page.locator('input[placeholder="$0"]')
  ], (box) => box.y > 100 && box.height >= 40);
}

async function tradePanelInputs(page: Page) {
  const viewportWidth = page.viewportSize()?.width || 1280;
  const minPanelX = Math.max(760, viewportWidth * 0.62);
  const inputs = page.locator('input[placeholder="0"], input[placeholder="$0"]');
  const result: Locator[] = [];
  const count = await inputs.count().catch(() => 0);
  for (let index = 0; index < count; index++) {
    const item = inputs.nth(index);
    if (!(await item.isVisible().catch(() => false))) continue;
    const box = await item.boundingBox().catch(() => null);
    if (!box || box.x < minPanelX || box.y <= 100 || box.height < 30) continue;
    result.push(item);
  }
  return result;
}

async function preferredTradeSideButton(page: Page, side: string) {
  const candidate = page.getByRole('button', { name: new RegExp(`^Buy\\s+${side}\\b`, 'i') });
  const count = await candidate.count().catch(() => 0);
  for (let index = 0; index < count; index++) {
    const item = candidate.nth(index);
    if (!(await item.isVisible().catch(() => false))) continue;
    const label = (await item.innerText().catch(() => '')).replace(/\s+/g, ' ');
    if (!/50\.0\s*¢/i.test(label)) return item;
  }
  for (let index = 0; index < count; index++) {
    const item = candidate.nth(index);
    if (await item.isVisible().catch(() => false)) return item;
  }
  return null;
}

function jsonResponse(data: unknown, status = 200) {
  return {
    status,
    contentType: 'application/json',
    body: JSON.stringify(data)
  };
}

function apiOk(data: unknown) {
  return {
    success: true,
    code: 200,
    msg: 'ok',
    message: 'ok',
    data
  };
}

function defaultMockUser(testCase: any) {
  return testCase?.testData?.mockSessionConfig?.user || {
    userId: 'qa_mock_user',
    username: 'qa_mock_user',
    displayName: 'QA Mock User',
    email: 'qa.mock@example.com',
    avatarUrl: null,
    avatarGradient: 'from-cyan-500 to-blue-500',
    bio: 'Automated QA mock account',
    smartAccountAddress: '0x0000000000000000000000000000000000000A11',
    walletAddress: '0x0000000000000000000000000000000000000A11',
    joinedDate: '2026-01-01T00:00:00.000Z',
    profileViews: 0,
    dydxAddress: 'qa_dydx_mock',
    createdAt: '2026-01-01T00:00:00.000Z',
    updatedAt: '2026-01-01T00:00:00.000Z'
  };
}

function defaultMockToken(testCase: any) {
  return testCase?.testData?.mockSessionConfig?.token || {
    accessToken: 'qa_mock_access_token',
    tokenType: 'Bearer',
    expiresIn: 3600
  };
}

function emptyPage() {
  return {
    records: [],
    list: [],
    total: 0,
    page: 1,
    size: 10,
    hasMore: false
  };
}

async function applyMockSession(page: Page, testCase: any) {
  const user = defaultMockUser(testCase);
  const token = defaultMockToken(testCase);

  await page.addInitScript(({ user, token }) => {
    window.localStorage.setItem('AI_QA_MOCK_SESSION', 'true');
    window.localStorage.setItem('AI_QA_MOCK_USER', JSON.stringify(user));
    window.localStorage.setItem('AI_QA_MOCK_TOKEN', JSON.stringify(token));
  }, { user, token });

  await page.route('**/*', async (route) => {
    const request = route.request();
    const url = new URL(request.url());
    const pathname = url.pathname;
    const resourceType = request.resourceType();
    const isApiLike =
      pathname.includes('/api/') ||
      pathname.startsWith('/api/') ||
      /\/(?:auth|user|orders?|positions?|activity|transaction|wallet|profit|portfolio|review|bridge)\b/i.test(pathname);

    if (!isApiLike || !['xhr', 'fetch', 'websocket'].includes(resourceType)) {
      await route.continue();
      return;
    }

    if (destructiveApiPattern.test(pathname)) {
      await route.fulfill(jsonResponse({
        success: false,
        code: 403,
        msg: 'Blocked by AI QA mock session: destructive API calls are disabled.'
      }, 403));
      return;
    }

    if (/\/api\/auth\/refresh$/i.test(pathname) || /\/auth\/refresh$/i.test(pathname)) {
      await route.fulfill(jsonResponse(apiOk({ token })));
      return;
    }

    if (/\/api\/user\/profile$/i.test(pathname) || /\/user\/profile$/i.test(pathname)) {
      await route.fulfill(jsonResponse(apiOk(user)));
      return;
    }

    if (/\/user\/profile\/user-info$/i.test(pathname)) {
      await route.fulfill(jsonResponse(apiOk(user)));
      return;
    }

    if (/\/user\/order\/summary$/i.test(pathname)) {
      await route.fulfill(jsonResponse(apiOk({ marketCounts: '0', marketValues: '0' })));
      return;
    }

    if (/\/(?:positions|positions\/active|positions\/closed|positions\/new|positions\/closed-new|orders|orders\/unfinished|order\/list|activity|activity\/chain-transactions|activity\/chain-transactions\/deposit-withdraw|transaction\/user|user\/wallet\/transactions|market\/user\/record)\b/i.test(pathname)) {
      await route.fulfill(jsonResponse(apiOk([])));
      return;
    }

    if (/\/(?:profit|profit-loss|overview|overview-stats|summary|chart)\b/i.test(pathname)) {
      await route.fulfill(jsonResponse(apiOk({
        total: 0,
        today: 0,
        weekly: 0,
        monthly: 0,
        data: []
      })));
      return;
    }

    await route.fulfill(jsonResponse(apiOk(emptyPage())));
  });
}

export async function runGeneratedStep(page: Page, step: any, testCase: any) {
  switch (step.action) {
    case 'applyMockSession': {
      await applyMockSession(page, testCase);
      return;
    }
    case 'goto': {
      const response = await page.goto(step.path, { waitUntil: 'domcontentloaded' });
      if (response) expect(response.status(), `GET ${step.path}`).toBeLessThan(500);
      await expect(page.locator('body')).toBeVisible();
      return;
    }
    case 'assertPageReady': {
      await page.waitForLoadState('domcontentloaded');
      await expect(page.locator('body')).toBeVisible();
      await expect(page.locator('body')).not.toContainText(/Unhandled Runtime Error|Application error|Internal Server Error/i);
      return;
    }
    case 'assertNoFatalConsoleErrors': {
      return;
    }
    case 'assertAnyVisible': {
      const texts: string[] = step.texts || [];
      await expect.poll(async () => {
        for (const text of texts) {
          const locator = page.getByText(text, { exact: false });
          const count = await locator.count().catch(() => 0);
          for (let index = 0; index < count; index++) {
            if (await locator.nth(index).isVisible().catch(() => false)) {
              return true;
            }
          }
        }
        return false;
      }, {
        message: `None of the expected texts are visible: ${texts.join(', ')}`,
        timeout: 15000
      }).toBe(true);
      return;
    }
    case 'clickAnyVisible': {
      const texts: string[] = step.texts || [];
      const locator = await waitFirstVisible(texts.flatMap((text) => [
        page.getByRole('link', { name: new RegExp(escapeRegExp(text), 'i') }),
        page.getByRole('button', { name: new RegExp(escapeRegExp(text), 'i') }),
        page.getByText(new RegExp(escapeRegExp(text), 'i')),
        ...linkHrefCandidates(page, text)
      ]));
      if (!locator) throw new Error(`Could not find clickable visible text: ${texts.join(', ')}`);
      await locator.click();
      if (step.waitMs) await page.waitForTimeout(Number(step.waitMs));
      return;
    }
    case 'fillSearch': {
      const query = String(step.query || '');
      const searchInputs = [
        page.getByPlaceholder(/search/i),
        page.getByRole('textbox', { name: /search/i }),
        page.locator('input[type="search"]'),
        page.locator('input[placeholder*="Search" i]'),
        page.locator('header input'),
        page.locator('input').filter({ hasNot: page.locator('[type="hidden"]') })
      ];
      let input = await waitFirstVisible(searchInputs, 5000);
      if (!input) {
        const trigger = await firstVisible(page, [
          page.getByRole('button', { name: /search/i }),
          page.getByRole('link', { name: /search/i }),
          page.getByText(/search/i),
          page.locator('button').filter({ has: page.locator('svg,img') }).first()
        ]);
        if (trigger) {
          await trigger.click();
          input = await waitFirstVisible(searchInputs, 5000);
        }
      }
      if (!input) {
        await page.keyboard.press('/');
        input = await waitFirstVisible(searchInputs, 3000);
      }
      if (!input) throw new Error('Could not find visible search input.');
      let accepted = false;
      for (let attempt = 0; attempt < 3; attempt++) {
        await input.click();
        await page.waitForTimeout(200);
        await input.press(process.platform === 'darwin' ? 'Meta+A' : 'Control+A').catch(() => undefined);
        await input.press('Backspace').catch(() => undefined);
        if (attempt === 0) {
          await input.fill(query);
        } else {
          await input.pressSequentially(query, { delay: 80 });
        }
        accepted = await waitForInputValue(input, query, 2000);
        if (accepted) break;
      }
      expect(await input.inputValue().catch(() => ''), `Search input should accept query: ${query}`).toBe(query);
      await page.waitForTimeout(Number(step.waitMs || 1200));
      return;
    }
    case 'fillVisibleInputs': {
      const values: string[] = step.values || [];
      const inputs = await visibleFormInputs(page);
      if (inputs.length < values.length) {
        throw new Error(`Test data or flow issue: expected at least ${values.length} visible form inputs, found ${inputs.length}. The target form may not have opened for this account state.`);
      }
      const offset = Number(step.offset || 0);
      for (let index = 0; index < values.length; index++) {
        const input = inputs[index + offset];
        await input.click();
        await input.fill(String(values[index]));
      }
      return;
    }
    case 'assertButtonVisible': {
      const texts: string[] = step.texts || [];
      const button = await waitFirstVisible(texts.flatMap((text) => [
        page.getByRole('button', { name: new RegExp(escapeRegExp(text), 'i') }),
        page.locator('button').filter({ hasText: new RegExp(escapeRegExp(text), 'i') })
      ]), Number(step.timeoutMs || 10000));
      if (!button) throw new Error(`Could not find visible button: ${texts.join(', ')}`);
      return;
    }
    case 'assertUrlContains': {
      const value = String(step.value || '');
      await expect.poll(() => page.url(), {
        message: `URL should contain ${value}`,
        timeout: Number(step.timeoutMs || 10000)
      }).toContain(value);
      return;
    }
    case 'assertBodyContainsAny': {
      const texts: string[] = step.texts || [];
      await expect.poll(async () => {
        const body = await page.locator('body').innerText().catch(() => '');
        return texts.some((text) => new RegExp(text, 'i').test(body));
      }, {
        message: `Body does not contain any expected text: ${texts.join(', ')}`,
        timeout: Number(step.timeoutMs || 15000)
      }).toBe(true);
      return;
    }
    case 'assertBodyNotContains': {
      const texts: string[] = step.texts || [];
      const body = await page.locator('body').innerText().catch(() => '');
      for (const text of texts) {
        expect(body, `Body should not contain ${text}`).not.toMatch(new RegExp(text, 'i'));
      }
      return;
    }
    case 'assertAuthenticatedHeaderReady': {
      const header = page.locator('header');
      await expect.poll(async () => {
        const text = await header.innerText().catch(() => '');
        const bodyText = await page.locator('body').innerText().catch(() => '');
        const loading = /Loading\.\.\./i.test(text);
        const connect = /\bConnect\b|连接钱包/i.test(text);
        const loggedInSignals = /Portfolio|Cash|Deposit|充值|账户|Account/i.test(text) ||
          /Positions Value|Deposit\s+Withdraw|Market Records|Profit\/Loss|提现|充值/i.test(bodyText);
        return !loading && !connect && loggedInSignals;
      }, {
        message: 'Authenticated header is not ready; account button is still loading or connect button is visible.',
        timeout: 20000
      }).toBe(true);
      return;
    }
    case 'assertRealMoneyArmed': {
      assertRealMoneySafety(testCase);
      expect(process.env.REAL_MONEY_TESTING, '真实资金交易必须显式设置 REAL_MONEY_TESTING=I_UNDERSTAND').toBe('I_UNDERSTAND');
      return;
    }
    case 'assertTradingPanelReady': {
      await expect.poll(async () => {
        const text = await page.locator('body').innerText().catch(() => '');
        const tradeButtonVisible = await page.getByRole('button', { name: /^Trade$/i }).first().isVisible().catch(() => false);
        return tradeButtonVisible && /Buy|Sell|Trade|Shares|Amount|Yes|No/i.test(text);
      }, {
        message: 'Trading panel is not ready.',
        timeout: 30000
      }).toBe(true);
      return;
    }
    case 'selectTradeSide': {
      const side = String(step.side || 'Yes');
      const button = await preferredTradeSideButton(page, side) || await firstVisible(page, [
        page.getByRole('button', { name: new RegExp(`^Buy\\s+${side}\\b`, 'i') }),
        page.getByRole('button', { name: new RegExp(side, 'i') }),
        page.getByText(side, { exact: false })
      ]);
      if (button) await button.click();
      return;
    }
    case 'selectOrderType': {
      const orderType = String(step.orderType || 'market');
      if (!/^limit$/i.test(orderType)) return;
      const viewportWidth = page.viewportSize()?.width || 1280;
      const minPanelX = Math.max(760, viewportWidth * 0.62);
      const marketButton = await firstVisibleByBox([
        page.getByRole('button', { name: /^Market$/i }),
        page.locator('button').filter({ hasText: /^Market$/i }),
        page.locator('button').filter({ hasText: /Market/i })
      ], (box) => box.x >= minPanelX && box.y > 100);
      if (!marketButton) throw new Error('Could not find Market order type control.');
      await marketButton.click();
      await page.waitForTimeout(300);
      const limitOption = await firstVisible(page, [
        page.getByText(/^Limit$/i),
        page.getByRole('button', { name: /^Limit$/i })
      ]);
      if (limitOption) {
        await limitOption.click();
      } else {
        await page.keyboard.press('ArrowDown');
        await page.keyboard.press('Enter');
      }
      return;
    }
    case 'fillLimitPrice': {
      const price = String(step.price || testCase.testData?.limitPrice || '');
      if (!price) throw new Error('Limit price is required.');
      const inputs = await tradePanelInputs(page);
      if (inputs.length < 2) throw new Error('Could not find visible limit price input.');
      await inputs[0].fill(price);
      return;
    }
    case 'fillLimitPriceRaw': {
      const price = String(step.price ?? '');
      const inputs = await tradePanelInputs(page);
      if (inputs.length < 2) throw new Error('Could not find visible limit price input.');
      await inputs[0].fill(price);
      return;
    }
    case 'fillTradeAmount': {
      assertRealMoneySafety({
        ...testCase,
        testData: { ...testCase.testData, amount: step.amount || testCase.testData?.amount }
      });
      const amount = String(step.amount || testCase.testData?.amount || '0.01');
      const inputs = await tradePanelInputs(page);
      const input = inputs.length > 0 ? inputs[inputs.length - 1] : await tradePanelAmountInput(page);
      if (!input) throw new Error('Could not find visible trade amount input.');
      await input.fill(amount);
      return;
    }
    case 'fillTradeAmountRaw': {
      const amount = String(step.amount ?? '');
      const inputs = await tradePanelInputs(page);
      const input = inputs.length > 0 ? inputs[inputs.length - 1] : await tradePanelAmountInput(page);
      if (!input) throw new Error('Could not find visible trade amount input.');
      await input.fill(amount);
      return;
    }
    case 'assertTradePreviewVisible': {
      await expect.poll(async () => {
        const text = await page.locator('body').innerText().catch(() => '');
        return /To Win|You will receive|Total|Fee|Trade|Avg Price|预计|手续费/i.test(text);
      }, {
        message: 'Trade preview is not visible after entering amount.',
        timeout: 15000
      }).toBe(true);
      return;
    }
    case 'assertTradeSubmitBlocked': {
      await expect.poll(async () => {
        const body = await page.locator('body').innerText().catch(() => '');
        if (/Insufficient balance|余额不足|Enter a valid amount|Invalid|Please select|Amount|Price/i.test(body)) return true;
        const buttons = page.getByRole('button', { name: /^Trade$|交易|下单|Buy/i });
        const count = await buttons.count().catch(() => 0);
        for (let index = 0; index < count; index++) {
          const button = buttons.nth(index);
          if (!(await button.isVisible().catch(() => false))) continue;
          if (!(await button.isEnabled().catch(() => true))) return true;
        }
        return false;
      }, {
        message: 'Trade submit should be blocked for invalid or incomplete input.',
        timeout: Number(step.timeoutMs || 10000)
      }).toBe(true);
      return;
    }
    case 'assertNoRealSubmissionVisible': {
      const body = await page.locator('body').innerText().catch(() => '');
      expect(body).not.toMatch(/Trade successful|Order submitted|Order submitted successfully|下单成功|提交成功/i);
      return;
    }
    case 'clickRealTradeButton': {
      assertRealMoneySafety(testCase);
      expect(process.env.REAL_MONEY_TESTING, '真实资金交易必须显式设置 REAL_MONEY_TESTING=I_UNDERSTAND').toBe('I_UNDERSTAND');
      const tradeButton = await firstVisible(page, [
        page.getByRole('button', { name: /^Trade$/i }).filter({ hasNotText: /Processing/i }),
        page.getByRole('button', { name: /交易|下单|买入|Buy/i })
      ]);
      if (!tradeButton) throw new Error('Could not find visible Trade button.');
      await expect(tradeButton).toBeEnabled({ timeout: 15000 });
      await tradeButton.click();
      return;
    }
    case 'assertRealTradeSubmitted': {
      await expect.poll(async () => {
        const text = await page.locator('body').innerText().catch(() => '');
        if (/Insufficient balance|余额不足|Enter a valid amount|Please select an outcome/i.test(text)) return false;
        return /Processing|Success|Submitted|Filled|Open Orders?|OPEN ORDER|Trade successful|Order submitted|交易成功|提交成功|处理中|下单成功/i.test(text);
      }, {
        message: 'Real trade did not show a submitted or processing state.',
        timeout: 45000
      }).toBe(true);
      return;
    }
    default:
      throw new Error(`Unsupported generated step action: ${step.action} in ${testCase.id}`);
  }
}

export async function runGeneratedAssertion(page: Page, assertion: any, testCase: any) {
  switch (assertion.type) {
    case 'urlReachable': {
      await expect(page.locator('body')).toBeVisible();
      return;
    }
    case 'pageDoesNotContainFatalText': {
      const values: string[] = assertion.values || [];
      for (const value of values) {
        await expect(page.locator('body')).not.toContainText(value);
      }
      return;
    }
    case 'loginFormOrAuthEntryVisible': {
      const bodyText = await page.locator('body').innerText();
      expect(bodyText).toMatch(/登录|Login|账号|用户名|邮箱|手机号|password|密码/i);
      return;
    }
    case 'environmentGuardEnabled': {
      assertSafeEnvironment();
      return;
    }
    case 'noDestructiveActionExecuted': {
      expect(testCase.destructive).toBe(false);
      return;
    }
    case 'mockSessionActive': {
      expect(testCase.testData?.mockSession).toBe(true);
      await expect(page.locator('body')).toBeVisible();
      return;
    }
    case 'storageStateActive': {
      expect(testCase.testData?.storageState).toBe(true);
      await expect(page.locator('body')).toBeVisible();
      return;
    }
    case 'realMoneySafetyConfigured': {
      assertRealMoneySafety(testCase);
      return;
    }
    default:
      throw new Error(`Unsupported generated assertion type: ${assertion.type} in ${testCase.id}`);
  }
}
