const test = require("node:test");
const assert = require("node:assert/strict");
const {
    parseSignupCredentials,
    parsePasswordLogin
} = require("../schemas/auth.schemas");

test("parseSignupCredentials normalizes valid signup inputs", () => {
    const result = parseSignupCredentials({
        username: "  Alice_01 ",
        email: "  Alice@Example.COM ",
        password: "secretPassword"
    });

    assert.deepEqual(result, {
        valid: true,
        username: "alice_01",
        email: "alice@example.com",
        password: "secretPassword"
    });
});

test("parseSignupCredentials rejects invalid username, email, or short password", () => {
    assert.equal(
        parseSignupCredentials({ username: "ab", email: "a@b.com", password: "password" }).valid,
        false
    );
    assert.equal(
        parseSignupCredentials({ username: "alice", email: "invalid-email", password: "password" }).valid,
        false
    );
    assert.equal(
        parseSignupCredentials({ username: "alice", email: "a@b.com", password: "123" }).valid,
        false
    );
});

test("parsePasswordLogin requires string login and password", () => {
    assert.deepEqual(
        parsePasswordLogin({ login: "alice", password: "secret" }),
        { valid: true, login: "alice", password: "secret" }
    );
    assert.equal(parsePasswordLogin({ login: "", password: "secret" }).valid, false);
    assert.equal(parsePasswordLogin({ login: "alice" }).valid, false);
});
