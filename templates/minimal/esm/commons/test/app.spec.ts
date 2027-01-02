import { app } from "../src/app.js";
import request from "supertest";
import type { Agent } from "supertest";

describe("App", () => {
  let agent: Agent;

  beforeAll(() => {
    app.build();
    agent = request(app._app);
  });

  it("should respond with Hello World", async () => {
    const response = await agent.get("/");
    expect(response.status).toBe(200);
    expect(response.text).toBe("Hello World!");
  });
});