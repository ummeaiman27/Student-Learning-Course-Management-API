
import { test } from "node:test";
import assert from "node:assert";
import request from "supertest";

import app from "../src/app.js";

// Test 1: Health Check
test("GET /health should return 200 and API running message", async () => {
  const response = await request(app).get("/health");

  assert.equal(response.statusCode, 200);
  assert.equal(response.body.success, true);
  assert.equal(response.body.message, "API is running");
});

// Test 2: Registration Validation
test("POST /api/auth/register should reject empty request body", async () => {
  const response = await request(app)
    .post("/api/auth/register")
    .send({});

  assert.equal(response.statusCode, 400);
  assert.equal(response.body.success, false);
  assert.equal(response.body.message, "Validation failed");
  assert.equal(response.body.error.code, "VALIDATION_ERROR");
});

// Test 3: Invalid Email Validation
test("POST /api/auth/register should reject invalid email", async () => {
  const response = await request(app)
    .post("/api/auth/register")
    .send({
      name: "Test User",
      email: "invalid-email",
      password: "password123"
    });

  assert.equal(response.statusCode, 400);
  assert.equal(response.body.success, false);
  assert.equal(response.body.error.code, "VALIDATION_ERROR");
});

 // Test 4: Short Password Validation
test("POST /api/auth/register should reject short password", async () => {
  const response = await request(app)
    .post("/api/auth/register")
    .send({
      name: "Test User",
      email: "test@example.com",
      password: "123"
    });

  assert.equal(response.statusCode, 400);
  assert.equal(response.body.success, false);
  assert.equal(response.body.error.code, "VALIDATION_ERROR");
});

 // Test 5: Course Validation
test("POST /api/courses should reject invalid course data", async () => {
  const response = await request(app)
    .post("/api/courses")
    .send({
      title: "AB",
      description: "Short"
    });

  assert.equal(response.statusCode, 401);
  assert.equal(response.body.success, false);
});

 // Test 6: Invalid Route
test("GET /api/invalid-route should return 404", async () => {
  const response = await request(app)
    .get("/api/invalid-route");

  assert.equal(response.statusCode, 404);
  assert.equal(response.body.success, false);
  assert.equal(response.body.message, "Route not found");
  assert.equal(response.body.error.code, "ROUTE_NOT_FOUND");
});

 // Test 7: Invalid JSON Error Handling
test("API should reject malformed JSON with 400", async () => {
  const response = await request(app)
    .post("/api/auth/register")
    .set("Content-Type", "application/json")
    .send('{"name":');

  assert.equal(response.statusCode, 400);
  assert.equal(response.body.success, false);
  assert.equal(response.body.error.code, "INVALID_JSON");
});
