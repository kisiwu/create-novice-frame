import { app } from "./app.js";
import { HOST, PORT } from "./config/app.config.js";
import { DOCS_BASE_PATH } from "./config/docs/docs.config.js";
import type { AddressInfo } from "node:net";

const server = app.listen(PORT, () => {
  const addressInfo = server.address() as AddressInfo;
  console.log(`Server running on port ${addressInfo.port}`);
  console.log(`Documentation at 
        - ${HOST}${DOCS_BASE_PATH}/redoc
        - ${HOST}${DOCS_BASE_PATH}/schema
        - ${HOST}${DOCS_BASE_PATH}/schema?format=postman
    `);
});
