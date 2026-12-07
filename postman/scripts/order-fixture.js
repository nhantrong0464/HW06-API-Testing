function setting(name) {
  const value = pm.environment.get(name);
  if (value === undefined || value === "") throw new Error("Thiếu biến " + name);
  return value;
}
async function send(method, route, data, token) {
  const header = { "X-Student-Id": String(setting("studentId")) };
  if (token) header.Authorization = "Bearer " + token;
  const config = { url: String(setting("baseUrl")).replace(/\/$/, "") + route, method, header };
  if (data !== undefined) {
    header["Content-Type"] = "application/json";
    config.body = { mode: "raw", raw: JSON.stringify(data) };
  }
  const result = await new Promise((resolve, reject) => {
    pm.sendRequest(config, (error, response) => {
      if (error) return reject(new Error(method + " " + route + " không có response."));
      resolve(response);
    });
  });
  if (result.code < 200 || result.code >= 300) throw new Error(method + " " + route + " trả HTTP " + result.code);
  return result.json();
}
async function login(account) {
  const session = await send("POST", "/api/login", {
    email: setting(account + "Email"), password: setting(account + "Password"),
  });
  if (typeof session.token !== "string" || !session.token) throw new Error("Thiếu JWT của fixture.");
  return session;
}

(async () => {
  try {
    for (const key of ["order_id", "token_user", "token_admin"]) pm.collectionVariables.unset(key);
    const next = "shipping";
    if (!["shipping", "canceled"].includes(next)) throw new Error("Đích fixture phải là shipping hoặc canceled.");
    const user = await login("user");
    const admin = await login("admin");
    const products = await send("GET", "/api/products");
    const product = Array.isArray(products) && products.find((row) => Number(row.id) > 0 && Number(row.price) > 0);
    if (!product) throw new Error("Thiếu sản phẩm fixture.");
    await send("POST", "/api/cart", { id: product.id, name: product.name, price: Number(product.price), quantity: 1 }, user.token);
    const cart = await send("GET", "/api/cart", undefined, user.token);
    if (!Array.isArray(cart) || !cart.length) throw new Error("Giỏ fixture trống.");
    const total = cart.reduce((sum, row) => sum + Number(row.price) * Number(row.quantity), 0);
    if (!(total > 0)) throw new Error("Tổng giỏ fixture không hợp lệ.");
    const order = await send("POST", "/api/checkout", { total_amount: total, shipping_address: setting("fixtureShippingAddress") }, user.token);
    const id = String(order.orderId ?? order.order_id ?? "");
    if (!/^\d+$/.test(id) || Number(id) < 1) throw new Error("Thiếu ID đơn thử.");
    await send("PUT", "/api/admin/orders/" + id + "/status", { status: "confirmed" }, admin.token);
    const confirmed = await send("GET", "/api/orders/" + id, undefined, user.token);
    if (confirmed.status !== "confirmed") throw new Error("Đơn fixture chưa được xác nhận.");
    pm.collectionVariables.set("order_id", id);
    pm.collectionVariables.set("token_user", user.token);
    pm.collectionVariables.set("token_admin", admin.token);
    pm.variables.set("fixtureBody", JSON.stringify({ status: next }));
    pm.variables.set("nextStatus", next);
    console.log("Đã chuẩn bị đơn fixture ở trạng thái confirmed.");
  } catch (error) {
    console.error(error.message);
    if (pm.execution && pm.execution.skipRequest) pm.execution.skipRequest();
    throw error;
  }
})();
