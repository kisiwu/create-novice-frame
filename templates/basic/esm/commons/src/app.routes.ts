import { helloRouter } from "./modules/hello/hello.routes.js";
import routing from "@novice1/routing";

export const appRouter = routing().use(helloRouter);
