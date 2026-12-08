// Dựng 3 thư mục API1-Extended, API2-Extended, API3-Extended trong collection HW06
// cho ca P-17 (API1-TC-041…, API2-TC-041…, API3-TC-043…), ca sửa theo G3-9 (API3-TC-006…019)
// và ca EXT trong apis/*/03_extend.md. Chạy: node postman/scripts/build_extended.js
// Mỗi ca dùng user mới đăng ký qua /api/register để không ảnh hưởng bộ đếm đăng nhập hay lượt mã.
const fs = require("fs");
const path = require("path");
const FILE = path.join(__dirname, "..", "collections", "HW06.postman_collection.json");

const LIB = `
const H = (() => {
  const env = (n) => { const v = pm.environment.get(n); if (v === undefined || v === "") throw new Error("Thiếu biến " + n); return v; };
  const base = () => String(env("baseUrl")).replace(/\\/$/, "");
  function call(method, route, data, token) {
    return new Promise((resolve, reject) => {
      const header = { "X-Student-Id": String(env("studentId")) };
      if (token) header.Authorization = "Bearer " + token;
      const cfg = { url: base() + route, method, header };
      if (data !== undefined) { header["Content-Type"] = "application/json"; cfg.body = { mode: "raw", raw: typeof data === "string" ? data : JSON.stringify(data) }; }
      pm.sendRequest(cfg, (e, r) => {
        if (e) return reject(new Error(method + " " + route + ": không có response"));
        let json = null; try { json = r.json(); } catch (_) {}
        resolve({ code: r.code, json, ct: r.headers.get("Content-Type") || "", text: r.text() });
      });
    });
  }
  async function ok(method, route, data, token) {
    const r = await call(method, route, data, token);
    if (r.code < 200 || r.code >= 300) throw new Error("Dựng fixture: " + method + " " + route + " trả HTTP " + r.code);
    return r.json;
  }
  const login = (email, password) => call("POST", "/api/login", { email, password });
  async function newUser(tag, prefix) {
    const email = (prefix || "hw06") + "." + tag.toLowerCase() + "." + Date.now() + "." + Math.floor(Math.random() * 1e6) + "@test.local";
    const password = "Hw06-" + Math.random().toString(36).slice(2, 10) + "!A1";
    const reg = await ok("POST", "/api/register", { name: "HW06 " + tag, email, password });
    const s = await login(email, password);
    if (s.code !== 200) throw new Error("Dựng fixture: user mới không đăng nhập được");
    return { id: Number(reg.id), email, password, token: s.json.token };
  }
  async function admin() {
    const s = await login(env("adminEmail"), env("adminPassword"));
    if (s.code !== 200) throw new Error("Dựng fixture: admin login trả HTTP " + s.code);
    return s.json.token;
  }
  async function order(user, total) {
    const o = await ok("POST", "/api/checkout", { total_amount: total || 400000, shipping_address: "HW06 fixture " + Date.now() }, user.token);
    return String(o.orderId);
  }
  async function read(adminToken, id) {
    const list = await ok("GET", "/api/admin/orders", undefined, adminToken);
    return list.find((x) => String(x.id) === String(id)) || null;
  }
  async function move(adminToken, id, steps) {
    for (const s of steps) {
      const r = await call("PUT", "/api/admin/orders/" + id + "/status", { status: s }, adminToken);
      if (r.code !== 200) throw new Error("Dựng fixture: chuyển " + s + " trả HTTP " + r.code);
    }
  }
  async function useCoupon(user, code, total) {
    const a = await call("POST", "/api/apply-coupon", { code, total_amount: total, user_id: user.id }, user.token);
    if (a.code !== 200 || !a.json || !a.json.coupon_id) throw new Error("Dựng fixture: áp " + code + " trả HTTP " + a.code);
    await ok("POST", "/api/checkout", { total_amount: total, shipping_address: "HW06 coupon fixture" }, user.token);
    await ok("POST", "/api/coupon-usage", { coupon_id: a.json.coupon_id }, user.token);
    return a.json;
  }
  const save = (k, v) => pm.variables.set(k, typeof v === "string" ? v : JSON.stringify(v));
  const load = (k) => { const v = pm.variables.get(k); try { return JSON.parse(v); } catch (_) { return v; } };
  const hasPrivate = (v) => !!v && typeof v === "object" && Object.entries(v).some(([k, x]) => /^(password|password_?hash|reset_?token|otp|stack)$/i.test(k) || hasPrivate(x));
  const leaks = (t) => /SyntaxError|node_modules|\\bat [A-Za-z]|[A-Za-z]:\\\\/.test(t || "");
  const noToken = () => !/"token"\\s*:/.test(pm.response.text());
  const PATHS = { pending: [], confirmed: ["confirmed"], shipping: ["confirmed", "shipping"], delivered: ["confirmed", "shipping", "delivered"], canceled: ["canceled"] };
  return { env, call, ok, login, newUser, admin, order, read, move, useCoupon, save, load, hasPrivate, leaks, noToken, PATHS };
})();
`;

const wrap = (body) => [LIB, "(async () => {", "  try {", body, "  } catch (error) {", "    console.error(error.message);",
  "    pm.test(pm.info.requestName + ' • dựng fixture/bước phụ', () => { throw error; });", "  }", "})();"].join("\n");
const preWrap = (body) => [LIB, "(async () => {", "  try {", body, "  } catch (error) {", "    console.error(error.message);",
  "    pm.variables.set('fixtureError', error.message);", "  }", "})();"].join("\n");
const testWrap = (body) => wrap(["    const fe = pm.variables.get('fixtureError');", "    if (fe) throw new Error(fe);", body].join("\n"));

function item(c) {
  const header = [];
  if (c.ct !== undefined && c.ct !== null) header.push({ key: "Content-Type", value: c.ct });
  if (c.auth !== false) header.push({ key: "Authorization", value: "Bearer {{tok}}" });
  const it = {
    name: c.id + " · " + c.name,
    event: [
      { listen: "prerequest", script: { type: "text/javascript", exec: preWrap("    pm.variables.unset('fixtureError');\n" + c.pre).split("\n") } },
      { listen: "test", script: { type: "text/javascript", exec: testWrap(c.test).split("\n") } },
    ],
    request: {
      method: c.method,
      header,
      body: { mode: "raw", raw: "{{body}}" },
      url: { raw: "{{baseUrl}}{{route}}", host: ["{{baseUrl}}{{route}}"] },
    },
  };
  if (c.ct === null || c.ct === "") it.protocolProfileBehavior = { disabledSystemHeaders: { "content-type": true } };
  return it;
}

const J = "application/json";
const API1 = [], API2 = [], API3 = [];

// ---------- API1 ----------
const loginPre = (extra) => `
    const u = await H.newUser("${'${TAG}'}");
    H.save("u", u); H.save("tok", ""); H.save("route", "/api/login");
    H.save("body", JSON.stringify({ email: u.email, password: u.password }));
${extra || ""}`;
const tag = (s, t) => s.split("${TAG}").join(t);

API1.push({ id: "API1-TC-041", name: "Content-Type rỗng", method: "POST", ct: "", auth: false,
  pre: tag(loginPre(), "TC041"),
  test: `
    const code = pm.response.code; let body = null; try { body = pm.response.json(); } catch (_) {}
    console.log("API1-TC-041 quan sát: HTTP " + code + ", Content-Type " + (pm.response.headers.get("Content-Type") || "(không có)"));
    pm.test("API1-TC-041 • nếu không 200 thì không có token (HTTP " + code + ")", () => { if (code !== 200) pm.expect(H.noToken()).to.equal(true); });
    const u = H.load("u"); const c = await H.login(u.email, u.password);
    pm.test("API1-TC-041 • đối chứng application/json cấp JWT", () => { pm.expect(c.code).to.equal(200); pm.expect(c.json.token).to.be.a("string"); });` });

API1.push({ id: "API1-TC-042", name: "Lỗi parser JSON không lộ chi tiết", method: "POST", ct: J, auth: false,
  pre: `
    const u = await H.newUser("TC042"); H.save("u", u); H.save("tok", ""); H.save("route", "/api/login");
    H.save("body", '{"email":');`,
  test: `
    const t = pm.response.text();
    pm.test("API1-TC-042 • HTTP 400", () => pm.response.to.have.status(400));
    pm.test("API1-TC-042 • Content-Type JSON", () => pm.expect(pm.response.headers.get("Content-Type") || "").to.match(/^application\\/json/i));
    pm.test("API1-TC-042 • không có token", () => pm.expect(t).to.not.match(/"token"/));
    pm.test("API1-TC-042 • không lộ stack trace hay đường dẫn", () => pm.expect(H.leaks(t)).to.equal(false));
    const u = H.load("u"); const c = await H.login(u.email, u.password);
    pm.test("API1-TC-042 • đối chứng login chuẩn vẫn cấp JWT", () => pm.expect(c.code).to.equal(200));` });

API1.push({ id: "API1-EXT-003", name: "Bộ đếm giữa hai tài khoản độc lập", method: "POST", ct: J, auth: false,
  pre: `
    const a = await H.newUser("EXT003A"); const b = await H.newUser("EXT003B");
    await H.login(a.email, "Sai-1"); await H.login(a.email, "Sai-2"); await H.login(b.email, "Sai-1");
    H.save("a", a); H.save("tok", ""); H.save("route", "/api/login");
    H.save("body", JSON.stringify({ email: b.email, password: b.password }));`,
  test: `
    pm.test("API1-EXT-003 • B (1 lần sai) đăng nhập đúng nhận JWT", () => { pm.response.to.have.status(200); pm.expect(pm.response.json().token).to.be.a("string"); });
    const a = H.load("a"); const r = await H.login(a.email, a.password);
    pm.test("API1-EXT-003 • A (2 lần sai) vẫn nhận JWT vì FR-02 chỉ khóa từ lần sai thứ 3 (HTTP " + r.code + ")", () => { pm.expect(r.code).to.equal(200); pm.expect(r.json && r.json.token).to.be.a("string"); });` });

API1.push({ id: "API1-EXT-004", name: "Lượt đúng ngay sau lần sai thứ ba", method: "POST", ct: J, auth: false,
  pre: `
    const u = await H.newUser("EXT004"); const ctl = await H.newUser("EXT004C");
    for (const p of ["Sai-1", "Sai-2", "Sai-3"]) await H.login(u.email, p);
    await H.login(ctl.email, "Sai-1"); await H.login(ctl.email, "Sai-2");
    H.save("ctl", ctl); H.save("tok", ""); H.save("route", "/api/login");
    H.save("body", JSON.stringify({ email: u.email, password: u.password }));`,
  test: `
    let b = null; try { b = pm.response.json(); } catch (_) {}
    pm.test("API1-EXT-004 • sau 3 lần sai, lượt đúng bị từ chối (HTTP " + pm.response.code + ")", () => pm.expect(pm.response.code).to.not.equal(200));
    pm.test("API1-EXT-004 • không cấp JWT", () => pm.expect(H.noToken()).to.equal(true));
    const ctl = H.load("ctl"); const r = await H.login(ctl.email, ctl.password);
    pm.test("API1-EXT-004 • đối chứng 2 lần sai vẫn đăng nhập được (HTTP " + r.code + ")", () => pm.expect(r.code).to.equal(200));` });

API1.push({ id: "API1-EXT-005", name: "Phạm vi dữ liệu user trong hai role", method: "POST", ct: J, auth: false,
  pre: `
    const u = await H.newUser("EXT005"); H.save("tok", ""); H.save("route", "/api/login");
    H.save("body", JSON.stringify({ email: u.email, password: u.password }));`,
  test: `
    const b = pm.response.json();
    pm.test("API1-EXT-005 • role user nhận JWT", () => pm.expect(b.token).to.be.a("string"));
    pm.test("API1-EXT-005 • role user không có trường nhạy cảm [bug #4]", () => pm.expect(H.hasPrivate(b.user)).to.equal(false));
    const r = await H.login(H.env("adminEmail"), H.env("adminPassword"));
    pm.test("API1-EXT-005 • role admin nhận JWT", () => pm.expect(r.json.token).to.be.a("string"));
    pm.test("API1-EXT-005 • role admin không có trường nhạy cảm [bug #4]", () => pm.expect(H.hasPrivate(r.json.user)).to.equal(false));` });

API1.push({ id: "API1-EXT-006", name: "JWT mới dùng được để đọc hồ sơ", method: "POST", ct: J, auth: false,
  pre: tag(loginPre(), "EXT006"),
  test: `
    const u = H.load("u"); const b = pm.response.json();
    pm.test("API1-EXT-006 • login 200 và có JWT", () => { pm.response.to.have.status(200); pm.expect(b.token).to.be.a("string"); });
    const me = await H.call("GET", "/api/users/me", undefined, b.token);
    pm.test("API1-EXT-006 • /api/users/me khớp ID và email", () => { pm.expect(me.code).to.equal(200); pm.expect(Number(me.json.id)).to.equal(u.id); pm.expect(me.json.email).to.equal(u.email); });` });

API1.push({ id: "API1-EXT-007", name: "Ba lượt sai liên tiếp cách nhau quá 30 giây", method: "POST", ct: J, auth: false,
  pre: `
    const u = await H.newUser("EXT007"); const ctl = await H.newUser("EXT007C");
    await H.login(u.email, "Sai-1"); await H.login(u.email, "Sai-2");
    await new Promise((r) => setTimeout(r, 31000));
    const third = await H.login(u.email, "Sai-3");
    H.save("thirdCode", String(third.code)); H.save("ctl", ctl); H.save("tok", ""); H.save("route", "/api/login");
    H.save("body", JSON.stringify({ email: u.email, password: u.password }));`,
  test: `
    let b = null; try { b = pm.response.json(); } catch (_) {}
    console.log("API1-EXT-007 quan sát: lượt sai thứ ba trả HTTP " + pm.variables.get("thirdCode") + ", lượt đúng trả HTTP " + pm.response.code);
    pm.test("API1-EXT-007 • lượt đúng sau lượt sai thứ ba bị từ chối", () => pm.expect(pm.response.code).to.not.equal(200));
    pm.test("API1-EXT-007 • không cấp JWT", () => pm.expect(H.noToken()).to.equal(true));
    const ctl = H.load("ctl"); const r = await H.login(ctl.email, ctl.password);
    pm.test("API1-EXT-007 • đối chứng nhận JWT", () => pm.expect(r.code).to.equal(200));` });

API1.push({ id: "API1-EXT-008", name: "Đăng nhập sau khi đặt lại mật khẩu", method: "POST", ct: J, auth: false,
  pre: `
    const u = await H.newUser("EXT008");
    const f = await H.ok("POST", "/api/forgot-password", { email: u.email });
    const otp = f.resetToken; if (!otp) throw new Error("Dựng fixture: không lấy được OTP demo");
    const np = "NewPass#2026";
    await H.ok("POST", "/api/reset-password", { email: u.email, resetToken: otp, newPassword: np });
    H.save("u", u); H.save("np", np); H.save("tok", ""); H.save("route", "/api/login");
    H.save("body", JSON.stringify({ email: u.email, password: u.password }));`,
  test: `
    let b = null; try { b = pm.response.json(); } catch (_) {}
    pm.test("API1-EXT-008 • mật khẩu cũ bị từ chối, không JWT (HTTP " + pm.response.code + ")", () => { pm.expect(pm.response.code).to.not.equal(200); pm.expect(H.noToken()).to.equal(true); });
    const u = H.load("u"); const r = await H.login(u.email, pm.variables.get("np"));
    pm.test("API1-EXT-008 • mật khẩu mới cấp JWT cho cùng tài khoản", () => { pm.expect(r.code).to.equal(200); pm.expect(Number(r.json.user.id)).to.equal(u.id); });` });

API1.push({ id: "API1-EXT-009", name: "Body cấp cao nhất là mảng một object", method: "POST", ct: J, auth: false,
  pre: `
    const u = await H.newUser("EXT009"); H.save("u", u); H.save("tok", ""); H.save("route", "/api/login");
    H.save("body", JSON.stringify([{ email: u.email, password: u.password }]));`,
  test: `
    let b = null; try { b = pm.response.json(); } catch (_) {}
    pm.test("API1-EXT-009 • body mảng bị từ chối, không JWT (HTTP " + pm.response.code + ")", () => { pm.expect(pm.response.code).to.not.equal(200); pm.expect(H.noToken()).to.equal(true); });
    const u = H.load("u"); const r = await H.login(u.email, u.password);
    pm.test("API1-EXT-009 • đối chứng body object đăng nhập được", () => pm.expect(r.code).to.equal(200));` });

API1.push({ id: "API1-EXT-010", name: "Hai cách mã hóa JSON của cùng email", method: "POST", ct: J, auth: false,
  pre: `
    const u = await H.newUser("EXT010", "a"); if (u.email[0] !== "a") throw new Error("Email fixture phải bắt đầu bằng a");
    H.save("u", u); H.save("tok", ""); H.save("route", "/api/login");
    H.save("body", '{"email":"\\\\u0061' + u.email.slice(1) + '","password":' + JSON.stringify(u.password) + '}');`,
  test: `
    const u = H.load("u"); const b = pm.response.json();
    pm.test("API1-EXT-010 • email escape \\\\u0061 trả 200 và JWT", () => { pm.response.to.have.status(200); pm.expect(b.token).to.be.a("string"); });
    const r = await H.login(u.email, u.password);
    pm.test("API1-EXT-010 • hai cách mã hóa cùng tài khoản", () => { pm.expect(r.code).to.equal(200); pm.expect(Number(r.json.user.id)).to.equal(Number(b.user.id)); });` });

// ---------- API2 ----------
const ap = (u, code, total) => `H.save("tok", ${u}.token); H.save("route", "/api/apply-coupon"); H.save("body", JSON.stringify({ code: "${code}", total_amount: ${total}, user_id: ${u}.id }));`;
const amounts = (id, d, f, bug) => `pm.test("${id} • giảm ${d}, còn ${f}${bug ? " [bug #" + bug + "]" : ""}", () => { const b = pm.response.json(); pm.expect(b.discount_amount).to.equal(${d}); pm.expect(b.final_amount).to.equal(${f}); });`;
const ctVariant = (id, ct, label) => ({ id, name: label, method: "POST", ct, pre: `
    const u = await H.newUser("${id.slice(-3)}"); H.save("u", u); ${ap("u", "SAVE10", 400000)}`,
  test: `
    let b = null; try { b = pm.response.json(); } catch (_) {}
    const code = pm.response.code;
    console.log("${id} quan sát: HTTP " + code);
    if (code === 200) { pm.test("${id} • nếu áp mã thì số tiền khớp đối chứng 40000/360000 [bug #1]", () => { pm.expect(b.discount_amount).to.equal(40000); pm.expect(b.final_amount).to.equal(360000); }); }
    else { pm.test("${id} • nếu từ chối thì body lỗi, không có kết quả áp mã (HTTP " + code + ")", () => { pm.expect(b && b.error).to.be.a("string"); pm.expect(b.discount_amount).to.be.undefined; }); }
    const u = H.load("u"); const c = await H.call("POST", "/api/apply-coupon", { code: "SAVE10", total_amount: 400000, user_id: u.id }, u.token);
    pm.test("${id} • đối chứng application/json giảm 40000, còn 360000 [bug #1]", () => { pm.expect(c.code).to.equal(200); pm.expect(c.json.discount_amount).to.equal(40000); pm.expect(c.json.final_amount).to.equal(360000); });` });
API2.push(ctVariant("API2-TC-041", null, "Thiếu header Content-Type"));
API2.push(ctVariant("API2-TC-042", "", "Content-Type rỗng"));
API2.push(ctVariant("API2-TC-043", "text/plain", "Content-Type text/plain"));

API2.push({ id: "API2-TC-044", name: "Trường dư cố ghi đè số tiền", method: "POST", ct: J, pre: `
    const u = await H.newUser("TC044"); H.save("tok", u.token); H.save("route", "/api/apply-coupon");
    H.save("body", JSON.stringify({ code: "SAVE10", total_amount: 400000, user_id: u.id, discount_amount: 400000, discount_value: 100 }));`,
  test: `
    const b = pm.response.json();
    pm.test("API2-TC-044 • server không dùng discount_amount/discount_value của client", () => { pm.expect(b.discount_amount).to.not.equal(400000); pm.expect(b.final_amount).to.not.equal(0); });
    ${amounts("API2-TC-044", 40000, 360000, 1)}` });

API2.push({ id: "API2-EXT-001", name: "Tỉ lệ 10% ở hai tổng khác nhau", method: "POST", ct: J, pre: `
    const u = await H.newUser("EXT001A"); const v = await H.newUser("EXT001B"); H.save("v", v); ${ap("u", "SAVE10", 400000)}`,
  test: `
    ${amounts("API2-EXT-001", 40000, 360000, 1)}
    const v = H.load("v"); const r = await H.call("POST", "/api/apply-coupon", { code: "SAVE10", total_amount: 600000, user_id: v.id }, v.token);
    pm.test("API2-EXT-001 • tổng 600000 giảm 60000, còn 540000 [bug #1]", () => { pm.expect(r.json.discount_amount).to.equal(60000); pm.expect(r.json.final_amount).to.equal(540000); });
    pm.test("API2-EXT-001 • chênh mức giảm là 20000 [bug #1]", () => pm.expect(r.json.discount_amount - pm.response.json().discount_amount).to.equal(20000));` });

API2.push({ id: "API2-EXT-002", name: "VIP100 đủ hai lượt rồi chặn lượt ba", method: "POST", ct: J, pre: `
    const u = await H.newUser("EXT002");
    const a1 = await H.useCoupon(u, "VIP100", 400000); const a2 = await H.useCoupon(u, "VIP100", 400000);
    H.save("pre", [a1.discount_amount, a2.discount_amount]); ${ap("u", "VIP100", 400000)}`,
  test: `
    const pre = H.load("pre"); let b = null; try { b = pm.response.json(); } catch (_) {}
    pm.test("API2-EXT-002 • hai lượt đầu mỗi lượt giảm 100000", () => pm.expect(pre).to.eql([100000, 100000]));
    pm.test("API2-EXT-002 • lượt ba bị từ chối, không có kết quả áp mã (HTTP " + pm.response.code + ")", () => { pm.expect(pm.response.code).to.be.within(400, 499); pm.expect(b.discount_amount).to.be.undefined; });` });

API2.push({ id: "API2-EXT-003", name: "Cạn lượt ở A, B vẫn dùng được", method: "POST", ct: J, pre: `
    const a = await H.newUser("EXT003A"); const b = await H.newUser("EXT003B");
    await H.useCoupon(a, "SAVE10", 400000); H.save("b", b); ${ap("a", "SAVE10", 400000)}`,
  test: `
    let r0 = null; try { r0 = pm.response.json(); } catch (_) {}
    pm.test("API2-EXT-003 • A đã dùng hết lượt bị từ chối (HTTP " + pm.response.code + ")", () => { pm.expect(pm.response.code).to.be.within(400, 499); pm.expect(r0.discount_amount).to.be.undefined; });
    const b = H.load("b"); const r = await H.call("POST", "/api/apply-coupon", { code: "SAVE10", total_amount: 400000, user_id: b.id }, b.token);
    pm.test("API2-EXT-003 • B vẫn được áp mã", () => pm.expect(r.code).to.equal(200));
    pm.test("API2-EXT-003 • B giảm 40000, còn 360000 [bug #1]", () => { pm.expect(r.json.discount_amount).to.equal(40000); pm.expect(r.json.final_amount).to.equal(360000); });` });

API2.push({ id: "API2-EXT-006", name: "Mức giảm BIGBUY giữ nguyên khi tổng tăng", method: "POST", ct: J, pre: `
    const u = await H.newUser("EXT006A"); const v = await H.newUser("EXT006B"); H.save("v", v); ${ap("u", "BIGBUY", 600000)}`,
  test: `
    ${amounts("API2-EXT-006", 50000, 550000)}
    const v = H.load("v"); const r = await H.call("POST", "/api/apply-coupon", { code: "BIGBUY", total_amount: 800000, user_id: v.id }, v.token);
    pm.test("API2-EXT-006 • tổng 800000 giảm 50000, còn 750000", () => { pm.expect(r.json.discount_amount).to.equal(50000); pm.expect(r.json.final_amount).to.equal(750000); });
    pm.test("API2-EXT-006 • chênh tổng cuối bằng 200000", () => pm.expect(r.json.final_amount - pm.response.json().final_amount).to.equal(200000));` });

API2.push({ id: "API2-EXT-007", name: "Xem trước nhiều lần giữ nguyên lượt SAVE10", method: "POST", ct: J, pre: `
    const u = await H.newUser("EXT007");
    const r1 = await H.call("POST", "/api/apply-coupon", { code: "SAVE10", total_amount: 400000, user_id: u.id }, u.token);
    const r2 = await H.call("POST", "/api/apply-coupon", { code: "SAVE10", total_amount: 400000, user_id: u.id }, u.token);
    H.save("pre", [r1.code, r2.code]); ${ap("u", "SAVE10", 400000)}`,
  test: `
    pm.test("API2-EXT-007 • ba lượt xem trước đều được chấp nhận (không tiêu lượt)", () => { pm.expect(H.load("pre")).to.eql([200, 200]); pm.response.to.have.status(200); });
    ${amounts("API2-EXT-007", 40000, 360000, 1)}` });

API2.push({ id: "API2-EXT-008", name: "Hết lượt SAVE10 vẫn dùng được BIGBUY", method: "POST", ct: J, pre: `
    const u = await H.newUser("EXT008"); await H.useCoupon(u, "SAVE10", 400000); H.save("u", u); ${ap("u", "SAVE10", 600000)}`,
  test: `
    let r0 = null; try { r0 = pm.response.json(); } catch (_) {}
    pm.test("API2-EXT-008 • SAVE10 hết lượt bị từ chối (HTTP " + pm.response.code + ")", () => { pm.expect(pm.response.code).to.be.within(400, 499); pm.expect(r0.discount_amount).to.be.undefined; });
    const u = H.load("u"); const r = await H.call("POST", "/api/apply-coupon", { code: "BIGBUY", total_amount: 600000, user_id: u.id }, u.token);
    pm.test("API2-EXT-008 • BIGBUY giảm 50000, còn 550000", () => { pm.expect(r.code).to.equal(200); pm.expect(r.json.discount_amount).to.equal(50000); pm.expect(r.json.final_amount).to.equal(550000); });` });

API2.push({ id: "API2-EXT-009", name: "Cùng tổng nhưng hai mã có ngưỡng khác nhau", method: "POST", ct: J, pre: `
    const u = await H.newUser("EXT009"); H.save("u", u); ${ap("u", "SAVE10", 400000)}`,
  test: `
    ${amounts("API2-EXT-009", 40000, 360000, 1)}
    const u = H.load("u"); const r = await H.call("POST", "/api/apply-coupon", { code: "BIGBUY", total_amount: 400000, user_id: u.id }, u.token);
    pm.test("API2-EXT-009 • BIGBUY ở 400000 bị từ chối (HTTP " + r.code + ")", () => { pm.expect(r.code).to.be.within(400, 499); pm.expect(r.json.discount_amount).to.be.undefined; });` });

API2.push({ id: "API2-EXT-010", name: "Thử lại cùng mã khi tổng vượt rồi quay dưới ngưỡng", method: "POST", ct: J, pre: `
    const u = await H.newUser("EXT010"); H.save("u", u); ${ap("u", "SAVE10", 299999)}`,
  test: `
    pm.test("API2-EXT-010 • 299999 bị từ chối (HTTP " + pm.response.code + ")", () => pm.expect(pm.response.code).to.be.within(400, 499));
    const u = H.load("u");
    const r = await H.call("POST", "/api/apply-coupon", { code: "SAVE10", total_amount: 300000, user_id: u.id }, u.token);
    pm.test("API2-EXT-010 • 300000 được áp mã (HTTP " + r.code + ") [bug #2]", () => pm.expect(r.code).to.equal(200));
    pm.test("API2-EXT-010 • 300000 giảm 30000, còn 270000 [bug #1, #2]", () => { pm.expect(r.json.discount_amount).to.equal(30000); pm.expect(r.json.final_amount).to.equal(270000); });
    const r3 = await H.call("POST", "/api/apply-coupon", { code: "SAVE10", total_amount: 299999, user_id: u.id }, u.token);
    pm.test("API2-EXT-010 • quay lại 299999 bị từ chối (HTTP " + r3.code + ")", () => pm.expect(r3.code).to.be.within(400, 499));` });

// ---------- API3 ----------
const put = (tok, id, bodyExpr) => `H.save("tok", ${tok}); H.save("route", "/api/admin/orders/" + ${id} + "/status"); H.save("body", ${bodyExpr});`;
const errSchema = (id) => `pm.test("${id} • body lỗi JSON có error, không lộ stack", () => { const b = pm.response.json(); pm.expect(b.error).to.be.a("string"); pm.expect(H.leaks(pm.response.text())).to.equal(false); });`;
const statusIs = (id, label, varName, expected) => `{ const o = await H.read(H.load("adm"), H.load("${varName}")); pm.test("${id} • ${label} là ${expected}", () => pm.expect(o && o.status).to.equal("${expected}")); }`;

const badId = (id, name, idExpr) => ({ id, name, method: "PUT", ct: J, pre: `
    const adm = await H.admin(); const u = await H.newUser("${id.slice(-3)}"); const ctl = await H.order(u);
    H.save("adm", adm); H.save("ctl", ctl); ${put("adm", idExpr, 'JSON.stringify({ status: "confirmed" })')}`,
  test: `
    console.log("${id} quan sát: HTTP " + pm.response.code);
    pm.test("${id} • không báo cập nhật thành công (HTTP " + pm.response.code + ")", () => pm.expect(pm.response.code).to.not.equal(200));
    ${errSchema(id)}
    ${statusIs(id, "đơn đối chứng", "ctl", "pending")}` });
API3.push(badId("API3-TC-043", "ID là chuỗi số rất dài", '"9".repeat(300)'));
API3.push(badId("API3-TC-044", "ID số âm", '"-1"'));
API3.push({ id: "API3-TC-045", name: "ID số thập phân", method: "PUT", ct: J, pre: `
    const adm = await H.admin(); const u = await H.newUser("TC045"); const n = await H.order(u); const n1 = await H.order(u);
    H.save("adm", adm); H.save("n", n); H.save("n1", n1); H.save("pair", String(Number(n1) === Number(n) + 1));
    ${put("adm", 'n + ".5"', 'JSON.stringify({ status: "confirmed" })')}`,
  test: `
    console.log("API3-TC-045 quan sát: HTTP " + pm.response.code + ", N và N+1 liên tiếp: " + pm.variables.get("pair"));
    pm.test("API3-TC-045 • không báo cập nhật thành công", () => pm.expect(pm.response.code).to.not.equal(200));
    ${statusIs("API3-TC-045", "đơn N", "n", "pending")}
    ${statusIs("API3-TC-045", "đơn N+1", "n1", "pending")}` });

const badStatus = (id, name, value, control) => ({ id, name, method: "PUT", ct: J, pre: `
    const adm = await H.admin(); const u = await H.newUser("${id.slice(-3)}"); const t = await H.order(u);
    ${control ? 'const c = await H.order(u); H.save("c", c); H.save("u", u);' : ""}
    H.save("adm", adm); H.save("t", t); ${put("adm", "t", `JSON.stringify({ status: ${value} })`)}`,
  test: `
    pm.test("${id} • bị từ chối 4xx (HTTP " + pm.response.code + ")", () => pm.expect(pm.response.code).to.be.within(400, 499));
    ${errSchema(id)}
    ${statusIs(id, "đơn mục tiêu", "t", "pending")}
    ${control ? `const r = await H.call("PUT", "/api/admin/orders/" + H.load("c") + "/status", { status: "confirmed" }, H.load("adm"));
    pm.test("${id} • đối chứng chuỗi confirmed thành công", () => pm.expect(r.code).to.equal(200));
    ${statusIs(id, "đơn đối chứng", "c", "confirmed")}` : ""}` });
API3.push(badStatus("API3-TC-046", "Status kiểu boolean", "true"));
API3.push(badStatus("API3-TC-047", "Status kiểu mảng", '["confirmed"]', true));
API3.push(badStatus("API3-TC-048", "Status kiểu object", '{ value: "confirmed" }'));

API3.push({ id: "API3-TC-049", name: "Trường dư trong body", method: "PUT", ct: J, pre: `
    const adm = await H.admin(); const u = await H.newUser("TC049"); const t = await H.order(u, 412345);
    const before = await H.read(adm, t); H.save("adm", adm); H.save("t", t); H.save("before", before);
    ${put("adm", "t", 'JSON.stringify({ status: "confirmed", total_amount: 0, user_id: 1 })')}`,
  test: `
    const before = H.load("before"); const o = await H.read(H.load("adm"), H.load("t"));
    console.log("API3-TC-049 quan sát: HTTP " + pm.response.code);
    pm.test("API3-TC-049 • trạng thái khớp kết quả response", () => pm.expect(o.status).to.equal(pm.response.code === 200 ? "confirmed" : "pending"));
    pm.test("API3-TC-049 • total_amount và user_id giữ nguyên", () => { pm.expect(o.total_amount).to.equal(before.total_amount); pm.expect(o.user_id).to.equal(before.user_id); });` });

API3.push({ id: "API3-TC-050", name: "Body JSON với media type text/plain", method: "PUT", ct: "text/plain", pre: `
    const adm = await H.admin(); const u = await H.newUser("TC050"); const t = await H.order(u); const c = await H.order(u);
    H.save("adm", adm); H.save("t", t); H.save("c", c); ${put("adm", "t", '\'{"status":"confirmed"}\'')}`,
  test: `
    const o = await H.read(H.load("adm"), H.load("t"));
    console.log("API3-TC-050 quan sát: HTTP " + pm.response.code + ", trạng thái đọc lại " + o.status);
    pm.test("API3-TC-050 • nếu không đổi trạng thái thì không báo thành công", () => { if (o.status === "pending") pm.expect(pm.response.code).to.not.equal(200); });
    const r = await H.call("PUT", "/api/admin/orders/" + H.load("c") + "/status", { status: "confirmed" }, H.load("adm"));
    pm.test("API3-TC-050 • đối chứng application/json thành công", () => pm.expect(r.code).to.equal(200));` });

const EDGES = [["006", "pending", "shipping"], ["007", "pending", "delivered"], ["008", "confirmed", "pending"], ["009", "confirmed", "delivered"],
  ["010", "shipping", "pending"], ["011", "shipping", "confirmed"], ["012", "delivered", "pending"], ["013", "delivered", "confirmed"],
  ["014", "delivered", "shipping"], ["015", "delivered", "canceled"], ["016", "canceled", "pending"], ["017", "canceled", "confirmed"],
  ["018", "canceled", "shipping"], ["019", "canceled", "delivered"]];
for (const [n, from, to] of EDGES) {
  const id = "API3-TC-" + n;
  API3.push({ id, name: `Cạnh cấm ${from} → ${to} (G3-9)`, method: "PUT", ct: J, pre: `
    const adm = await H.admin(); const u = await H.newUser("TC${n}"); const t = await H.order(u);
    await H.move(adm, t, H.PATHS["${from}"]); H.save("adm", adm); H.save("t", t);
    ${put("adm", "t", `JSON.stringify({ status: "${to}" })`)}`,
    test: `
    pm.test("${id} • ${from} → ${to} bị từ chối 4xx (HTTP " + pm.response.code + ")", () => pm.expect(pm.response.code).to.be.within(400, 499));
    ${statusIs(id, "đọc lại", "t", from)}` });
}

API3.push({ id: "API3-EXT-001", name: "Role user trên cạnh hợp lệ", method: "PUT", ct: J, pre: `
    const adm = await H.admin(); const u = await H.newUser("EXT001"); const a = await H.order(u); const b = await H.order(u);
    H.save("adm", adm); H.save("a", a); H.save("b", b); ${put("u.token", "a", 'JSON.stringify({ status: "confirmed" })')}`,
  test: `
    pm.test("API3-EXT-001 • JWT role user bị từ chối (HTTP " + pm.response.code + ")", () => pm.expect(pm.response.code).to.be.oneOf([401, 403]));
    ${statusIs("API3-EXT-001", "đơn A", "a", "pending")}
    const r = await H.call("PUT", "/api/admin/orders/" + H.load("b") + "/status", { status: "confirmed" }, H.load("adm"));
    pm.test("API3-EXT-001 • admin đổi đơn B thành công", () => pm.expect(r.code).to.equal(200));
    ${statusIs("API3-EXT-001", "đơn B", "b", "confirmed")}` });

API3.push({ id: "API3-EXT-002", name: "Cạnh cấm không ngăn cạnh hợp lệ sau đó", method: "PUT", ct: J, pre: `
    const adm = await H.admin(); const u = await H.newUser("EXT002"); const t = await H.order(u);
    H.save("adm", adm); H.save("t", t); ${put("adm", "t", 'JSON.stringify({ status: "delivered" })')}`,
  test: `
    pm.test("API3-EXT-002 • pending → delivered bị từ chối", () => pm.expect(pm.response.code).to.be.within(400, 499));
    ${statusIs("API3-EXT-002", "sau lượt một", "t", "pending")}
    const r = await H.call("PUT", "/api/admin/orders/" + H.load("t") + "/status", { status: "confirmed" }, H.load("adm"));
    pm.test("API3-EXT-002 • pending → confirmed sau đó thành công", () => pm.expect(r.code).to.equal(200));
    ${statusIs("API3-EXT-002", "sau lượt hai", "t", "confirmed")}` });

API3.push({ id: "API3-EXT-003", name: "Không đổi đơn đối chứng sau hủy", method: "PUT", ct: J, pre: `
    const adm = await H.admin(); const u = await H.newUser("EXT003"); const a = await H.order(u); const b = await H.order(u);
    await H.move(adm, a, ["confirmed"]); await H.move(adm, b, ["confirmed"]);
    H.save("adm", adm); H.save("a", a); H.save("b", b); ${put("adm", "a", 'JSON.stringify({ status: "canceled" })')}`,
  test: `
    pm.test("API3-EXT-003 • hủy A thành công", () => pm.response.to.have.status(200));
    ${statusIs("API3-EXT-003", "đơn A", "a", "canceled")}
    ${statusIs("API3-EXT-003", "đơn B", "b", "confirmed")}` });

API3.push({ id: "API3-EXT-005", name: "Sau delivered, lần cập nhật sau bị từ chối", method: "PUT", ct: J, pre: `
    const adm = await H.admin(); const u = await H.newUser("EXT005"); const t = await H.order(u);
    await H.move(adm, t, ["confirmed", "shipping"]); H.save("adm", adm); H.save("t", t); ${put("adm", "t", 'JSON.stringify({ status: "delivered" })')}`,
  test: `
    pm.test("API3-EXT-005 • shipping → delivered thành công", () => pm.response.to.have.status(200));
    const r = await H.call("PUT", "/api/admin/orders/" + H.load("t") + "/status", { status: "canceled" }, H.load("adm"));
    pm.test("API3-EXT-005 • delivered → canceled bị từ chối (HTTP " + r.code + ")", () => pm.expect(r.code).to.be.within(400, 499));
    ${statusIs("API3-EXT-005", "trạng thái cuối", "t", "delivered")}` });

API3.push({ id: "API3-EXT-006", name: "Một đơn đi từ pending đến delivered", method: "PUT", ct: J, pre: `
    const adm = await H.admin(); const u = await H.newUser("EXT006"); const t = await H.order(u);
    H.save("adm", adm); H.save("t", t); ${put("adm", "t", 'JSON.stringify({ status: "confirmed" })')}`,
  test: `
    pm.test("API3-EXT-006 • pending → confirmed thành công", () => pm.response.to.have.status(200));
    ${statusIs("API3-EXT-006", "bước 1", "t", "confirmed")}
    for (const s of ["shipping", "delivered"]) {
      const r = await H.call("PUT", "/api/admin/orders/" + H.load("t") + "/status", { status: s }, H.load("adm"));
      const o = await H.read(H.load("adm"), H.load("t"));
      pm.test("API3-EXT-006 • chuyển " + s + " thành công và đọc lại đúng", () => { pm.expect(r.code).to.equal(200); pm.expect(o.status).to.equal(s); });
    }` });

API3.push({ id: "API3-EXT-007", name: "Hai đơn đi theo hai nhánh khi cập nhật xen kẽ", method: "PUT", ct: J, pre: `
    const adm = await H.admin(); const u = await H.newUser("EXT007"); const a = await H.order(u); const b = await H.order(u);
    H.save("adm", adm); H.save("a", a); H.save("b", b); ${put("adm", "a", 'JSON.stringify({ status: "confirmed" })')}`,
  test: `
    const adm = H.load("adm"), a = H.load("a"), b = H.load("b");
    const pair = async () => [(await H.read(adm, a)).status, (await H.read(adm, b)).status].join("/");
    const p1 = await pair();
    await H.call("PUT", "/api/admin/orders/" + b + "/status", { status: "canceled" }, adm); const p2 = await pair();
    await H.call("PUT", "/api/admin/orders/" + a + "/status", { status: "shipping" }, adm); const p3 = await pair();
    pm.test("API3-EXT-007 • cặp A/B lần lượt confirmed/pending, confirmed/canceled, shipping/canceled", () => pm.expect([p1, p2, p3]).to.eql(["confirmed/pending", "confirmed/canceled", "shipping/canceled"]));` });

API3.push({ id: "API3-EXT-008", name: "Lịch sử đơn của user phản ánh cập nhật từ admin", method: "PUT", ct: J, pre: `
    const adm = await H.admin(); const u = await H.newUser("EXT008"); const t = await H.order(u);
    const mine = await H.ok("GET", "/api/orders/my-orders", undefined, u.token);
    H.save("before", (mine.find((x) => String(x.id) === t) || {}).status || "");
    H.save("adm", adm); H.save("t", t); H.save("u", u); ${put("adm", "t", 'JSON.stringify({ status: "confirmed" })')}`,
  test: `
    const u = H.load("u"), t = H.load("t");
    const mine = await H.ok("GET", "/api/orders/my-orders", undefined, u.token);
    const after = (mine.find((x) => String(x.id) === String(t)) || {}).status;
    const adminView = (await H.read(H.load("adm"), t)).status;
    pm.test("API3-EXT-008 • lịch sử cá nhân từ pending sang confirmed", () => pm.expect([pm.variables.get("before"), after]).to.eql(["pending", "confirmed"]));
    pm.test("API3-EXT-008 • lịch sử cá nhân và danh sách admin cùng là confirmed", () => pm.expect(adminView).to.equal(after));` });

API3.push({ id: "API3-EXT-009", name: "Cập nhật trạng thái giữ nguyên thông tin đơn", method: "PUT", ct: J, pre: `
    const adm = await H.admin(); const u = await H.newUser("EXT009"); const t = await H.order(u, 456789);
    H.save("before", await H.read(adm, t)); H.save("adm", adm); H.save("t", t); ${put("adm", "t", 'JSON.stringify({ status: "confirmed" })')}`,
  test: `
    const before = H.load("before"); const o = await H.read(H.load("adm"), H.load("t"));
    pm.test("API3-EXT-009 • status đổi sang confirmed", () => pm.expect(o.status).to.equal("confirmed"));
    pm.test("API3-EXT-009 • id, user_id, total_amount, shipping_address giữ nguyên", () => {
      for (const k of ["id", "user_id", "total_amount", "shipping_address"]) pm.expect(o[k], k).to.equal(before[k]);
    });` });

API3.push({ id: "API3-EXT-010", name: "Đơn user đã hủy không thể chuyển sang shipping", method: "PUT", ct: J, pre: `
    const adm = await H.admin(); const u = await H.newUser("EXT010"); const t = await H.order(u);
    await H.move(adm, t, ["confirmed"]);
    const c = await H.call("PUT", "/api/orders/" + t + "/cancel", undefined, u.token);
    H.save("cancel", String(c.code)); H.save("afterCancel", (await H.read(adm, t)).status);
    H.save("adm", adm); H.save("t", t); ${put("adm", "t", 'JSON.stringify({ status: "shipping" })')}`,
  test: `
    pm.test("API3-EXT-010 • user hủy đơn confirmed thành công", () => { pm.expect(pm.variables.get("cancel")).to.equal("200"); pm.expect(pm.variables.get("afterCancel")).to.equal("canceled"); });
    pm.test("API3-EXT-010 • admin chuyển canceled → shipping bị từ chối (HTTP " + pm.response.code + ")", () => pm.expect(pm.response.code).to.be.within(400, 499));
    ${statusIs("API3-EXT-010", "đọc lại", "t", "canceled")}` });

const col = JSON.parse(fs.readFileSync(FILE, "utf8"));
col.item = col.item.filter((f) => !/-Extended$/.test(f.name));
for (const [name, list] of [["API1-Extended", API1], ["API2-Extended", API2], ["API3-Extended", API3]]) {
  col.item.push({ name, description: "Ca P-17, ca sửa G3-9 và ca EXT. Sinh bởi postman/scripts/build_extended.js.", item: list.map(item) });
}
for (const k of ["tok", "route", "body"]) if (!col.variable.some((v) => v.key === k)) col.variable.push({ key: k, value: "" });
fs.writeFileSync(FILE, JSON.stringify(col, null, 2) + "\n");
console.log("API1", API1.length, "API2", API2.length, "API3", API3.length);
