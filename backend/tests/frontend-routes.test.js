const test = require("node:test");
const assert = require("node:assert/strict");
const http = require("node:http");
const app = require("../server");

test("Express app serves /, /login, /signup, /cars, /slideshow, and /car without 404", async (t) => {
    const server = http.createServer(app);
    await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
    t.after(() => server.close());

    const { port } = server.address();
    for (const route of ["/", "/login", "/signup", "/cars", "/slideshow", "/car?slug=maruti-suzuki-swift"]) {
        const response = await fetch(`http://127.0.0.1:${port}${route}`);
        assert.equal(response.status, 200, `Expected 200 for ${route}`);
        const html = await response.text();
        assert.match(html, /<!DOCTYPE html>/i);
    }

    const corsResponse = await fetch(`http://127.0.0.1:${port}/api/health`, {
        headers: { Origin: "https://evil.example" }
    });
    assert.equal(corsResponse.status, 403);
});
