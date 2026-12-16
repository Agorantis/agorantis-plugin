const assert = require("node:assert/strict");
const { test } = require("node:test");
const { Agorantis } = require("./dist/nodes/Agorantis/Agorantis.node.js");
const { AgorantisApi } = require("./dist/credentials/AgorantisApi.credentials.js");
const pkg = require("./package.json");

test("node has only the two read-only operations", () => {
  const op = new Agorantis().description.properties.find((p) => p.name === "operation");
  assert.deepEqual(op.options.map((o) => o.routing.request.url), ["/v1/cheapest", "/v1/price-at"]);
});
test("key is a password field and goes only to api.agorantis.com", () => {
  const c = new AgorantisApi();
  assert.equal(c.properties[0].typeOptions.password, true);
  assert.equal(c.properties[0].default, "");
  assert.equal(new Agorantis().description.requestDefaults.baseURL, "https://api.agorantis.com");
});
test("package points at files that exist", () => {
  for (const f of [...pkg.n8n.nodes, ...pkg.n8n.credentials]) require("./" + f);
});
