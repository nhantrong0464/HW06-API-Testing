#!/usr/bin/env node
/**
 * Thu response THẬT từ SUT để làm đầu vào cho P-14 (Schema validation).
 *
 * - Gọi 3 API đã chọn với các ca thành công + lỗi tiêu biểu.
 * - Che (redact) giá trị nhạy cảm nhưng GIỮ tên field, để P-14 vẫn phát hiện được
 *   field thừa / lộ dữ liệu (vd: response có key "password" → vẫn thấy key đó).
 * - Ghi mỗi ca thành 1 file JSON trong ai-audit/inputs/responses/.
 *
 * Yêu cầu: Node 18+ (có fetch), SUT đang chạy.
 *
 * Biến môi trường:
 *   BASE_URL        mặc định http://localhost:3000
 *   STUDENT_ID      bắt buộc (header X-Student-Id)
 *   USER_EMAIL, USER_PASSWORD     tài khoản user thử
 *   ADMIN_EMAIL, ADMIN_PASSWORD   tài khoản admin
 *   COUPON_CODE, TOTAL_AMOUNT     (API2) mã hợp lệ + tổng đủ ngưỡng; bỏ trống → bỏ qua ca thành công API2
 *   ORDER_ID, TARGET_STATUS       (API3) đơn thử + trạng thái đích hợp lệ; bỏ trống → bỏ qua ca thành công API3
 *   ONLY            tùy chọn: API1 | API2 | API3
 *
 * Ví dụ (Git Bash):
 *   STUDENT_ID=2312xxxx USER_EMAIL=... USER_PASSWORD=... ADMIN_EMAIL=... ADMIN_PASSWORD=... \
 *     node ai-audit/inputs/capture_p14.mjs
 *
 * LƯU Ý: ca API3 thành công đổi trạng thái đơn thật; ca API2 có thể tính lượt dùng mã.
 * Chỉ chạy trên dữ liệu thử do bạn tạo.
 */
import { mkdir, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const env = process.env;
const BASE_URL = (env.BASE_URL || 'http://localhost:3000').replace(/\/$/, '');
const OUT_DIR = join(dirname(fileURLToPath(import.meta.url)), 'responses');
const SENSITIVE = /pass|token|hash|otp|secret|salt|jwt/i;

if (!env.STUDENT_ID) {
  console.error('Thiếu STUDENT_ID.');
  process.exit(1);
}

/** Che giá trị nhạy cảm, giữ key và kiểu để còn đối chiếu schema. */
function redact(value, key = '') {
  if (Array.isArray(value)) return value.map((v) => redact(v, key));
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, redact(v, k)]));
  }
  if (typeof value === 'string') {
    if (SENSITIVE.test(key)) return `[REDACTED string len=${value.length}]`;
    if (/^[\w.+-]+@[\w-]+\.[\w.]+$/.test(value)) return value.replace(/^(.).*(@.*)$/, '$1***$2');
    if (/^eyJ[\w-]+\.[\w-]+\.[\w-]*$/.test(value)) return `[REDACTED jwt len=${value.length}]`;
  }
  return value;
}

async function call({ method, path, token, body, rawBody, contentType = 'application/json' }) {
  const headers = { 'X-Student-Id': env.STUDENT_ID };
  if (contentType) headers['Content-Type'] = contentType;
  if (token) headers.Authorization = `Bearer ${token}`;
  const started = Date.now();
  const res = await fetch(BASE_URL + path, {
    method,
    headers,
    body: rawBody ?? (body === undefined ? undefined : JSON.stringify(body)),
  });
  const elapsedMs = Date.now() - started;
  const text = await res.text();
  let parsed;
  try { parsed = JSON.parse(text); } catch { parsed = undefined; }
  return {
    status: res.status,
    elapsedMs,
    contentType: res.headers.get('content-type'),
    json: parsed,
    bodyText: parsed === undefined ? text.slice(0, 2000) : undefined,
    request: {
      method,
      url: BASE_URL + path,
      headers: { ...headers, ...(token ? { Authorization: 'Bearer [REDACTED]' } : {}) },
      body: rawBody ?? redact(body),
    },
  };
}

async function save(api, caseId, note, result) {
  const file = join(OUT_DIR, `${api}_${caseId}.json`);
  const record = {
    api, caseId, note,
    capturedAt: new Date().toISOString(),
    request: result.request,
    response: {
      status: result.status,
      contentType: result.contentType,
      elapsedMs: result.elapsedMs,
      body: result.json !== undefined ? redact(result.json) : result.bodyText,
    },
  };
  await writeFile(file, JSON.stringify(record, null, 2) + '\n', 'utf8');
  console.log(`${api} ${caseId.padEnd(22)} ${result.status}  → ${file}`);
}

async function login(email, password) {
  const r = await call({ method: 'POST', path: '/api/login', body: { email, password } });
  return { r, token: r.json?.token };
}

async function api1() {
  if (!env.USER_EMAIL || !env.USER_PASSWORD) return console.warn('API1: thiếu USER_EMAIL/USER_PASSWORD, bỏ qua.');
  // Ca sai đặt TRƯỚC ca đúng: chỉ 1 lần sai, ca đúng cuối sẽ reset bộ đếm khóa (FR-02).
  const wrong = await call({ method: 'POST', path: '/api/login', body: { email: env.USER_EMAIL, password: `${env.USER_PASSWORD}#wrong` } });
  await save('API1', 'err_wrong_password', '1 lần sai mật khẩu (chưa tới ngưỡng khóa)', wrong);
  const missing = await call({ method: 'POST', path: '/api/login', body: { password: env.USER_PASSWORD } });
  await save('API1', 'err_missing_email', 'Body thiếu email', missing);
  const malformed = await call({ method: 'POST', path: '/api/login', rawBody: '{"email":' });
  await save('API1', 'err_malformed_json', 'Body JSON hỏng', malformed);
  const { r } = await login(env.USER_EMAIL, env.USER_PASSWORD);
  await save('API1', 'ok_login', 'Đăng nhập đúng (đặt cuối để reset bộ đếm)', r);
}

async function api2() {
  if (!env.USER_EMAIL || !env.USER_PASSWORD) return console.warn('API2: thiếu tài khoản user, bỏ qua.');
  const { token } = await login(env.USER_EMAIL, env.USER_PASSWORD);
  if (!token) return console.warn('API2: không lấy được token user, bỏ qua.');
  const total = Number(env.TOTAL_AMOUNT || 1000000);
  if (env.COUPON_CODE) {
    const ok = await call({ method: 'POST', path: '/api/apply-coupon', token, body: { code: env.COUPON_CODE, total_amount: total } });
    await save('API2', 'ok_apply', `Mã ${env.COUPON_CODE}, tổng ${total}`, ok);
  } else {
    console.warn('API2: chưa đặt COUPON_CODE, bỏ qua ca thành công.');
  }
  const notFound = await call({ method: 'POST', path: '/api/apply-coupon', token, body: { code: `NOPE${Date.now()}`, total_amount: total } });
  await save('API2', 'err_code_not_found', 'Mã không tồn tại', notFound);
  const noAuth = await call({ method: 'POST', path: '/api/apply-coupon', body: { code: env.COUPON_CODE || 'X', total_amount: total } });
  await save('API2', 'err_no_token', 'Không gửi Authorization', noAuth);
}

async function api3() {
  if (!env.ADMIN_EMAIL || !env.ADMIN_PASSWORD) return console.warn('API3: thiếu tài khoản admin, bỏ qua.');
  const { token: admin } = await login(env.ADMIN_EMAIL, env.ADMIN_PASSWORD);
  if (!admin) return console.warn('API3: không lấy được token admin, bỏ qua.');
  const orderId = env.ORDER_ID;
  if (orderId && env.TARGET_STATUS) {
    const ok = await call({ method: 'PUT', path: `/api/admin/orders/${orderId}/status`, token: admin, body: { status: env.TARGET_STATUS } });
    await save('API3', 'ok_update', `Đơn ${orderId} → ${env.TARGET_STATUS}`, ok);
  } else {
    console.warn('API3: chưa đặt ORDER_ID/TARGET_STATUS, bỏ qua ca thành công.');
  }
  const badEnum = await call({ method: 'PUT', path: `/api/admin/orders/${orderId || 1}/status`, token: admin, body: { status: 'not_a_status' } });
  await save('API3', 'err_bad_status', 'status ngoài enum', badEnum);
  const notFound = await call({ method: 'PUT', path: '/api/admin/orders/999999999/status', token: admin, body: { status: 'confirmed' } });
  await save('API3', 'err_order_not_found', 'id không tồn tại', notFound);
  const noAuth = await call({ method: 'PUT', path: `/api/admin/orders/${orderId || 1}/status`, body: { status: 'confirmed' } });
  await save('API3', 'err_no_token', 'Không gửi Authorization', noAuth);
  if (env.USER_EMAIL && env.USER_PASSWORD) {
    const { token: user } = await login(env.USER_EMAIL, env.USER_PASSWORD);
    const forbidden = await call({ method: 'PUT', path: `/api/admin/orders/${orderId || 1}/status`, token: user, body: { status: 'confirmed' } });
    await save('API3', 'err_user_role', 'Token user gọi API admin', forbidden);
  }
}

await mkdir(OUT_DIR, { recursive: true });
const jobs = { API1: api1, API2: api2, API3: api3 };
for (const [name, fn] of Object.entries(jobs)) {
  if (env.ONLY && env.ONLY !== name) continue;
  try { await fn(); } catch (e) { console.error(`${name}: lỗi kết nối/thực thi – ${e.message}`); }
}
