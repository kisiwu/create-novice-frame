import { getHelloQuerySchema, getHelloResponse } from "./hello.schema";
import { createTypedRouter, defineResponses } from "@novice1/frame/routing";

export const helloRouter = createTypedRouter()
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
    ({ validated }) => `Hello ${validated().query.name ?? "World"}!`,
  )
  .getRouter();
