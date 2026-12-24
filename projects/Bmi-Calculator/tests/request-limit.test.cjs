const assert = require("node:assert/strict");
const test = require("node:test");
const express = require("express");
const limit = require("../request-limit.cjs");

test("requests share a per-client budget and preflights are exempt", async t => {
  const app = express();
  app.use(limit);
  app.use((_req, res) => res.sendStatus(204));
  const server = app.listen(0, "127.0.0.1");
  t.after(() => server.close());
  await new Promise((resolve, reject) => server.once("listening", resolve).once("error", reject));
  const url = "http://127.0.0.1:" + server.address().port;
  for (let i = 0; i < 120; i++) assert.equal((await fetch(url)).status, 204);
  const response = await fetch(url);
  assert.equal(response.status, 429);
  assert.ok(response.headers.has("retry-after"));
  assert.equal((await fetch(url, { method: "OPTIONS" })).status, 204);
});
