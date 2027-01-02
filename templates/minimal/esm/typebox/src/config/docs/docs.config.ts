import { HOST } from "../app.config.js";
import { DocsShape } from "@novice1/frame/docs";

export const DOCS_BASE_PATH = "/docs";

export const docsConfig = new DocsShape()
  .setRedocOptions({ enabled: true })
  .setPath(DOCS_BASE_PATH)
  .setHost({
    url: HOST,
  })
  .setLicense("");
