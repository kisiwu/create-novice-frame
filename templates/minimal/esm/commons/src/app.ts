import { appRouter } from "./app.routes.js";
import { docsConfig } from "./config/docs/docs.config.js";
import { Frame } from "@novice1/frame";
import { createBodyParserOptions } from "@novice1/frame/security";

export const app = new Frame({
  framework: {
    cors: false,
    bodyParser: {
      ...createBodyParserOptions(),
    },
  },
  docs: docsConfig,
  routers: [appRouter],
})
  .set("query parser", "extended")
  .disable("x-powered-by");
