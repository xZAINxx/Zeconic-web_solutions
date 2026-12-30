// Exercise the built Next route and Resend SDK without any external delivery.
import assert from "node:assert/strict";
import { once } from "node:events";
import { createServer } from "node:http";
import next from "next";

const host = "127.0.0.1";
async function listen(server) {
  server.listen(0, host);
  await once(server, "listening");
  return "http://" + host + ":" + server.address().port;
}

const requests = [];
let reply = { id: "local-receipt" };
let status = 200;
const mailbox = createServer(async (req, res) => {
  let body = "";
  for await (const chunk of req) body += chunk;
  requests.push({ method: req.method, path: req.url, email: JSON.parse(body) });
  res.writeHead(status, { "Content-Type": "application/json" });
  res.end(JSON.stringify(reply));
});

Object.assign(process.env, {
  NODE_ENV: "production",
  RESEND_API_KEY: "local-fixture",
  RESEND_BASE_URL: await listen(mailbox),
  CONTACT_FROM_EMAIL: "Web Solutions <sender@example.invalid>",
  CONTACT_TO_EMAIL: "inbox@example.invalid",
});
const app = next({ dev: false, hostname: host });
const server = createServer(app.getRequestHandler());
try {
  await app.prepare();
  const base = await listen(server);
  const example = {
    name: "Example & Co",
    email: "customer+web@example.invalid",
    projectType: "website",
    message: "Quote for <a new site> & editor.\nPlease include analytics.",
  };
  const send = (body, headers) =>
    fetch(base + "/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json", ...headers },
      body: typeof body === "string" ? body : JSON.stringify(body),
      signal: AbortSignal.timeout(5000),
    });

  for (const bad of [
    "{",
    null,
    [],
    {},
    { ...example, name: "  " },
    { ...example, name: "Two\nlines" },
    { ...example, email: "invalid" },
    { ...example, projectType: "other" },
    { ...example, message: "  tiny  " },
    { ...example, message: "a".repeat(5001) },
  ]) {
    assert.equal((await send(bad)).status, 400);
  }
  assert.equal(
    (await send(example, { "Content-Type": "text/plain" })).status,
    400,
  );
  assert.equal(requests.length, 0);
  for (const type of ["website", "ai-chatbot", "social-media", "unsure"]) {
    const response = await send({ ...example, projectType: type });
    assert.equal(response.status, 200);
    assert.deepEqual(await response.json(), { ok: true });
    const { method, path, email } = requests.at(-1);
    assert.equal(method, "POST");
    assert.equal(path, "/emails");
    assert.equal(email.from, process.env.CONTACT_FROM_EMAIL);
    assert.deepEqual([email.to].flat(), [process.env.CONTACT_TO_EMAIL]);
    assert.equal(email.reply_to, example.email);
    assert(email.subject.includes(type));
    assert(email.text.includes(example.message));
    assert(email.html.includes("&lt;a new site&gt; &amp; editor.<br />"));
    assert(!email.html.includes("<a new site>"));
  }
  assert.equal(requests.length, 4);
  console.log(
    "Passed validation, all service types, recipient, reply-to and both message formats",
  );

  for (const [code, body] of [
    [200, {}],
    [403, { name: "validation_error", message: "private provider detail" }],
  ]) {
    status = code;
    reply = body;
    const failure = await send(example);
    assert.equal(failure.status, 500);
    const result = await failure.json();
    assert.equal(result.ok, false);
    assert(!result.error.includes("private provider detail"));
  }
  process.env.RESEND_API_KEY = "";
  const unavailable = await send(example);
  assert.equal(unavailable.status, 503);
  assert.equal(requests.length, 6);
  console.log(
    "Passed missing receipt, provider rejection and missing configuration. All delivery stayed on loopback.",
  );
} finally {
  server.close();
  mailbox.close();
  await app.close();
}
