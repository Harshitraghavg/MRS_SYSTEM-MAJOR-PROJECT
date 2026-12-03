const test = require("node:test");
const assert = require("node:assert/strict");
const { app, users } = require("../server");

async function startServer() {
  return new Promise((resolve) => {
    const server = app.listen(0, () => resolve(server));
  });
}

async function request(server, path, options = {}) {
  const address = server.address();
  const response = await fetch(`http://127.0.0.1:${address.port}${path}`, options);
  return { response, body: await response.json() };
}

test("signup, login, me, logout and validation flows", async (t) => {
  users.clear();
  const server = await startServer();
  t.after(() => server.close());

  let result = await request(server, "/");
  assert.equal(result.response.status, 200);

  result = await request(server, "/api/auth/signup", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name: "", email: "bad", password: "short" }),
  });
  assert.equal(result.response.status, 400);

  result = await request(server, "/api/auth/signup", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name: "Test User", email: "test@example.com", password: "secure123" }),
  });
  assert.equal(result.response.status, 201);
  assert.ok(result.body.token);
  assert.deepEqual(result.body.user, {
    id: result.body.user.id,
    name: "Test User",
    email: "test@example.com",
  });

  result = await request(server, "/api/auth/signup", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name: "Test User", email: "TEST@example.com", password: "secure123" }),
  });
  assert.equal(result.response.status, 409);

  result = await request(server, "/api/auth/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email: "test@example.com", password: "wrong-password" }),
  });
  assert.equal(result.response.status, 401);

  result = await request(server, "/api/auth/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email: "TEST@example.com", password: "secure123" }),
  });
  assert.equal(result.response.status, 200);
  const token = result.body.token;

  result = await request(server, "/api/auth/me", {
    headers: { Authorization: `Bearer ${token}` },
  });
  assert.equal(result.response.status, 200);
  assert.equal(result.body.user.email, "test@example.com");

  result = await request(server, "/api/auth/me");
  assert.equal(result.response.status, 401);

  result = await request(server, "/api/auth/logout", { method: "POST" });
  assert.equal(result.response.status, 200);
});
