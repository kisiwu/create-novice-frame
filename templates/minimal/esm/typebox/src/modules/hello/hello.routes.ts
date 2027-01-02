import { createTypeboxRouter } from "../../lib/routing.js";
import { getHelloQuerySchema, getHelloResponse } from "./hello.schema.js";
import { defineResponses } from "@novice1/frame/routing";

export const helloRouter = createTypeboxRouter()
  .get(
    {
      path: "/",
      name: "Hello",
      description: "Get hello message",
      tags: ["Hello"],
      schema: {
        query: getHelloQuerySchema,
      },
      responses: defineResponses([200, getHelloResponse, true]),
    },
    ({ validated }) => `Hello ${validated().query.name || "World"}!`,
  )
  .getRouter();
