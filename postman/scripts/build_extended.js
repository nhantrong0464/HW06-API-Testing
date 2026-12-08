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

// ================= Ca EXT tự viết (người làm bài soạn trong apis/*/03_extend.md, mục "Ca EXT tự viết") =================
// Assertion bám cột Kỳ vọng của từng ca. API3-EXT-023 BLOCKED (SUT không có endpoint dashboard) nên không có request.
const S1 = [], S2 = [], S3 = [];
const JWT = `
    const b64u = (o) => btoa(JSON.stringify(o)).replace(/\\+/g, "-").replace(/\\//g, "_").replace(/=+$/, "");
    const dec = (s) => JSON.parse(atob(s.replace(/-/g, "+").replace(/_/g, "/") + "===".slice((s.length + 3) % 4)));`;
const same = (id, a, b) => `pm.test("${id} • hai phản hồi cùng status (" + ${a}.code + " / " + ${b}.code + ")", () => pm.expect(${a}.code).to.equal(${b}.code));
    pm.test("${id} • hai phản hồi cùng nội dung lỗi", () => pm.expect(JSON.stringify(${a}.json)).to.equal(JSON.stringify(${b}.json)));`;
const cur = `({ code: pm.response.code, json: (() => { try { return pm.response.json(); } catch (_) { return null; } })(), text: pm.response.text() })`;

S1.push({ id: "API1-EXT-011", name: "So sánh thông báo lỗi giữa email chưa đăng ký và sai mật khẩu", method: "POST", ct: J, auth: false, pre: `
    const u = await H.newUser("EXT011"); H.save("u", u); H.save("tok", ""); H.save("route", "/api/login");
    H.save("body", JSON.stringify({ email: "ghost." + Date.now() + "@test.local", password: "Hw06-ghost!A1" }));`,
  test: `
    const a = ${cur}; const u = H.load("u");
    const b = await H.login(u.email, "Hw06-wrong!A1");
    console.log("API1-EXT-011 quan sát: chưa đăng ký HTTP " + a.code + " " + JSON.stringify(a.json) + " | sai mật khẩu HTTP " + b.code + " " + JSON.stringify(b.json));
    ${same("API1-EXT-011", "a", "b")}
    pm.test("API1-EXT-011 • cả hai không cấp token", () => { pm.expect(a.text).to.not.match(/"token"/); pm.expect(b.text).to.not.match(/"token"/); });` });

S1.push({ id: "API1-EXT-012", name: "Gửi chuỗi SQL injection qua HTTP vào email và mật khẩu", method: "POST", ct: J, auth: false, pre: `
    const u = await H.newUser("EXT012"); H.save("u", u); H.save("tok", ""); H.save("route", "/api/login");
    H.save("body", JSON.stringify({ email: "' OR 1=1 --", password: "Hw06-any!A1" }));`,
  test: `
    const a = ${cur}; const u = H.load("u");
    const b = await H.login(u.email, "' OR 'a'='a");
    for (const [k, r] of [["email", a], ["password", b]]) {
      console.log("API1-EXT-012 quan sát (" + k + "): HTTP " + r.code);
      pm.test("API1-EXT-012 • SQLi ở " + k + " bị từ chối 400/401 (HTTP " + r.code + ")", () => pm.expect([400, 401]).to.include(r.code));
      pm.test("API1-EXT-012 • SQLi ở " + k + " không cấp token", () => pm.expect(r.text).to.not.match(/"token"/));
      pm.test("API1-EXT-012 • SQLi ở " + k + " không lộ stack trace hay lỗi CSDL", () => { pm.expect(H.leaks(r.text)).to.equal(false); pm.expect(r.text).to.not.match(/SQLITE|syntax error/i); });
    }` });

S1.push({ id: "API1-EXT-013", name: "Kiểm tra khóa tài khoản áp dụng cho admin tương tự user thường", method: "POST", ct: J, auth: false, pre: `
    const ae = H.env("adminEmail");
    for (let i = 0; i < 3; i++) await H.login(ae, "Hw06-wrong-" + i + "!A1");
    const u = await H.newUser("EXT013");
    for (let i = 0; i < 3; i++) await H.login(u.email, "Hw06-wrong-" + i + "!A1");
    H.save("ctl", await H.login(u.email, u.password));
    H.save("tok", ""); H.save("route", "/api/login");
    H.save("body", JSON.stringify({ email: ae, password: H.env("adminPassword") }));`,
  test: `
    const a = ${cur}; const c = H.load("ctl");
    console.log("API1-EXT-013 quan sát: admin bị khóa HTTP " + a.code + " " + JSON.stringify(a.json) + " | user thường bị khóa HTTP " + c.code + " " + JSON.stringify(c.json));
    pm.test("API1-EXT-013 • admin đang khóa không được cấp token", () => pm.expect(a.text).to.not.match(/"token"/));
    pm.test("API1-EXT-013 • admin bị chặn bằng mã lỗi (HTTP " + a.code + ")", () => pm.expect(a.code).to.be.within(400, 499));
    pm.test("API1-EXT-013 • admin bị chặn giống user thường đang khóa", () => { pm.expect(a.code).to.equal(c.code); pm.expect(JSON.stringify(a.json)).to.equal(JSON.stringify(c.json)); });` });

S1.push({ id: "API1-EXT-014", name: "So sánh response khi tài khoản đang khóa với mật khẩu đúng và sai", method: "POST", ct: J, auth: false, pre: `
    const u = await H.newUser("EXT014"); H.save("u", u);
    for (let i = 0; i < 3; i++) await H.login(u.email, "Hw06-wrong-" + i + "!A1");
    H.save("tok", ""); H.save("route", "/api/login");
    H.save("body", JSON.stringify({ email: u.email, password: u.password }));`,
  test: `
    const a = ${cur}; const u = H.load("u");
    const b = await H.login(u.email, "Hw06-wrong-x!A1");
    console.log("API1-EXT-014 quan sát: khóa + đúng HTTP " + a.code + " " + JSON.stringify(a.json) + " | khóa + sai HTTP " + b.code + " " + JSON.stringify(b.json));
    ${same("API1-EXT-014", "a", "b")}
    pm.test("API1-EXT-014 • cả hai không cấp token", () => { pm.expect(a.text).to.not.match(/"token"/); pm.expect(b.text).to.not.match(/"token"/); });` });

S1.push({ id: "API1-EXT-015", name: "Đăng nhập liên tiếp hai lần: tính duy nhất và hiệu lực token đầu", method: "POST", ct: J, auth: false, pre: `
    const u = await H.newUser("EXT015"); H.save("u", u);
    const l1 = await H.login(u.email, u.password); H.save("t1", l1.json && l1.json.token);
    H.save("tok", ""); H.save("route", "/api/login");
    H.save("body", JSON.stringify({ email: u.email, password: u.password }));`,
  test: `
    const t1 = pm.variables.get("t1"); const t2 = pm.response.json().token;
    pm.test("API1-EXT-015 • lần 2 cấp token", () => pm.expect(t2).to.be.a("string"));
    console.log("API1-EXT-015 quan sát: token_1 " + (t1 === t2 ? "TRÙNG" : "khác") + " token_2");
    pm.test("API1-EXT-015 • token_1 và token_2 không trùng", () => pm.expect(t1).to.not.equal(t2));
    const me = await H.call("GET", "/api/users/me", undefined, t1);
    console.log("API1-EXT-015 quan sát: dùng token_1 gọi /api/users/me HTTP " + me.code);
    pm.test("API1-EXT-015 • dùng token_1 theo chính sách phiên, không lỗi 500 (HTTP " + me.code + ")", () => pm.expect([200, 401, 403]).to.include(me.code));` });

S2.push({ id: "API2-EXT-016", name: "Token user A nhưng user_id của user B đã hết lượt", method: "POST", ct: J, pre: `
    const a = await H.newUser("EXT016A"); const b = await H.newUser("EXT016B");
    await H.useCoupon(b, "SAVE10", 400000);
    H.save("tok", a.token); H.save("route", "/api/apply-coupon");
    H.save("body", JSON.stringify({ code: "SAVE10", total_amount: 400000, user_id: b.id }));`,
  test: `
    const r = ${cur};
    console.log("API2-EXT-016 quan sát: HTTP " + r.code + " " + JSON.stringify(r.json));
    pm.test("API2-EXT-016 • không lỗi 500", () => pm.expect(r.code).to.be.below(500));
    pm.test("API2-EXT-016 • từ chối thao tác hộ (403/400) hoặc áp theo A, không dùng trạng thái hết lượt của B", () => {
      if (r.code === 200) return;
      pm.expect([400, 403]).to.include(r.code);
      pm.expect(String(r.json && r.json.error)).to.not.match(/đã sử dụng mã này|giới hạn/i);
    });` });

S2.push({ id: "API2-EXT-017", name: "Nhiều điều kiện cùng sai: mã hết hạn và tổng dưới ngưỡng", method: "POST", ct: J, pre: `
    const u = await H.newUser("EXT017");
    H.save("tok", u.token); H.save("route", "/api/apply-coupon");
    H.save("body", JSON.stringify({ code: "EXPIRED", total_amount: 50000, user_id: u.id }));`,
  test: `
    const r = ${cur};
    console.log("API2-EXT-017 quan sát: HTTP " + r.code + " " + JSON.stringify(r.json) + " (SRS FR-09 không quy định thứ tự ưu tiên)");
    pm.test("API2-EXT-017 • bị từ chối bằng lỗi 4xx, không 500 (HTTP " + r.code + ")", () => pm.expect(r.code).to.be.within(400, 499));
    pm.test("API2-EXT-017 • body lỗi rõ ràng, không áp mã", () => { pm.expect(r.json && r.json.error).to.be.a("string"); pm.expect(r.json.discount_amount).to.be.undefined; });` });

S2.push({ id: "API2-EXT-018", name: "Mã giảm cố định lớn hơn tổng giá trị đơn hàng", method: "POST", ct: J, pre: `
    const adm = await H.admin(); const code = "HW06FIX" + Date.now();
    const c = await H.ok("POST", "/api/admin/coupons", { code, type: "fixed", discount_value: 50000, min_order_amount: 0, expired_at: "2099-12-31", max_uses_per_user: 1 }, adm);
    H.save("adm", adm); H.save("cid", String(c.id));
    const u = await H.newUser("EXT018");
    H.save("tok", u.token); H.save("route", "/api/apply-coupon");
    H.save("body", JSON.stringify({ code, total_amount: 30000, user_id: u.id }));`,
  test: `
    const r = ${cur};
    console.log("API2-EXT-018 quan sát: HTTP " + r.code + " " + JSON.stringify(r.json));
    pm.test("API2-EXT-018 • áp mã thành công", () => pm.expect(r.code).to.equal(200));
    pm.test("API2-EXT-018 • tổng thanh toán chặn ở 0, giảm tối đa bằng giá trị đơn", () => { pm.expect(r.json.final_amount).to.equal(0); pm.expect(r.json.discount_amount).to.equal(30000); });
    await H.call("DELETE", "/api/admin/coupons/" + pm.variables.get("cid"), undefined, H.load("adm"));` });

S2.push({ id: "API2-EXT-019", name: "Tổng đơn hàng rất lớn gần Number.MAX_SAFE_INTEGER", method: "POST", ct: J, pre: `
    const u = await H.newUser("EXT019");
    H.save("tok", u.token); H.save("route", "/api/apply-coupon");
    H.save("body", JSON.stringify({ code: "BIGBUY", total_amount: Number.MAX_SAFE_INTEGER - 1000, user_id: u.id }));`,
  test: `
    const r = ${cur}; const total = Number.MAX_SAFE_INTEGER - 1000;
    console.log("API2-EXT-019 quan sát: HTTP " + r.code + " " + r.text);
    pm.test("API2-EXT-019 • không lỗi 500 (HTTP " + r.code + ")", () => pm.expect(r.code).to.be.below(500));
    pm.test("API2-EXT-019 • kết quả chính xác hoặc lỗi giới hạn hợp lệ", () => {
      if (r.code !== 200) { pm.expect(r.json && r.json.error).to.be.a("string"); return; }
      pm.expect(Number.isSafeInteger(r.json.final_amount)).to.equal(true);
      pm.expect(r.json.discount_amount).to.equal(50000);
      pm.expect(r.json.final_amount).to.equal(total - 50000);
    });` });

S2.push({ id: "API2-EXT-020", name: "Token sai chữ ký hoặc token đã hết hạn", method: "POST", ct: J, pre: `${JWT}
    const u = await H.newUser("EXT020"); const [h, p, s] = u.token.split(".");
    const bad = h + "." + p + "." + (s.slice(0, -2) + (s.slice(-2) === "AA" ? "BB" : "AA"));
    const pl = dec(p); pl.iat = 1600000000; pl.exp = 1600000600;
    H.save("expired", h + "." + b64u(pl) + "." + s);
    H.save("uid", String(u.id));
    H.save("tok", bad); H.save("route", "/api/apply-coupon");
    H.save("body", JSON.stringify({ code: "SAVE10", total_amount: 400000, user_id: u.id }));`,
  test: `
    const a = ${cur};
    const b = await H.call("POST", "/api/apply-coupon", { code: "SAVE10", total_amount: 400000, user_id: Number(pm.variables.get("uid")) }, pm.variables.get("expired"));
    for (const [k, r] of [["sai chữ ký", a], ["hết hạn (exp quá khứ, không ký lại được)", b]]) {
      console.log("API2-EXT-020 quan sát (" + k + "): HTTP " + r.code);
      pm.test("API2-EXT-020 • token " + k + " bị từ chối 401 (HTTP " + r.code + ") [bug #3]", () => pm.expect(r.code).to.equal(401));
      pm.test("API2-EXT-020 • token " + k + " không được áp mã [bug #3]", () => pm.expect((r.json || {}).discount_amount).to.be.undefined);
    }` });

S3.push({ id: "API3-EXT-021", name: "Sửa payload JWT đổi role thành admin mà không ký lại", method: "PUT", ct: J, pre: `${JWT}
    const adm = await H.admin(); const u = await H.newUser("EXT021"); const t = await H.order(u);
    const [h, p, s] = u.token.split("."); const pl = dec(p); pl.role = "admin";
    H.save("adm", adm); H.save("t", t);
    ${put('h + "." + b64u(pl) + "." + s', "t", 'JSON.stringify({ status: "confirmed" })')}`,
  test: `
    console.log("API3-EXT-021 quan sát: HTTP " + pm.response.code + " " + pm.response.text());
    pm.test("API3-EXT-021 • token giả mạo bị từ chối 401/403 (HTTP " + pm.response.code + ")", () => pm.expect([401, 403]).to.include(pm.response.code));
    ${statusIs("API3-EXT-021", "đơn đọc lại", "t", "pending")}` });

S3.push({ id: "API3-EXT-022", name: "Hai request đổi trạng thái cùng lúc trên một đơn", method: "GET", ct: J, pre: `
    const adm = await H.admin(); const u = await H.newUser("EXT022"); const t = await H.order(u);
    const route = "/api/admin/orders/" + t + "/status";
    const [x, y] = await Promise.all([H.call("PUT", route, { status: "confirmed" }, adm), H.call("PUT", route, { status: "canceled" }, adm)]);
    H.save("rx", String(x.code)); H.save("ry", String(y.code)); H.save("adm", adm); H.save("t", t);
    H.save("tok", adm); H.save("route", "/api/admin/orders"); H.save("body", "");`,
  test: `
    const cx = Number(pm.variables.get("rx")), cy = Number(pm.variables.get("ry"));
    const o = pm.response.json().find((z) => String(z.id) === String(H.load("t")));
    console.log("API3-EXT-022 quan sát: confirmed HTTP " + cx + ", canceled HTTP " + cy + ", trạng thái cuối " + (o && o.status));
    pm.test("API3-EXT-022 • đơn chốt ở một trạng thái hợp lệ", () => pm.expect(["confirmed", "canceled"]).to.include(o && o.status));
    pm.test("API3-EXT-022 • đúng một request thắng (200), request thua nhận 409/400", () => {
      const codes = [cx, cy].sort();
      pm.expect(codes.filter((c) => c === 200).length).to.equal(1);
      pm.expect([400, 409]).to.include(codes.find((c) => c !== 200));
    });
    pm.test("API3-EXT-022 • trạng thái cuối khớp request thắng", () => pm.expect(o.status).to.equal(cx === 200 && cy !== 200 ? "confirmed" : cy === 200 && cx !== 200 ? "canceled" : "(không xác định được request thắng)"));` });

S3.push({ id: "API3-EXT-024", name: "User tự hủy đơn đang shipping qua endpoint hủy", method: "PUT", ct: J, pre: `
    const adm = await H.admin(); const u = await H.newUser("EXT024"); const t = await H.order(u);
    await H.move(adm, t, ["confirmed", "shipping"]);
    H.save("adm", adm); H.save("t", t);
    H.save("tok", u.token); H.save("route", "/api/orders/" + t + "/cancel"); H.save("body", "{}");`,
  test: `
    console.log("API3-EXT-024 quan sát: HTTP " + pm.response.code + " " + pm.response.text());
    pm.test("API3-EXT-024 • user hủy đơn shipping bị từ chối 400/403 (HTTP " + pm.response.code + ")", () => pm.expect([400, 403]).to.include(pm.response.code));
    ${statusIs("API3-EXT-024", "đơn đọc lại", "t", "shipping")}` });

S3.push({ id: "API3-EXT-025", name: "Admin đổi trạng thái một đơn, đơn của user khác giữ nguyên", method: "PUT", ct: J, pre: `
    const adm = await H.admin(); const a = await H.newUser("EXT025A"); const b = await H.newUser("EXT025B");
    const o1 = await H.order(a, 410000); const o2 = await H.order(b, 420000);
    H.save("before2", await H.read(adm, o2)); H.save("adm", adm); H.save("t", o1); H.save("t2", o2);
    ${put("adm", "o1", 'JSON.stringify({ status: "confirmed" })')}`,
  test: `
    pm.test("API3-EXT-025 • cập nhật ord_1 thành công (HTTP " + pm.response.code + ")", () => pm.response.to.have.status(200));
    ${statusIs("API3-EXT-025", "ord_1 đọc lại", "t", "confirmed")}
    const before = H.load("before2"); const o2 = await H.read(H.load("adm"), H.load("t2"));
    pm.test("API3-EXT-025 • ord_2 giữ nguyên trạng thái và dữ liệu", () => {
      for (const k of ["id", "user_id", "total_amount", "status", "shipping_address"]) pm.expect(o2[k], k).to.equal(before[k]);
    });` });

const col = JSON.parse(fs.readFileSync(FILE, "utf8"));
col.item = col.item.filter((f) => !/-(Extended|SelfWritten)$/.test(f.name));
for (const [name, list] of [["API1-Extended", API1], ["API2-Extended", API2], ["API3-Extended", API3]]) {
  col.item.push({ name, description: "Ca P-17, ca sửa G3-9 và ca EXT. Sinh bởi postman/scripts/build_extended.js.", item: list.map(item) });
}
for (const [name, list] of [["API1-SelfWritten", S1], ["API2-SelfWritten", S2], ["API3-SelfWritten", S3]]) {
  col.item.push({ name, description: "Ca EXT tự viết (mục \"Ca EXT tự viết\" trong apis/*/03_extend.md). API1-EXT-013 khóa admin seed 180 giây: chạy thư mục này sau cùng.", item: list.map(item) });
}
for (const k of ["tok", "route", "body"]) if (!col.variable.some((v) => v.key === k)) col.variable.push({ key: k, value: "" });
fs.writeFileSync(FILE, JSON.stringify(col, null, 2) + "\n");
console.log("API1", API1.length, "API2", API2.length, "API3", API3.length);
