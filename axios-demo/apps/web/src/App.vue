<template>
  <div class="section">
    <h2>1. 基础请求 (GET/POST/PUT/DELETE)</h2>
    <p class="desc">演示不同HTTP方法的基本使用，支持async/await和Promise链式调用</p>
    <div class="btn-group">
      <button class="btn-primary" @click="testGetUsers">GET 用户列表</button>
      <button class="btn-primary" @click="testGetUser(1)">GET 单个用户</button>
      <button class="btn-success" @click="testCreateUser">POST 创建用户</button>
      <button class="btn-warning" @click="testUpdateUser">PUT 更新用户</button>
      <button class="btn-danger" @click="testDeleteUser">DELETE 删除用户</button>
    </div>
  </div>

  <div class="section">
    <h2>2. 请求取消功能</h2>
    <p class="desc">演示发起延迟请求后主动取消，避免不必要的等待</p>
    <div class="input-group">
      <button class="btn-primary" @click="testDelayRequest">发起延迟请求</button>
      <button class="btn-danger" @click="cancelDelayRequest">取消延迟请求</button>
      <button class="btn-primary" @click="testLongPoll">长轮询请求</button>
      <button class="btn-danger" @click="cancelLongPoll">取消长轮询</button>
    </div>
  </div>

  <div class="section">
    <h2>3. 请求重试机制</h2>
    <p class="desc">演示请求失败后自动重试，服务端会在前N次请求返回500错误</p>
    <div class="btn-group">
      <button class="btn-primary" @click="testRetry">测试重试机制</button>
      <button class="btn-secondary" @click="resetUnstable">重置服务端计数</button>
    </div>
  </div>

  <div class="section">
    <h2>4. 错误处理</h2>
    <p class="desc">演示不同HTTP错误码的处理</p>
    <div class="btn-group">
      <button class="btn-danger" @click="testError(400)">400 参数错误</button>
      <button class="btn-danger" @click="testError(401)">401 未授权</button>
      <button class="btn-danger" @click="testError(403)">403 禁止访问</button>
      <button class="btn-danger" @click="testError(404)">404 不存在</button>
      <button class="btn-danger" @click="testError(500)">500 服务器错误</button>
      <button class="btn-danger" @click="testError(503)">503 服务不可用</button>
    </div>
  </div>

  <div class="section">
    <h2>5. Token 自动刷新机制</h2>
    <p class="desc">演示 Token 过期后自动使用 refresh_token 刷新，无感知重试原请求</p>
    <div class="btn-group">
      <button class="btn-success" @click="testLogin">登录</button>
      <button class="btn-danger" @click="testLogout">登出</button>
    </div>
    <div class="input-group">
      <input type="number" id="expirySeconds" placeholder="过期时间(秒)" value="10" min="5" max="300" />
      <button class="btn-warning" @click="setQuickExpiry">设置快速过期</button>
      <button class="btn-secondary" @click="resetExpiry">重置过期时间</button>
    </div>
    <div class="btn-group">
      <button class="btn-primary" @click="testManualRefresh">手动刷新Token</button>
      <button class="btn-success" @click="testAutoRefresh">测试自动刷新(并发请求)</button>
      <button class="btn-info" @click="simulateExpiredToken">模拟Token过期</button>
    </div>
    <p class="desc" style="margin-top: 10px; color: #888">
      提示：1. 先登录获取Token 2. 设置快速过期(10秒) 3. 重新登录 4. 等待Token过期 5. 访问受保护资源观察自动刷新
    </p>
  </div>
</template>

<script lang="ts" setup>
import Api from "./api";
import { sync } from "./utils/common";
import HttpClient from "./utils/http-client";
import TokenManager from "./utils/token-manager";
defineOptions({ name: "App" });

const userId = 1;
const DELAY_REQUEST_KEY = Symbol("delay-request");
const LONG_POLL_KEY = Symbol("long-poll");
const tokenManagerInstance = TokenManager.getInstance();

// ==================== 1. 基础请求示例 ====================
async function testGetUsers() {
  const [err, res] = await sync(Api.getUsers());
  console.log(err, res);
}
async function testGetUser(id: number) {
  const [err, res] = await sync(Api.getUser(id));
  console.log(err, res);
}
async function testCreateUser() {
  const newUser = { name: "赵六", age: 28 };
  const [err, res] = await sync(Api.createUser(newUser));
  console.log(err, res);
}
async function testUpdateUser() {
  const params = { name: "张三-更新", age: 18 };
  const [err, res] = await sync(Api.updateUser(userId, params));
  console.log(err, res);
}
async function testDeleteUser() {
  const [err, res] = await sync(Api.deleteUser(userId));
  console.log(err, res);
}

// ==================== 2. 请求取消 ====================
async function testDelayRequest() {
  const [err, res] = await sync(
    Api.delayRequest({
      params: { ms: 3000 },
      requestKey: DELAY_REQUEST_KEY,
    })
  );
  console.log(err, res);
}
async function cancelDelayRequest() {
  HttpClient.cancelRequest(DELAY_REQUEST_KEY, "手动取消1");
}
async function testLongPoll() {
  const [err, res] = await sync(
    Api.longPoll({
      params: { ms: 3000 },
      requestKey: LONG_POLL_KEY,
    })
  );
  console.log(err, res);
}
async function cancelLongPoll() {
  HttpClient.cancelRequest(LONG_POLL_KEY, "手动取消2");
}

// ==================== 3. 重试机制 ====================
async function testRetry() {
  const [err, res] = await sync(
    Api.retryRequest({
      params: { failTimes: 2 },
      retry: { count: 2, delay: 1000 },
    })
  );
  console.log(err, res);
}
async function resetUnstable() {
  const [err, res] = await sync(Api.resetUnstable());
  console.log(err, res);
}

// ==================== 4. 错误处理 ====================
async function testError(code: number) {
  Api.testError(code)
    .then((res) => {
      console.log(res);
    })
    .catch((err) => {
      console.log(err);
    });
}

// ==================== 5. Token 刷新机制演示 ====================
async function testLogin() {
  const data = { username: "admin", password: "123456" };
  const [err, res] = await sync(Api.login(data));
  if (res && !err) {
    const { accessToken, refreshToken, expiresIn, user } = res.data;
    tokenManagerInstance.setTokens(accessToken, refreshToken, expiresIn);
  } else {
    console.log(err);
  }
}
async function testLogout() {
  const refreshToken = tokenManagerInstance.getRefreshToken();
  if (refreshToken) {
    Api.logout({ refreshToken });
  }
  tokenManagerInstance.clearTokens();
}
function setQuickExpiry() {
  const seconds = parseInt(document.getElementById("expirySeconds").value) || 10;
  Api.setQuickExpiry(seconds);
}
function resetExpiry() {
  Api.resetExpiry();
}
async function testManualRefresh() {
  const [err, accessToken] = await tokenManagerInstance.refreshTokens();
  if (err) {
    console.log("刷新token失败", err);
    return;
  }
  console.log("刷新token成功", accessToken);
}
async function testAutoRefresh() {
  try {
    // 并发发送多个请求
    const promiseList = [Api.getProtectedData(), Api.getProfile(), Api.getUsers()];
    const results = await Promise.all(promiseList);
    console.log(`所有请求成功完成: 获取了 ${results.length} 个响应`, "success");
  } catch (e) {
    console.log(`请求失败: ${e.response?.data?.message || e.message}`, "error");
  }
}
async function simulateExpiredToken() {
  // 保存当前 token
  const currentToken = tokenManagerInstance.getAccessToken();
  if (!currentToken) {
    console.log("请先登录");
    return;
  }

  // 设置一个无效的过期 token
  tokenManagerInstance.setTokens("111222", "333444", 1);

  // 尝试访问受保护的资源
  const [err, res] = await sync(Api.getProtectedData());
  if (res && !err) {
    console.log("访问受保护的资源成功", res.data);
  } else {
    console.log("访问受保护的资源失败", err);
  }
}
</script>
