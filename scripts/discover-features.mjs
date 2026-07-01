import { readConfig, readJson, resolveRoot, uniq, writeJson, nowIso } from './common.mjs';

const config = readConfig();
const scan = readJson(resolveRoot('.qa/generated/project-scan.json'));

const dictionary = [
  { keys: ['login', 'signin', 'auth', '登录'], name: '登录认证', risk: 'medium', rules: ['用户必须通过认证后访问受保护页面', '登录失败时应给出明确错误提示'] },
  { keys: ['register', 'signup', '注册'], name: '注册', risk: 'medium', rules: ['注册表单应校验必填项、格式和重复账号'] },
  { keys: ['product', 'goods', 'item', '商品'], name: '商品', risk: 'medium', rules: ['商品列表应可访问，商品状态应正确展示'] },
  { keys: ['cart', '购物车'], name: '购物车', risk: 'high', rules: ['购物车数量和金额应正确，重复操作不能产生异常状态'] },
  { keys: ['checkout', 'order', 'orders', '下单', '订单'], name: '下单订单', risk: 'high', rules: ['下单必须校验库存、地址、价格、优惠和重复提交', '订单成功后应生成可查询订单记录'] },
  { keys: ['payment', 'pay', '支付'], name: '支付', risk: 'critical', rules: ['支付只能在沙箱/Mock 环境执行', '支付状态必须和订单状态保持一致'] },
  { keys: ['transfer', '转账', 'balance', '余额'], name: '转账余额', risk: 'critical', rules: ['转账金额必须大于 0', '余额不足不能转账', '转账成功后余额和流水必须一致', '失败后不能扣款'] },
  { keys: ['admin', '后台', '管理'], name: '后台管理', risk: 'high', rules: ['后台页面必须校验角色权限'] },
  { keys: ['search', 'filter', '搜索', '筛选'], name: '搜索筛选', risk: 'medium', rules: ['搜索/筛选条件应正确影响结果集，并支持空结果提示'] },
  { keys: ['refund', '退款'], name: '退款', risk: 'critical', rules: ['退款必须校验订单状态、金额和幂等性'] }
];

function routeModule(route) {
  const segment = route.split('/').filter(Boolean)[0] || 'home';
  const haystack = `${route} ${segment}`.toLowerCase();
  const hit = dictionary.find((entry) => entry.keys.some((key) => haystack.includes(key.toLowerCase())));
  if (hit) return { key: segment, ...hit };
  if (segment === 'home') return { key: 'home', name: '首页导航', risk: 'medium', rules: ['首页应可访问，核心导航应可点击'] };
  return { key: segment, name: `${segment} 模块`, risk: 'medium', rules: [`${segment} 页面应可访问并完成基础渲染`] };
}

const modulesByName = new Map();
for (const route of scan.routes || ['/']) {
  const moduleInfo = routeModule(route);
  const current = modulesByName.get(moduleInfo.name) || {
    id: moduleInfo.key,
    name: moduleInfo.name,
    risk: moduleInfo.risk,
    routes: [],
    businessRules: [],
    testPoints: []
  };
  current.routes.push(route);
  current.businessRules.push(...moduleInfo.rules);
  current.testPoints.push(`${route} 页面可访问且无严重前端错误`);
  if (moduleInfo.risk === 'critical') current.risk = 'critical';
  else if (moduleInfo.risk === 'high' && current.risk !== 'critical') current.risk = 'high';
  modulesByName.set(moduleInfo.name, current);
}

for (const file of scan.files || []) {
  for (const signal of file.signals || []) {
    const hit = dictionary.find((entry) => entry.keys.some((key) => key.toLowerCase() === String(signal).toLowerCase()));
    if (!hit) continue;
    const current = modulesByName.get(hit.name) || {
      id: hit.keys[0], name: hit.name, risk: hit.risk, routes: [], businessRules: [], testPoints: []
    };
    current.businessRules.push(...hit.rules);
    current.testPoints.push(`从 ${file.path} 发现 ${signal} 相关逻辑，需要补充功能测试`);
    modulesByName.set(hit.name, current);
  }
}

const modules = [...modulesByName.values()].map((module) => ({
  ...module,
  routes: uniq(module.routes).sort(),
  businessRules: uniq(module.businessRules),
  testPoints: uniq(module.testPoints).slice(0, 20)
}));

const featureMap = {
  generatedAt: nowIso(),
  project: config.project,
  app: { baseUrl: config.app?.baseUrl },
  summary: {
    moduleCount: modules.length,
    criticalModules: modules.filter((module) => module.risk === 'critical').map((module) => module.name),
    highRiskModules: modules.filter((module) => ['critical', 'high'].includes(module.risk)).map((module) => module.name)
  },
  modules,
  limitations: [
    'MVP 版本先生成可无人值守执行的冒烟/基础功能测试。复杂业务预期由 Codex 在读取文档和代码后继续补全。',
    '默认不执行真实支付、真实转账、真实发货等有副作用操作。',
    '如缺少测试账号、测试数据或沙箱接口，高风险流程会降级为页面可达性和表单前置校验。'
  ]
};

writeJson(resolveRoot('.qa/generated/feature-map.json'), featureMap);
console.log(`Feature discovery complete: ${modules.length} modules.`);
