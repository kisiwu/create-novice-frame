import { HOST } from "../app.config.js";
import {
  OpenAPIZodHelper,
  PostmanZodHelper,
} from "@novice1/api-doc-zod-helper";
import { DocsShape } from "@novice1/frame/docs";

export const DOCS_BASE_PATH = "/docs";

export const docsConfig = new DocsShape()
  .setOpenAPIOptions({
    helperClasses: [OpenAPIZodHelper],
  })
  .setPostmanOptions({
    helperClasses: [PostmanZodHelper],
  })
  .setRedocOptions({ enabled: true })
  .setPath(DOCS_BASE_PATH)
  .setHost({
    url: HOST,
  })
  .setLicense("");
