import {
  createCustomRouter,
  type RouteTypeProvider,
} from "@novice1/frame/routing";
import type routing from "@novice1/routing";
import {
  type TypeboxKind,
  routeValidatorTypebox,
} from "@novice1/validator-typebox";
import { type Static, type TSchema } from "typebox";

export interface TypeboxProvider extends TypeboxKind {
  type: this["schema"] extends TSchema ? Static<this["schema"]> : unknown;
  schema: RouteTypeProvider["schema"];
}

export function createTypeboxRouter(options?: { router?: routing.IRouter }) {
  return createCustomRouter<TypeboxProvider>({
    validator: routeValidatorTypebox({ decode: true }, (err, _, res) => {
      return res.status(400).json({ ...err, name: "ValidationError" });
    }),
    router: options?.router,
  });
}
