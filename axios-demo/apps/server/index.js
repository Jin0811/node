const express = require("express");
const cors = require("cors");
const app = express();
const PORT = process.env.PORT || 3000;

// ==================== Token 配置 ====================

const TOKEN_CONFIG = {
  accessTokenExpiry: 5 * 60 * 1000,    // access_token 5分钟过期
  refreshTokenExpiry: 60 * 60 * 1000,  // refresh_token 60分钟过期
  secret: 'demo-secret-key-2024'       // 模拟密钥
};

// 存储已发行的 tokens (生产环境应使用 Redis 等)
const tokenStore = new Map();

// ==================== Token 工具函数 ====================

/** 生成简单的 token */
function generateToken(payload, expiry) {
  const header = Buffer.from(JSON.stringify({ alg: 'HS256', typ: 'JWT' })).toString('base64');
  const data = Buffer.from(JSON.stringify({
    ...payload,
    iat: Date.now(),
    exp: Date.now() + expiry
  })).toString('base64');
  const signature = Buffer.from(TOKEN_CONFIG.secret + data).toString('base64').substring(0, 20);
  return `${header}.${data}.${signature}`;
}

/** 解析 token */
function parseToken(token) {
  try {
    const parts = token.split('.');
    if (parts.length !== 3) return null;
    const payload = JSON.parse(Buffer.from(parts[1], 'base64').toString());
    return payload;
  } catch (e) {
    return null;
  }
}

/** 验证 token 是否有效 */
function verifyToken(token) {
  const payload = parseToken(token);
  if (!payload) return { valid: false, error: 'Invalid token format' };
  if (Date.now() > payload.exp) return { valid: false, error: 'Token expired', expired: true };
  return { valid: true, payload };
}

/** 生成 token 对 */
function generateTokenPair(user) {
  const accessToken = generateToken(
    { userId: user.id, username: user.username, type: 'access' },
    TOKEN_CONFIG.accessTokenExpiry
  );
  const refreshToken = generateToken(
    { userId: user.id, username: user.username, type: 'refresh' },
    TOKEN_CONFIG.refreshTokenExpiry
  );
  
  // 存储 refresh token
  tokenStore.set(refreshToken, {
    userId: user.id,
    createdAt: Date.now(),
    expiresAt: Date.now() + TOKEN_CONFIG.refreshTokenExpiry
  });
  
  return { accessToken, refreshToken };
}

// ==================== 中间件配置 ====================

app.use(cors({
  origin: "*",
  methods: ["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization", "X-Custom-Header", "X-Request-Id", "_t"],
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// 请求日志中间件
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.path}`);
  next();
});

// ==================== 模拟数据 ====================

const users = [
  { id: 1, name: "张三", email: "zhangsan@example.com", role: "admin" },
  { id: 2, name: "李四", email: "lisi@example.com", role: "user" },
  { id: 3, name: "王五", email: "wangwu@example.com", role: "user" },
];

const orders = [
  { id: 1001, userId: 1, product: "iPhone 15", amount: 7999, status: "completed" },
  { id: 1002, userId: 2, product: "MacBook Pro", amount: 14999, status: "pending" },
  { id: 1003, userId: 1, product: "AirPods", amount: 1299, status: "shipped" },
];

const products = [
  { id: 1, name: "iPhone 15", price: 7999, stock: 100, category: "手机" },
  { id: 2, name: "MacBook Pro", price: 14999, stock: 50, category: "电脑" },
  { id: 3, name: "AirPods", price: 1299, stock: 200, category: "配件" },
  { id: 4, name: "iPad Pro", price: 8999, stock: 80, category: "平板" },
];

// ==================== 工具函数 ====================

/** 统一响应格式 */
const response = (res, code, message, data = null, statusCode = 200) => {
  res.status(statusCode).json({ code, message, data });
};

/** 成功响应 */
const success = (res, data, message = "操作成功") => {
  response(res, 200, message, data);
};

/** 错误响应 */
const error = (res, message, code = 500, statusCode = 500) => {
  response(res, code, message, null, statusCode);
};

// ==================== 用户管理 API ====================

// 获取用户列表
app.get("/api/users", (req, res) => {
  const { role, keyword } = req.query;
  let result = [...users];
  
  if (role) {
    result = result.filter(u => u.role === role);
  }
  if (keyword) {
    result = result.filter(u => u.name.includes(keyword) || u.email.includes(keyword));
  }
  
  success(res, result, "获取用户列表成功");
});

// 获取单个用户
app.get("/api/users/:id", (req, res) => {
  const user = users.find(u => u.id === parseInt(req.params.id));
  if (!user) {
    return error(res, "用户不存在", 404, 404);
  }
  success(res, user, "获取用户成功");
});

// 创建用户
app.post("/api/users", (req, res) => {
  const { name, email, role } = req.body;
  if (!name || !email) {
    return error(res, "姓名和邮箱必填", 400, 400);
  }
  const newUser = {
    id: users.length + 1,
    name,
    email,
    role: role || "user"
  };
  users.push(newUser);
  success(res, newUser, "创建用户成功");
});

// 更新用户
app.put("/api/users/:id", (req, res) => {
  const index = users.findIndex(u => u.id === parseInt(req.params.id));
  if (index === -1) {
    return error(res, "用户不存在", 404, 404);
  }
  users[index] = { ...users[index], ...req.body };
  success(res, users[index], "更新用户成功");
});

// 删除用户
app.delete("/api/users/:id", (req, res) => {
  const index = users.findIndex(u => u.id === parseInt(req.params.id));
  if (index === -1) {
    return error(res, "用户不存在", 404, 404);
  }
  const deleted = users.splice(index, 1)[0];
  success(res, deleted, "删除用户成功");
});

// ==================== 订单管理 API ====================

// 获取订单列表
app.get("/api/orders", (req, res) => {
  const { status, userId } = req.query;
  let result = [...orders];
  
  if (status) {
    result = result.filter(o => o.status === status);
  }
  if (userId) {
    result = result.filter(o => o.userId === parseInt(userId));
  }
  
  success(res, result, "获取订单列表成功");
});

// 获取单个订单
app.get("/api/orders/:id", (req, res) => {
  const order = orders.find(o => o.id === parseInt(req.params.id));
  if (!order) {
    return error(res, "订单不存在", 404, 404);
  }
  success(res, order, "获取订单成功");
});

// 创建订单
app.post("/api/orders", (req, res) => {
  const { userId, product, amount } = req.body;
  if (!userId || !product || !amount) {
    return error(res, "用户ID、商品和金额必填", 400, 400);
  }
  const newOrder = {
    id: 1000 + orders.length + 1,
    userId,
    product,
    amount,
    status: "pending"
  };
  orders.push(newOrder);
  success(res, newOrder, "创建订单成功");
});

// 更新订单状态
app.patch("/api/orders/:id", (req, res) => {
  const index = orders.findIndex(o => o.id === parseInt(req.params.id));
  if (index === -1) {
    return error(res, "订单不存在", 404, 404);
  }
  orders[index] = { ...orders[index], ...req.body };
  success(res, orders[index], "更新订单成功");
});

// ==================== 商品管理 API ====================

// 获取商品列表
app.get("/api/products", (req, res) => {
  const { category, keyword } = req.query;
  let result = [...products];
  
  if (category) {
    result = result.filter(p => p.category === category);
  }
  if (keyword) {
    result = result.filter(p => p.name.includes(keyword));
  }
  
  success(res, result, "获取商品列表成功");
});

// 获取单个商品
app.get("/api/products/:id", (req, res) => {
  const product = products.find(p => p.id === parseInt(req.params.id));
  if (!product) {
    return error(res, "商品不存在", 404, 404);
  }
  success(res, product, "获取商品成功");
});

// ==================== 测试专用 API ====================

// 延迟响应接口 - 用于测试超时和取消
app.get("/api/test/delay", (req, res) => {
  const delay = parseInt(req.query.ms) || 2000;
  const maxDelay = 30000;
  const actualDelay = Math.min(delay, maxDelay);
  
  setTimeout(() => {
    success(res, { delay: actualDelay }, `延迟${actualDelay}ms后响应`);
  }, actualDelay);
});

// 模拟错误接口 - 用于测试错误处理
app.get("/api/test/error/:code", (req, res) => {
  const code = parseInt(req.params.code) || 500;
  const messages = {
    400: "请求参数错误",
    401: "未授权访问",
    403: "禁止访问",
    404: "资源不存在",
    500: "服务器内部错误",
    502: "网关错误",
    503: "服务暂不可用"
  };
  error(res, messages[code] || `错误码: ${code}`, code, code);
});

// 模拟间歇性失败 - 用于测试重试机制
let failCount = 0;
app.get("/api/test/unstable", (req, res) => {
  const failTimes = parseInt(req.query.failTimes) || 2;
  failCount++;
  
  if (failCount <= failTimes) {
    console.log(`[unstable] 第${failCount}次请求，模拟失败`);
    return error(res, `模拟失败 (${failCount}/${failTimes})`, 500, 500);
  }
  
  console.log(`[unstable] 第${failCount}次请求，成功`);
  failCount = 0; // 重置计数
  success(res, { attempt: failCount + failTimes }, "请求成功（重试后）");
});

// 重置失败计数器
app.post("/api/test/unstable/reset", (req, res) => {
  failCount = 0;
  success(res, null, "重置成功");
});

// 回显请求头 - 用于测试请求头设置
app.get("/api/test/headers", (req, res) => {
  success(res, {
    authorization: req.headers.authorization || null,
    contentType: req.headers["content-type"] || null,
    customHeader: req.headers["x-custom-header"] || null,
    requestId: req.headers["x-request-id"] || null,
    allHeaders: req.headers
  }, "获取请求头成功");
});

// 回显请求体 - 用于测试POST数据
app.post("/api/test/echo", (req, res) => {
  success(res, {
    method: req.method,
    body: req.body,
    query: req.query,
    headers: {
      contentType: req.headers["content-type"],
      authorization: req.headers.authorization
    }
  }, "回显成功");
});

// 长轮询接口 - 用于测试取消请求
app.get("/api/test/longpoll", (req, res) => {
  const timeout = parseInt(req.query.timeout) || 10000;
  
  const timer = setTimeout(() => {
    success(res, { waited: timeout }, "长轮询完成");
  }, timeout);
  
  // 客户端断开时清理
  req.on("close", () => {
    clearTimeout(timer);
    console.log("[longpoll] 客户端断开连接");
  });
});

// ==================== Token 认证 API ====================

// 登录接口 - 返回 access_token 和 refresh_token
app.post("/api/auth/login", (req, res) => {
  const { username, password } = req.body;
  
  // 模拟用户验证
  if (username === "admin" && password === "123456") {
    const user = { id: 1, username: "admin", name: "管理员", role: "admin" };
    const tokens = generateTokenPair(user);
    
    console.log(`[Auth] 用户 ${username} 登录成功`);
    console.log(`[Auth] AccessToken 有效期: ${TOKEN_CONFIG.accessTokenExpiry / 1000}秒`);
    console.log(`[Auth] RefreshToken 有效期: ${TOKEN_CONFIG.refreshTokenExpiry / 1000}秒`);
    
    success(res, {
      accessToken: tokens.accessToken,
      refreshToken: tokens.refreshToken,
      expiresIn: TOKEN_CONFIG.accessTokenExpiry / 1000, // 秒
      user: { id: user.id, name: user.name, role: user.role }
    }, "登录成功");
  } else {
    error(res, "用户名或密码错误", 401, 401);
  }
});

// Token 刷新接口
app.post("/api/auth/refresh", (req, res) => {
  const { refreshToken } = req.body;
  
  if (!refreshToken) {
    return error(res, "未提供 refresh token", 400, 400);
  }
  
  // 验证 refresh token
  const result = verifyToken(refreshToken);
  
  if (!result.valid) {
    console.log(`[Auth] Refresh token 验证失败: ${result.error}`);
    // 清除无效的 token
    tokenStore.delete(refreshToken);
    return error(res, result.expired ? "Refresh token 已过期，请重新登录" : "无效的 refresh token", 401, 401);
  }
  
  // 检查 token 类型
  if (result.payload.type !== 'refresh') {
    return error(res, "无效的 token 类型", 401, 401);
  }
  
  // 检查 token 是否在存储中
  if (!tokenStore.has(refreshToken)) {
    return error(res, "Refresh token 已被撤销", 401, 401);
  }
  
  // 生成新的 token 对
  const user = { id: result.payload.userId, username: result.payload.username };
  const newTokens = generateTokenPair(user);
  
  // 删除旧的 refresh token (实现 rotation)
  tokenStore.delete(refreshToken);
  
  console.log(`[Auth] Token 刷新成功，用户: ${user.username}`);
  
  success(res, {
    accessToken: newTokens.accessToken,
    refreshToken: newTokens.refreshToken,
    expiresIn: TOKEN_CONFIG.accessTokenExpiry / 1000
  }, "Token 刷新成功");
});

// Token 验证中间件
const authMiddleware = (req, res, next) => {
  const auth = req.headers.authorization;
  
  if (!auth || !auth.startsWith("Bearer ")) {
    return error(res, "未提供有效的认证令牌", 401, 401);
  }
  
  const token = auth.substring(7);
  const result = verifyToken(token);
  
  if (!result.valid) {
    console.log(`[Auth] Token 验证失败: ${result.error}`);
    return error(res, result.expired ? "Token 已过期" : "无效的 token", 401, 401);
  }
  
  // 检查 token 类型
  if (result.payload.type !== 'access') {
    return error(res, "请使用 access token", 401, 401);
  }
  
  // 将用户信息附加到请求对象
  req.user = result.payload;
  next();
};

// 需要认证的接口 - 获取个人信息
app.get("/api/auth/profile", authMiddleware, (req, res) => {
  success(res, {
    id: req.user.userId,
    username: req.user.username,
    name: "管理员",
    email: "admin@example.com",
    role: "admin",
    tokenInfo: {
      issuedAt: new Date(req.user.iat).toISOString(),
      expiresAt: new Date(req.user.exp).toISOString()
    }
  }, "获取个人信息成功");
});

// 需要认证的受保护资源接口
app.get("/api/protected/data", authMiddleware, (req, res) => {
  success(res, {
    secretData: "这是受保护的数据内容",
    user: req.user.username,
    accessedAt: new Date().toISOString()
  }, "获取受保护数据成功");
});

// 登出接口 - 撤销 refresh token
app.post("/api/auth/logout", (req, res) => {
  const { refreshToken } = req.body;
  
  if (refreshToken && tokenStore.has(refreshToken)) {
    tokenStore.delete(refreshToken);
    console.log(`[Auth] 用户登出，refresh token 已撤销`);
  }
  
  success(res, null, "登出成功");
});

// 检查 token 状态接口 (调试用)
app.post("/api/auth/verify", (req, res) => {
  const { token } = req.body;
  
  if (!token) {
    return error(res, "未提供 token", 400, 400);
  }
  
  const result = verifyToken(token);
  
  if (result.valid) {
    const remainingTime = result.payload.exp - Date.now();
    success(res, {
      valid: true,
      type: result.payload.type,
      expiresIn: Math.floor(remainingTime / 1000),
      expiresAt: new Date(result.payload.exp).toISOString()
    }, "Token 有效");
  } else {
    success(res, {
      valid: false,
      error: result.error,
      expired: result.expired || false
    }, "Token 无效");
  }
});

// 模拟快速过期 - 设置 access token 为10秒过期 (测试用)
app.post("/api/auth/set-quick-expiry", (req, res) => {
  const seconds = parseInt(req.body.seconds) || 10;
  TOKEN_CONFIG.accessTokenExpiry = seconds * 1000;
  console.log(`[Auth] Access token 过期时间已设置为 ${seconds} 秒`);
  success(res, { accessTokenExpiry: seconds }, `Access token 过期时间已设置为 ${seconds} 秒`);
});

// 重置过期时间
app.post("/api/auth/reset-expiry", (req, res) => {
  TOKEN_CONFIG.accessTokenExpiry = 5 * 60 * 1000;
  TOKEN_CONFIG.refreshTokenExpiry = 60 * 60 * 1000;
  console.log(`[Auth] Token 过期时间已重置为默认值`);
  success(res, {
    accessTokenExpiry: 300,
    refreshTokenExpiry: 3600
  }, "Token 过期时间已重置");
});

// ==================== 根路径 ====================

app.get("/", (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html>
    <head>
      <title>API Server</title>
      <style>
        body { font-family: Arial, sans-serif; max-width: 800px; margin: 50px auto; padding: 20px; }
        h1 { color: #333; }
        h2 { color: #666; margin-top: 30px; }
        ul { line-height: 2; }
        code { background: #f4f4f4; padding: 2px 6px; border-radius: 3px; }
      </style>
    </head>
    <body>
      <h1>API Server</h1>
      <p>服务运行中，端口: ${PORT}</p>
      
      <h2>用户管理</h2>
      <ul>
        <li><code>GET /api/users</code> - 获取用户列表</li>
        <li><code>GET /api/users/:id</code> - 获取单个用户</li>
        <li><code>POST /api/users</code> - 创建用户</li>
        <li><code>PUT /api/users/:id</code> - 更新用户</li>
        <li><code>DELETE /api/users/:id</code> - 删除用户</li>
      </ul>
      
      <h2>订单管理</h2>
      <ul>
        <li><code>GET /api/orders</code> - 获取订单列表</li>
        <li><code>GET /api/orders/:id</code> - 获取单个订单</li>
        <li><code>POST /api/orders</code> - 创建订单</li>
        <li><code>PATCH /api/orders/:id</code> - 更新订单状态</li>
      </ul>
      
      <h2>商品管理</h2>
      <ul>
        <li><code>GET /api/products</code> - 获取商品列表</li>
        <li><code>GET /api/products/:id</code> - 获取单个商品</li>
      </ul>
      
      <h2>测试接口</h2>
      <ul>
        <li><code>GET /api/test/delay?ms=2000</code> - 延迟响应</li>
        <li><code>GET /api/test/error/:code</code> - 模拟错误</li>
        <li><code>GET /api/test/unstable?failTimes=2</code> - 模拟间歇性失败</li>
        <li><code>POST /api/test/unstable/reset</code> - 重置失败计数</li>
        <li><code>GET /api/test/headers</code> - 回显请求头</li>
        <li><code>POST /api/test/echo</code> - 回显请求数据</li>
        <li><code>GET /api/test/longpoll?timeout=10000</code> - 长轮询</li>
      </ul>
      
      <h2>Token认证接口</h2>
      <ul>
        <li><code>POST /api/auth/login</code> - 登录，返回 access_token 和 refresh_token</li>
        <li><code>POST /api/auth/refresh</code> - 刷新 token</li>
        <li><code>POST /api/auth/logout</code> - 登出，撤销 refresh token</li>
        <li><code>POST /api/auth/verify</code> - 验证 token 状态</li>
        <li><code>GET /api/auth/profile</code> - 获取个人信息(需认证)</li>
        <li><code>GET /api/protected/data</code> - 受保护资源(需认证)</li>
        <li><code>POST /api/auth/set-quick-expiry</code> - 设置快速过期(测试用)</li>
        <li><code>POST /api/auth/reset-expiry</code> - 重置过期时间</li>
      </ul>
    </body>
    </html>
  `);
});

// ==================== 错误处理 ====================

app.use("*", (req, res) => {
  error(res, "接口不存在", 404, 404);
});

app.use((err, req, res, next) => {
  console.error(err.stack);
  error(res, "服务器内部错误", 500, 500);
});

// ==================== 启动服务 ====================

app.listen(PORT, () => {
  console.log(`\n========================================`);
  console.log(`  API Server 启动成功`);
  console.log(`  地址: http://localhost:${PORT}`);
  console.log(`========================================\n`);
});

module.exports = app;
