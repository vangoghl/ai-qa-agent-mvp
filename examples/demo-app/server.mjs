import http from 'node:http';

const port = Number(process.env.PORT || 4173);

function layout(title, body) {
  return `<!doctype html>
<html lang="zh-CN">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${title}</title>
  <style>
    body { font-family: system-ui, -apple-system, Segoe UI, sans-serif; margin: 0; background: #f7f7f8; color: #111827; }
    header { background: white; border-bottom: 1px solid #e5e7eb; padding: 16px 24px; display: flex; gap: 16px; align-items: center; }
    main { max-width: 880px; margin: 32px auto; background: white; padding: 28px; border-radius: 16px; box-shadow: 0 8px 30px rgba(0,0,0,.06); }
    nav a { margin-right: 12px; color: #2563eb; }
    label { display: block; margin-top: 12px; font-weight: 600; }
    input { width: 100%; max-width: 360px; padding: 10px; margin-top: 6px; border: 1px solid #d1d5db; border-radius: 8px; }
    button { margin-top: 16px; padding: 10px 14px; border: 0; background: #2563eb; color: white; border-radius: 8px; cursor: pointer; }
    .danger { color: #b91c1c; }
    .success { color: #047857; }
    .card { border: 1px solid #e5e7eb; border-radius: 12px; padding: 16px; margin: 12px 0; }
  </style>
</head>
<body>
  <header>
    <strong>AI QA Demo App</strong>
    <nav>
      <a href="/">首页</a>
      <a href="/login">登录</a>
      <a href="/dashboard">仪表盘</a>
      <a href="/products">商品</a>
      <a href="/cart">购物车</a>
      <a href="/checkout">下单</a>
      <a href="/transfer">转账</a>
    </nav>
  </header>
  <main>${body}</main>
</body>
</html>`;
}

function home() {
  return layout('首页', `<h1>首页导航</h1><p>这是用于验证 AI QA Agent MVP 的演示应用。</p><p>核心流程：登录、商品、购物车、下单、转账。</p>`);
}

function login() {
  return layout('登录', `<h1>登录</h1>
<form onsubmit="event.preventDefault(); localStorage.setItem('demo_user', document.querySelector('#username').value || 'demo_user'); location.href='/dashboard';">
  <label for="username">账号</label><input id="username" name="username" value="demo_user" />
  <label for="password">密码</label><input id="password" name="password" type="password" value="demo_password" />
  <button type="submit">登录</button>
</form>`);
}

function dashboard() {
  return layout('仪表盘', `<h1>仪表盘</h1><p class="success">登录后的核心入口页面。</p><div class="card">今日订单：3</div><div class="card">账户余额：1000.00</div>`);
}

function products() {
  return layout('商品列表', `<h1>商品列表</h1><div class="card"><h2>测试商品 A</h2><p>库存：10</p><button onclick="localStorage.setItem('cart','A'); location.href='/cart';">加入购物车</button></div><div class="card"><h2>测试商品 B</h2><p>库存：0</p><button disabled>已售罄</button></div>`);
}

function cart() {
  return layout('购物车', `<h1>购物车</h1><p>测试商品 A x 1</p><a href="/checkout"><button>去结算</button></a>`);
}

function checkout() {
  return layout('下单结算', `<h1>下单结算</h1><form onsubmit="event.preventDefault(); const address=document.querySelector('#address').value; const msg=document.querySelector('#msg'); if(!address){msg.textContent='请填写收货地址';msg.className='danger';return;} msg.textContent='订单提交成功';msg.className='success';"><label for="address">收货地址</label><input id="address" name="address" placeholder="测试地址" /><button type="submit">提交订单</button><p id="msg" role="status"></p></form>`);
}

function transfer() {
  return layout('转账', `<h1>转账</h1><form onsubmit="event.preventDefault(); const amount=Number(document.querySelector('#amount').value); const msg=document.querySelector('#msg'); if(!amount || amount <= 0){msg.textContent='金额必须大于 0'; msg.className='danger'; return;} if(amount > 1){msg.textContent='MVP 安全限制：测试转账金额不能超过 1.00'; msg.className='danger'; return;} msg.textContent='请确认转账信息（演示环境不会真实转账）'; msg.className='success';"><label for="receiver">收款账户</label><input id="receiver" name="receiver" value="test_receiver" /><label for="amount">金额</label><input id="amount" name="amount" value="0" /><button type="submit">下一步</button><p id="msg" role="status"></p></form>`);
}

const routes = new Map([
  ['/', home],
  ['/login', login],
  ['/dashboard', dashboard],
  ['/products', products],
  ['/cart', cart],
  ['/checkout', checkout],
  ['/transfer', transfer]
]);

const server = http.createServer((req, res) => {
  const url = new URL(req.url || '/', `http://${req.headers.host}`);
  if (url.pathname === '/health') {
    res.writeHead(200, { 'content-type': 'application/json' });
    res.end(JSON.stringify({ ok: true }));
    return;
  }
  const handler = routes.get(url.pathname);
  if (!handler) {
    res.writeHead(404, { 'content-type': 'text/html; charset=utf-8' });
    res.end(layout('404', '<h1>404</h1><p>Not Found</p>'));
    return;
  }
  res.writeHead(200, { 'content-type': 'text/html; charset=utf-8' });
  res.end(handler());
});

server.listen(port, '127.0.0.1', () => {
  console.log(`AI QA demo app running at http://127.0.0.1:${port}`);
});
