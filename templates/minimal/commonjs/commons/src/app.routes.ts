import { helloRouter } from "./modules/hello/hello.routes";
import routing from "@novice1/routing";

export const appRouter = routing().use(helloRouter);
