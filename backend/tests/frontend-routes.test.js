const test = require("node:test");
const assert = require("node:assert/strict");
const http = require("node:http");
const app = require("../server");

test("Express app serves /, /login, /signup, /cars, /slideshow, and /car without 404", async (t) => {
    const server = http.createServer(app);
    await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
    t.after(() => server.close());

    const { port } = server.address();
    const expectedTitles = {
        "/": /<title>Cars \| Group Cars<\/title>/,
        "/login": /<title>Login \| Group Cars<\/title>/,
        "/signup": /<title>Sign Up \| Group Cars<\/title>/,
        "/cars": /<title>Cars \| Group Cars<\/title>/,
        "/slideshow": /<title>Cars \| Group Cars<\/title>/,
        "/car?slug=maruti-suzuki-swift": /<title>Car Specifications \| Group Cars<\/title>/
    };
    for (const [route, titlePattern] of Object.entries(expectedTitles)) {
        const response = await fetch(`http://127.0.0.1:${port}${route}`);
        assert.equal(response.status, 200, `Expected 200 for ${route}`);
        const html = await response.text();
        assert.match(html, /<!DOCTYPE html>/i);
        assert.match(html, titlePattern, `Unexpected page served for ${route}`);
    }

    const corsResponse = await fetch(`http://127.0.0.1:${port}/api/health`, {
        headers: { Origin: "https://evil.example" }
    });
    assert.equal(corsResponse.status, 403);
});

test("CORS accepts local dev ports and same-origin requests while rejecting untrusted origins", async (t) => {
    const server = http.createServer(app);
    await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
    t.after(() => server.close());

    const { port } = server.address();

    const localRes = await fetch(`http://127.0.0.1:${port}/api/health`, {
        headers: { Origin: "http://localhost:3000" }
    });
    assert.equal(localRes.status, 200);
    assert.equal(localRes.headers.get("access-control-allow-origin"), "http://localhost:3000");

    const sameOriginStatus = await new Promise((resolve, reject) => {
        const req = http.request({
            host: "127.0.0.1",
            port,
            path: "/api/health",
            headers: {
                Host: "myapp.example.com",
                Origin: "https://myapp.example.com",
                "X-Forwarded-Proto": "https"
            }
        }, (res) => {
            res.resume();
            resolve({ status: res.statusCode, allowOrigin: res.headers["access-control-allow-origin"] });
        });
        req.on("error", reject);
        req.end();
    });
    assert.equal(sameOriginStatus.status, 200);
    assert.equal(sameOriginStatus.allowOrigin, "https://myapp.example.com");

    const attackerRes = await fetch(`http://127.0.0.1:${port}/api/health`, {
        headers: { Origin: "https://attacker.example" }
    });
    assert.equal(attackerRes.status, 403);
    const attackerJson = await attackerRes.json();
    assert.equal(attackerJson.message, "Origin not allowed by CORS.");
});
