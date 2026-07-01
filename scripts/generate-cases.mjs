import fs from 'node:fs';
import { readConfig, readJson, resolveRoot, slugify, uniq, writeJson, nowIso } from './common.mjs';

const config = readConfig();
const featureMap = readJson(resolveRoot('.qa/generated/feature-map.json'));
const maxCases = config.test?.maxCasesPerRun || 80;
const cases = [];
let counter = 1;
const storageStatePath = config.test?.storageState?.enabled && config.test?.storageState?.path
  ? resolveRoot(config.test.storageState.path)
  : '';
const hasStorageState = Boolean(storageStatePath && fs.existsSync(storageStatePath));
const ignoredRoutes = (config.test?.ignoredRoutes || []).map((item) => (
  typeof item === 'string'
    ? { route: item, reason: 'Ignored by qa-agent.config.json test.ignoredRoutes.' }
    : item
));
const realMoneyTesting = config.test?.realMoneyTesting || {};

function nextId(prefix = 'TC_AUTO') {
  return `${prefix}_${String(counter++).padStart(3, '0')}`;
}

function priorityForRisk(risk) {
  if (risk === 'critical') return 'P0';
  if (risk === 'high') return 'P0';
  return 'P1';
}

function safeName(route) {
  return route === '/' ? '首页' : route.replace(/^\//, '').replace(/[-_/]+/g, ' ');
}

function ignoredRouteReason(route) {
  const normalized = route.replace(/\/$/, '') || '/';
  const match = ignoredRoutes.find((item) => {
    const ignored = String(item.route || '').replace(/\/$/, '') || '/';
    return ignored === normalized;
  });
  return match?.reason || '';
}

function expectedAuthenticatedTexts(route) {
  const path = route.split('?')[0];
  if (path === '/orders') {
    return ['Orders', 'Order Book', 'Open Records', 'Transaction Records', 'Activity', 'Positions'];
  }
  if (path === '/pna') {
    return ['Positions', 'Orders', 'Portfolio', 'Activity', 'Deposit', 'Withdraw'];
  }
  if (path === '/account/settings') {
    return ['Settings', 'Profile', 'Account', 'Export Private Key', 'Wallet', 'Email'];
  }
  return ['Positions', 'Orders', 'Order Book', 'Portfolio', 'Activity', 'Open Records', 'Transaction Records'];
}

function expectedMockAuthenticatedTexts(route) {
  return ['QA Mock User', 'qa_mock_user', ...expectedAuthenticatedTexts(route)];
}

for (const module of featureMap.modules || []) {
  const routes = uniq(module.routes || []);
  for (const route of routes.length ? routes : ['/']) {
    if (cases.length >= maxCases) break;
    const skipReason = ignoredRouteReason(route);
    cases.push({
      id: nextId(),
      name: `${module.name} - ${safeName(route)} 页面可访问`,
      module: module.name,
      priority: priorityForRisk(module.risk),
      type: 'e2e',
      route,
      risk: module.risk,
      destructive: false,
      skip: Boolean(skipReason),
      skipReason,
      source: 'auto-discovery',
      preconditions: ['测试环境已启动', '当前 URL 属于 allowedDomains', '当前环境不是 production'],
      testData: {},
      steps: [
        { action: 'goto', path: route },
        { action: 'assertPageReady' },
        { action: 'assertNoFatalConsoleErrors' }
      ],
      assertions: [
        { type: 'urlReachable', path: route },
        { type: 'pageDoesNotContainFatalText', values: ['Unhandled Runtime Error', 'Application error', 'Internal Server Error'] }
      ],
      expectedResult: '页面可访问，主体内容渲染成功，没有严重前端错误。'
    });
  }
}

const hasLogin = cases.some((item) => item.route === '/login');
if (hasLogin && cases.length < maxCases) {
  cases.push({
    id: nextId(),
    name: '登录认证 - 登录表单基础校验',
    module: '登录认证',
    priority: 'P0',
    type: 'e2e',
    route: '/login',
    risk: 'medium',
    destructive: false,
    source: 'auto-pattern',
    preconditions: ['测试环境已启动', '配置中存在 normalUser 测试账号'],
    testData: { accountRef: 'normalUser' },
    steps: [
      { action: 'goto', path: '/login' },
      { action: 'assertPageReady' },
      { action: 'assertAnyVisible', texts: ['登录', 'Login', '账号', '用户名', '邮箱', '手机号'] },
      { action: 'assertNoFatalConsoleErrors' }
    ],
    assertions: [
      { type: 'loginFormOrAuthEntryVisible' }
    ],
    expectedResult: '登录入口或登录表单可见，页面无严重前端错误。'
  });
}

const highRiskModules = (featureMap.modules || []).filter((module) => ['critical', 'high'].includes(module.risk));
for (const module of highRiskModules) {
  if (cases.length >= maxCases) break;
  cases.push({
    id: nextId(),
    name: `${module.name} - 高风险流程安全边界检查`,
    module: module.name,
    priority: 'P0',
    type: 'e2e',
    route: module.routes?.[0] || '/',
    risk: module.risk,
    destructive: false,
    source: 'safety-policy',
    preconditions: ['当前环境不是 production', '未启用 destructiveFlowsEnabled 时不得触发最终提交类动作'],
    testData: {},
    steps: [
      { action: 'goto', path: module.routes?.[0] || '/' },
      { action: 'assertPageReady' },
      { action: 'assertNoFatalConsoleErrors' }
    ],
    assertions: [
      { type: 'environmentGuardEnabled' },
      { type: 'noDestructiveActionExecuted' }
    ],
    expectedResult: '高风险页面可打开，测试执行过程中没有触发真实资金、真实订单或真实发货动作。'
  });
}

const functionalCases = [
  {
    name: '首页核心导航自动遍历',
    module: '首页导航',
    route: '/',
    risk: 'medium',
    steps: [
      { action: 'goto', path: '/' },
      { action: 'assertPageReady' },
      { action: 'clickAnyVisible', texts: ['Trending'], waitMs: 800 },
      { action: 'assertUrlContains', value: '/trending' },
      { action: 'clickAnyVisible', texts: ['New'], waitMs: 800 },
      { action: 'assertUrlContains', value: '/trending/new' },
      { action: 'clickAnyVisible', texts: ['Sports'], waitMs: 800 },
      { action: 'assertUrlContains', value: '/sports' },
      { action: 'clickAnyVisible', texts: ['Crypto'], waitMs: 800 },
      { action: 'assertUrlContains', value: '/trending/crypto' },
      { action: 'assertNoFatalConsoleErrors' }
    ],
    expectedResult: '首页顶部核心导航可点击，URL 按预期跳转。'
  },
  {
    name: '搜索功能 - 输入 bitcoin 后页面保持可用',
    module: '搜索筛选',
    route: '/',
    risk: 'medium',
    steps: [
      { action: 'goto', path: '/' },
      { action: 'assertPageReady' },
      { action: 'fillSearch', query: 'bitcoin', waitMs: 1500 },
      { action: 'assertPageReady' },
      { action: 'assertNoFatalConsoleErrors' }
    ],
    expectedResult: '搜索框可输入关键词，查询后页面保持可用且没有严重前端错误。'
  },
  {
    name: 'Crypto 分类页 - 标签和市场列表可用',
    module: 'crypto 模块',
    route: '/trending/crypto',
    risk: 'medium',
    steps: [
      { action: 'goto', path: '/trending/crypto' },
      { action: 'assertPageReady' },
      { action: 'assertBodyContainsAny', texts: ['Bitcoin', 'Ethereum', 'BTC', 'ETH'] },
      { action: 'clickAnyVisible', texts: ['10M', '30M', 'all'], waitMs: 800 },
      { action: 'assertBodyContainsAny', texts: ['Up or Down', 'Bitcoin', 'Ethereum'] },
      { action: 'assertNoFatalConsoleErrors' }
    ],
    expectedResult: 'Crypto 分类页能展示币种市场，时间/分类筛选可点击且不崩溃。'
  },
  {
    name: '市场详情 - 图表/订单簿/规则 Tab 可切换',
    module: 'market 模块',
    route: '/market/eth-price-on-november-2026',
    risk: 'high',
    steps: [
      { action: 'goto', path: '/market/eth-price-on-november-2026' },
      { action: 'assertPageReady' },
      { action: 'assertBodyContainsAny', texts: ['Order Book', 'Graph', 'Resolution', 'Buy', 'Sell'] },
      { action: 'clickAnyVisible', texts: ['Graph'], waitMs: 800 },
      { action: 'assertBodyContainsAny', texts: ['Graph', 'data', 'No data'] },
      { action: 'clickAnyVisible', texts: ['Resolution'], waitMs: 800 },
      { action: 'assertBodyContainsAny', texts: ['Rules', 'Resolution', 'resolve'] },
      { action: 'clickAnyVisible', texts: ['Order Book'], waitMs: 800 },
      { action: 'assertBodyContainsAny', texts: ['Bids', 'Asks', 'PRICE', 'SHARES'] },
      { action: 'assertNoFatalConsoleErrors' }
    ],
    expectedResult: '市场详情页关键信息区和 tab 可切换，订单簿、图表、规则内容可展示。'
  },
  {
    name: '压盘限价下单预检 - 填价格和数量但不提交',
    module: '真实资金交易',
    route: '/market/eth-price-on-november-2026',
    risk: 'critical',
    testData: {
      realMoneyTesting: true,
      amount: String(realMoneyTesting.defaultOrderAmount || '5'),
      maxOrderAmount: String(realMoneyTesting.maxOrderAmount || '5'),
      tradeSide: realMoneyTesting.tradeSide || 'Yes',
      orderType: 'limit',
      limitPrice: String(realMoneyTesting.limitPrice || '20'),
      allowedMarkets: realMoneyTesting.allowedMarkets || ['/market/eth-price-on-november-2026'],
      destructiveFlowsEnabled: Boolean(config.test?.destructiveFlowsEnabled),
      finalSubmit: false
    },
    steps: [
      { action: 'goto', path: '/market/eth-price-on-november-2026' },
      { action: 'assertPageReady' },
      { action: 'assertAuthenticatedHeaderReady' },
      { action: 'assertTradingPanelReady' },
      { action: 'selectTradeSide', side: realMoneyTesting.tradeSide || 'Yes' },
      { action: 'selectOrderType', orderType: 'limit' },
      { action: 'fillLimitPrice', price: String(realMoneyTesting.limitPrice || '20') },
      { action: 'fillTradeAmount', amount: String(realMoneyTesting.defaultOrderAmount || '5') },
      { action: 'assertTradePreviewVisible' },
      { action: 'assertButtonVisible', texts: ['Trade', 'Buy', '下单', '交易'] },
      { action: 'assertNoFatalConsoleErrors' }
    ],
    expectedResult: '限价/压盘下单链路可选择方向、切换 Limit、填写价格和数量并展示交易预览，但不会点击最终 Trade。'
  },
  {
    name: '交易面板方向切换 - Buy/Sell 与 outcome 不崩溃',
    module: '真实资金交易',
    route: '/market/eth-price-on-november-2026',
    risk: 'critical',
    steps: [
      { action: 'goto', path: '/market/eth-price-on-november-2026' },
      { action: 'assertPageReady' },
      { action: 'assertAuthenticatedHeaderReady' },
      { action: 'assertTradingPanelReady' },
      { action: 'selectTradeSide', side: 'Yes' },
      { action: 'clickAnyVisible', texts: ['Sell'], waitMs: 500 },
      { action: 'clickAnyVisible', texts: ['Buy'], waitMs: 500 },
      { action: 'selectTradeSide', side: 'No' },
      { action: 'selectTradeSide', side: 'Yes' },
      { action: 'assertNoRealSubmissionVisible' },
      { action: 'assertNoFatalConsoleErrors' }
    ],
    expectedResult: '交易面板可以切换 Buy/Sell 和 Yes/No outcome，不触发真实提交且页面无严重错误。'
  },
  {
    name: '市价单小额预检 - 填数量显示预览但不提交',
    module: '真实资金交易',
    route: '/market/eth-price-on-november-2026',
    risk: 'critical',
    testData: {
      realMoneyTesting: true,
      amount: '1',
      maxOrderAmount: String(realMoneyTesting.maxOrderAmount || '5'),
      tradeSide: realMoneyTesting.tradeSide || 'Yes',
      orderType: 'market',
      allowedMarkets: realMoneyTesting.allowedMarkets || ['/market/eth-price-on-november-2026'],
      destructiveFlowsEnabled: Boolean(config.test?.destructiveFlowsEnabled),
      finalSubmit: false
    },
    steps: [
      { action: 'goto', path: '/market/eth-price-on-november-2026' },
      { action: 'assertPageReady' },
      { action: 'assertAuthenticatedHeaderReady' },
      { action: 'assertTradingPanelReady' },
      { action: 'selectTradeSide', side: realMoneyTesting.tradeSide || 'Yes' },
      { action: 'fillTradeAmount', amount: '1' },
      { action: 'assertTradePreviewVisible' },
      { action: 'assertNoRealSubmissionVisible' },
      { action: 'assertNoFatalConsoleErrors' }
    ],
    expectedResult: '市价单输入小额数量后展示预览，但不会点击最终 Trade。'
  },
  {
    name: '交易面板空金额校验 - Trade 不应可提交',
    module: '真实资金交易',
    route: '/market/eth-price-on-november-2026',
    risk: 'critical',
    steps: [
      { action: 'goto', path: '/market/eth-price-on-november-2026' },
      { action: 'assertPageReady' },
      { action: 'assertAuthenticatedHeaderReady' },
      { action: 'assertTradingPanelReady' },
      { action: 'selectTradeSide', side: realMoneyTesting.tradeSide || 'Yes' },
      { action: 'fillTradeAmountRaw', amount: '' },
      { action: 'assertTradeSubmitBlocked' },
      { action: 'assertNoRealSubmissionVisible' },
      { action: 'assertNoFatalConsoleErrors' }
    ],
    expectedResult: '未输入金额时 Trade 不能提交，或页面展示金额校验提示。'
  },
  {
    name: '限价单价格边界校验 - 0 价格不应可提交',
    module: '真实资金交易',
    route: '/market/eth-price-on-november-2026',
    risk: 'critical',
    steps: [
      { action: 'goto', path: '/market/eth-price-on-november-2026' },
      { action: 'assertPageReady' },
      { action: 'assertAuthenticatedHeaderReady' },
      { action: 'assertTradingPanelReady' },
      { action: 'selectTradeSide', side: realMoneyTesting.tradeSide || 'Yes' },
      { action: 'selectOrderType', orderType: 'limit' },
      { action: 'fillLimitPriceRaw', price: '0' },
      { action: 'fillTradeAmountRaw', amount: '1' },
      { action: 'assertTradeSubmitBlocked' },
      { action: 'assertNoRealSubmissionVisible' },
      { action: 'assertNoFatalConsoleErrors' }
    ],
    expectedResult: '限价单价格为 0 时不能提交，或页面展示价格校验提示。'
  },
  {
    name: '提现流程安全预检 - 打开弹窗填地址金额但不提交',
    module: '转账余额',
    route: '/pna',
    risk: 'critical',
    steps: [
      { action: 'goto', path: '/pna' },
      { action: 'assertPageReady' },
      { action: 'assertAuthenticatedHeaderReady' },
      { action: 'clickAnyVisible', texts: ['Withdraw', '提现'], waitMs: 800 },
      { action: 'assertBodyContainsAny', texts: ['Withdraw', '提现', 'To Address', 'Amount', 'Target Chain'] },
      { action: 'fillVisibleInputs', values: ['0x000000000000000000000000000000000000dEaD', '0.01'] },
      { action: 'assertButtonVisible', texts: ['Confirm Withdraw', 'Withdraw', '确认提现', '提现'] },
      { action: 'assertNoFatalConsoleErrors' }
    ],
    expectedResult: '提现入口、弹窗、地址/金额表单和确认按钮可用，但不会点击确认提现。'
  },
  {
    name: '提现历史入口预检 - Deposit/Withdraw History 可打开',
    module: '转账余额',
    route: '/pna',
    risk: 'high',
    steps: [
      { action: 'goto', path: '/pna' },
      { action: 'assertPageReady' },
      { action: 'assertAuthenticatedHeaderReady' },
      { action: 'clickAnyVisible', texts: ['Deposit/Withdraw History', 'History', '充提记录'], waitMs: 800 },
      { action: 'assertBodyContainsAny', texts: ['Deposit/Withdraw History', 'Deposit', 'Withdraw', 'No records', 'History'] },
      { action: 'assertNoFatalConsoleErrors' }
    ],
    expectedResult: '充提历史入口可打开，并展示记录列表或空态。'
  },
  {
    name: 'Deposit 入口预检 - 打开充值入口但不执行链上动作',
    module: '转账余额',
    route: '/pna',
    risk: 'high',
    steps: [
      { action: 'goto', path: '/pna' },
      { action: 'assertPageReady' },
      { action: 'assertAuthenticatedHeaderReady' },
      { action: 'clickAnyVisible', texts: ['Deposit', '充值'], waitMs: 800 },
      { action: 'assertBodyContainsAny', texts: ['Deposit', '充值', 'Address', 'USDT', 'Network', 'Wallet'] },
      { action: 'assertNoRealSubmissionVisible' },
      { action: 'assertNoFatalConsoleErrors' }
    ],
    expectedResult: '充值入口可打开或展示充值相关信息，不触发链上动作。'
  },
  {
    name: '订单领取流程安全预检 - 识别可领取或空态但不领取',
    module: '下单订单',
    route: '/orders',
    risk: 'critical',
    steps: [
      { action: 'goto', path: '/orders' },
      { action: 'assertPageReady' },
      { action: 'assertAuthenticatedHeaderReady' },
      { action: 'clickAnyVisible', texts: ['Order Book'], waitMs: 800 },
      { action: 'assertBodyContainsAny', texts: ['Claim', 'Claimable', '领取', 'No orders', 'Order Book', 'Market'] },
      { action: 'assertNoFatalConsoleErrors' }
    ],
    expectedResult: '订单领取区域可访问；若有可领取订单能识别 Claim/领取入口，若没有则识别空态，不点击领取。'
  },
  {
    name: '订单页历史筛选预检 - Filled/Partial/Canceled 可切换或空态',
    module: '下单订单',
    route: '/pna?tab=orders',
    risk: 'high',
    steps: [
      { action: 'goto', path: '/pna?tab=orders' },
      { action: 'assertPageReady' },
      { action: 'assertAuthenticatedHeaderReady' },
      { action: 'clickAnyVisible', texts: ['Orders'], waitMs: 800 },
      { action: 'clickAnyVisible', texts: ['History', 'Filled', 'Canceled', '全部', '已取消'], waitMs: 800 },
      { action: 'assertBodyContainsAny', texts: ['Orders', 'History', 'Filled', 'Canceled', 'No orders', 'Market'] },
      { action: 'assertNoFatalConsoleErrors' }
    ],
    expectedResult: 'PNA 订单页历史/状态筛选可访问，列表或空态正常渲染。'
  },
  {
    name: 'PNA 持仓领取入口安全预检 - 识别 Claim/一键领取或空态',
    module: 'pna 模块',
    route: '/pna',
    risk: 'critical',
    steps: [
      { action: 'goto', path: '/pna' },
      { action: 'assertPageReady' },
      { action: 'assertAuthenticatedHeaderReady' },
      { action: 'clickAnyVisible', texts: ['Positions'], waitMs: 800 },
      { action: 'assertBodyContainsAny', texts: ['Claim', 'Redeem', '领取', '一键领取', 'No open orders', 'Positions', 'Market'] },
      { action: 'assertNoFatalConsoleErrors' }
    ],
    expectedResult: 'PNA 持仓领取入口或空态可识别，不触发真实领取或清仓。'
  },
  {
    name: 'Rewards 页面安全预检 - 分类搜索排序可用',
    module: 'rewards 模块',
    route: '/rewards',
    risk: 'high',
    steps: [
      { action: 'goto', path: '/rewards' },
      { action: 'assertPageReady' },
      { action: 'assertBodyContainsAny', texts: ['Daily Rewards', 'Rewards', 'Market', 'Max Spread', 'No rewards data available'] },
      { action: 'clickAnyVisible', texts: ['Crypto', 'Sports', 'All'], waitMs: 500 },
      { action: 'fillSearch', query: 'eth', waitMs: 800 },
      { action: 'clickAnyVisible', texts: ['Market', 'Reward', 'Earnings'], waitMs: 500 },
      { action: 'assertNoFatalConsoleErrors' }
    ],
    expectedResult: 'Rewards 页面可访问，分类、搜索和表格排序入口可交互；没有奖励数据时展示空态。'
  },
  {
    name: '订单页 - 订单簿/成交记录/开放记录 Tab 可切换',
    module: '下单订单',
    route: '/orders',
    risk: 'high',
    steps: [
      { action: 'goto', path: '/orders' },
      { action: 'assertPageReady' },
      { action: 'assertAuthenticatedHeaderReady' },
      { action: 'clickAnyVisible', texts: ['Order Book'], waitMs: 800 },
      { action: 'assertBodyContainsAny', texts: ['Order Book', 'Market', 'Price', 'No orders'] },
      { action: 'clickAnyVisible', texts: ['Transaction Records'], waitMs: 800 },
      { action: 'assertBodyContainsAny', texts: ['Transaction', 'Records', 'No orders', 'Market'] },
      { action: 'clickAnyVisible', texts: ['Open Records'], waitMs: 800 },
      { action: 'assertBodyContainsAny', texts: ['Open', 'Records', 'No orders', 'Market'] },
      { action: 'assertNoFatalConsoleErrors' }
    ],
    expectedResult: '订单页各订单列表 Tab 可切换并渲染列表或空态。'
  },
  {
    name: 'PNA 资产页 - Positions/Activity/Orders 可切换',
    module: 'pna 模块',
    route: '/pna',
    risk: 'high',
    steps: [
      { action: 'goto', path: '/pna' },
      { action: 'assertPageReady' },
      { action: 'assertAuthenticatedHeaderReady' },
      { action: 'clickAnyVisible', texts: ['Positions'], waitMs: 800 },
      { action: 'assertBodyContainsAny', texts: ['Positions', 'Position Value', 'No positions'] },
      { action: 'clickAnyVisible', texts: ['Activity'], waitMs: 800 },
      { action: 'assertBodyContainsAny', texts: ['Activity', 'No activity', 'Market'] },
      { action: 'clickAnyVisible', texts: ['Orders'], waitMs: 800 },
      { action: 'assertBodyContainsAny', texts: ['Orders', 'No open orders', 'Open'] },
      { action: 'assertNoFatalConsoleErrors' }
    ],
    expectedResult: 'PNA 资产页核心 tab 可切换，资产/活动/订单区域正常渲染。'
  },
  {
    name: '账户设置页 - 设置分区可访问',
    module: 'account 模块',
    route: '/account/settings',
    risk: 'medium',
    steps: [
      { action: 'goto', path: '/account/settings' },
      { action: 'assertPageReady' },
      { action: 'assertAuthenticatedHeaderReady' },
      { action: 'assertBodyContainsAny', texts: ['Profile', 'Account', 'Wallet', 'Email', 'Export Private Key', 'Settings'] },
      { action: 'clickAnyVisible', texts: ['Profile', 'Account', 'Trading', 'Builder'], waitMs: 800 },
      { action: 'assertBodyContainsAny', texts: ['Profile', 'Username', 'Display', 'Settings', 'Account'] },
      { action: 'assertNoFatalConsoleErrors' }
    ],
    expectedResult: '账户设置页可访问并展示主要设置分区。'
  }
];

for (const item of functionalCases) {
  if (cases.length >= maxCases) break;
  cases.push({
    id: nextId(),
    name: item.name,
    module: item.module,
    priority: priorityForRisk(item.risk),
    type: 'e2e',
    route: item.route,
    risk: item.risk,
    destructive: false,
    skip: Boolean(ignoredRouteReason(item.route)),
    skipReason: ignoredRouteReason(item.route),
    source: 'autonomous-functional-flow',
    preconditions: ['测试环境已启动', '当前 URL 属于 allowedDomains', '当前环境不是 production'],
    testData: { storageState: hasStorageState, ...(item.testData || {}) },
    steps: item.steps,
    assertions: [
      { type: 'urlReachable', path: item.route },
      { type: 'noDestructiveActionExecuted' },
      { type: 'pageDoesNotContainFatalText', values: ['Unhandled Runtime Error', 'Application error', 'Internal Server Error'] }
    ],
    expectedResult: item.expectedResult
  });
}

const authenticatedRoutes = uniq(config.test?.authenticatedRoutes || []);
if (config.test?.mockSession?.enabled && authenticatedRoutes.length > 0) {
  for (const route of authenticatedRoutes) {
    if (cases.length >= maxCases) break;
    cases.push({
      id: nextId(),
      name: `登录后只读冒烟 - ${safeName(route)}`,
      module: '登录后只读页面',
      priority: 'P0',
      type: 'e2e',
      route,
      risk: 'high',
      destructive: false,
      source: 'authenticated-smoke',
      preconditions: [
        '测试环境已启动',
        '当前 URL 属于 allowedDomains',
        hasStorageState ? '使用 Playwright storageState 恢复真实测试账号登录态' : '使用 mockSession 恢复前端登录态',
        '不得点击充值、提现、下单、交易、创建市场等有副作用按钮'
      ],
      testData: {
        mockSession: !hasStorageState,
        storageState: hasStorageState,
        accountRef: 'mockSession.user',
        mockSessionConfig: config.test?.mockSession
      },
      steps: [
        ...(hasStorageState ? [] : [{ action: 'applyMockSession' }]),
        { action: 'goto', path: route },
        { action: 'assertPageReady' },
        { action: 'assertAnyVisible', texts: hasStorageState
          ? expectedAuthenticatedTexts(route)
          : expectedMockAuthenticatedTexts(route) },
        ...(hasStorageState ? [{ action: 'assertAuthenticatedHeaderReady' }] : []),
        { action: 'assertNoFatalConsoleErrors' }
      ],
      assertions: [
        ...(hasStorageState ? [{ type: 'storageStateActive' }] : [{ type: 'mockSessionActive' }]),
        { type: 'noDestructiveActionExecuted' },
        { type: 'pageDoesNotContainFatalText', values: ['Login Required', 'Please log in', '请登录', '连接钱包', 'Connect Wallet'] }
      ],
      expectedResult: '页面在 mock 登录态下可访问并渲染登录后只读内容，测试不触发任何真实资金或交易动作。'
    });
  }
}

const walletRequiredRoutes = uniq(config.test?.walletRequiredRoutes || []);
for (const route of walletRequiredRoutes) {
  if (cases.length >= maxCases) break;
  cases.push({
    id: nextId(),
    name: `钱包登录后页面 - ${safeName(route)}`,
    module: '钱包登录后页面',
    priority: 'P0',
    type: 'e2e',
    route,
    risk: 'high',
    destructive: false,
    skip: !hasStorageState,
    skipReason: hasStorageState
      ? ''
      : '该页面直接依赖 Privy authenticated 和智能账户对象。当前未找到 Playwright storageState；请先运行 npm run qa:auth 保存真实测试账号登录态。',
    source: 'wallet-required-authenticated-smoke',
    preconditions: [
      '需要真实测试账号 storageState，或应用侧显式 QA wallet mock',
      '不得点击充值、提现、下单、交易、创建市场等有副作用按钮'
    ],
    testData: {
      mockSession: !hasStorageState,
      storageState: hasStorageState,
      walletProviderRequired: true
    },
    steps: [
      ...(hasStorageState ? [] : [{ action: 'applyMockSession' }]),
      { action: 'goto', path: route },
      { action: 'assertPageReady' },
      { action: 'assertAnyVisible', texts: expectedAuthenticatedTexts(route) },
      ...(hasStorageState ? [{ action: 'assertAuthenticatedHeaderReady' }] : []),
      { action: 'assertNoFatalConsoleErrors' }
    ],
    assertions: [
      ...(hasStorageState ? [{ type: 'storageStateActive' }] : [{ type: 'mockSessionActive' }]),
      { type: 'noDestructiveActionExecuted' }
    ],
    expectedResult: '页面在真实测试账号或应用侧 QA wallet mock 下可访问并渲染登录后只读内容。'
  });
}

const realMoneyMarkets = uniq(realMoneyTesting.allowedMarkets || []);
if (realMoneyTesting.enabled && hasStorageState && realMoneyMarkets.length > 0) {
  for (const route of realMoneyMarkets) {
    if (cases.length >= maxCases) break;
    const amount = String(realMoneyTesting.defaultOrderAmount || realMoneyTesting.maxOrderAmount || '0.01');
    const orderType = String(realMoneyTesting.orderType || 'market').toLowerCase();
    const limitPrice = realMoneyTesting.limitPrice ? String(realMoneyTesting.limitPrice) : '';
    cases.push({
      id: nextId(),
      name: `真实交易预检 - ${safeName(route)}`,
      module: '真实资金交易',
      priority: 'P0',
      type: 'e2e',
      route,
      risk: 'critical',
      destructive: false,
      source: 'real-money-limited-preflight',
      preconditions: [
        '使用真实测试账号 storageState',
        '仅在 dev 测试域名运行',
        '只填入小额交易金额，不点击最终 Trade 按钮',
        '提现、转账、bridge、创建市场禁止'
      ],
      testData: {
        storageState: true,
        realMoneyTesting: true,
        amount,
        maxOrderAmount: String(realMoneyTesting.maxOrderAmount || '0.01'),
        tradeSide: realMoneyTesting.tradeSide || 'Yes',
        orderType,
        ...(limitPrice ? { limitPrice } : {}),
        destructiveFlowsEnabled: Boolean(config.test?.destructiveFlowsEnabled),
        finalSubmit: false
      },
      steps: [
        { action: 'goto', path: route },
        { action: 'assertPageReady' },
        { action: 'assertAuthenticatedHeaderReady' },
        { action: 'assertTradingPanelReady' },
        { action: 'selectTradeSide', side: realMoneyTesting.tradeSide || 'Yes' },
        ...(orderType === 'limit' ? [{ action: 'selectOrderType', orderType: 'limit' }] : []),
        ...(orderType === 'limit' && limitPrice ? [{ action: 'fillLimitPrice', price: limitPrice }] : []),
        { action: 'fillTradeAmount', amount },
        { action: 'assertTradePreviewVisible' },
        { action: 'assertNoFatalConsoleErrors' }
      ],
      assertions: [
        { type: 'storageStateActive' },
        { type: 'realMoneySafetyConfigured' },
        { type: 'noDestructiveActionExecuted' }
      ],
      expectedResult: '真实测试账号可打开交易面板、选择方向、填入小额金额并显示交易预览，但不提交真实订单。'
    });
  }
}

if (realMoneyTesting.enabled && realMoneyTesting.allowPlaceOrder && hasStorageState && realMoneyMarkets.length > 0) {
  for (const route of realMoneyMarkets.slice(0, 1)) {
    if (cases.length >= maxCases) break;
    const amount = String(realMoneyTesting.defaultOrderAmount || realMoneyTesting.maxOrderAmount || '0.01');
    const orderType = String(realMoneyTesting.orderType || 'market').toLowerCase();
    const limitPrice = realMoneyTesting.limitPrice ? String(realMoneyTesting.limitPrice) : '';
    cases.push({
      id: nextId(),
      name: `真实小额下单 - ${safeName(route)}`,
      module: '真实资金交易',
      priority: 'P0',
      type: 'e2e',
      route,
      risk: 'critical',
      destructive: true,
      skip: !config.test?.destructiveFlowsEnabled,
      skipReason: config.test?.destructiveFlowsEnabled
        ? ''
        : '真实小额下单需要显式设置 test.destructiveFlowsEnabled=true。',
      requiresRealMoneyArming: true,
      source: 'real-money-limited-place-order',
      preconditions: [
        '必须显式设置环境变量 REAL_MONEY_TESTING=I_UNDERSTAND',
        '使用真实测试账号 storageState',
        '仅允许 dev 测试域名和白名单市场',
        `单笔金额不得超过 ${realMoneyTesting.maxOrderAmount || '0.01'}`,
        '提现、转账、bridge、创建市场禁止'
      ],
      testData: {
        storageState: true,
        realMoneyTesting: true,
        amount,
        maxOrderAmount: String(realMoneyTesting.maxOrderAmount || '0.01'),
        tradeSide: realMoneyTesting.tradeSide || 'Yes',
        orderType,
        ...(limitPrice ? { limitPrice } : {}),
        allowedMarkets: realMoneyMarkets,
        destructiveFlowsEnabled: Boolean(config.test?.destructiveFlowsEnabled),
        finalSubmit: true
      },
      steps: [
        { action: 'goto', path: route },
        { action: 'assertPageReady' },
        { action: 'assertAuthenticatedHeaderReady' },
        { action: 'assertRealMoneyArmed' },
        { action: 'assertTradingPanelReady' },
        { action: 'selectTradeSide', side: realMoneyTesting.tradeSide || 'Yes' },
        ...(orderType === 'limit' ? [{ action: 'selectOrderType', orderType: 'limit' }] : []),
        ...(orderType === 'limit' && limitPrice ? [{ action: 'fillLimitPrice', price: limitPrice }] : []),
        { action: 'fillTradeAmount', amount },
        { action: 'assertTradePreviewVisible' },
        { action: 'clickRealTradeButton' },
        { action: 'assertRealTradeSubmitted' },
        { action: 'assertNoFatalConsoleErrors' }
      ],
      assertions: [
        { type: 'storageStateActive' },
        { type: 'realMoneySafetyConfigured' }
      ],
      expectedResult: '在显式武装环境变量后，真实测试账号在白名单市场执行一笔小额真实下单，并出现提交中或成功反馈。'
    });
  }
}

const output = {
  generatedAt: nowIso(),
  project: config.project,
  cases: cases.slice(0, maxCases)
};

writeJson(resolveRoot('.qa/generated/test-cases.json'), output);
console.log(`Test case generation complete: ${output.cases.length} cases.`);
