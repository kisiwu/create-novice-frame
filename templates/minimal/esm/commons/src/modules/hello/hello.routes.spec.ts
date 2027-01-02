import { helloRouter } from "./hello.routes.js";
import { Frame } from "@novice1/frame";
import request from "supertest";

describe("GET /hello", () => {
  let app: Frame;
  beforeEach(async () => {
    app = new Frame({
      docs: { disabled: true },
      routers: [helloRouter],
    });
    app.build();
  });

  it("returns plain text greeting", async () => {
    const res = await request(app._app).get("/");

    expect(res.status).toBe(200);
    expect(res.headers["content-type"]).toMatch(/text\/plain/);
    expect(res.text).toBe("Hello World!");
  });

  it("returns a greeting with a name", async () => {
    const res = await request(app._app).get("/?name=John");

    expect(res.status).toBe(200);
    expect(res.headers["content-type"]).toMatch(/text\/plain/);
    expect(res.text).toBe("Hello John!");
  });

  it("returns a validation error", async () => {
    const res = await request(app._app).get(
      "/?name=VeryLongNameMoreThanAllowed",
    );
    expect(res.status).toBe(400);
    expect(res.body).toHaveProperty("name", "ValidationError");
  });
});
