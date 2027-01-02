import { ResponseShape } from "@novice1/frame/docs";
import { Type } from "typebox";

export const getHelloQuerySchema = Type.Object({
  name: Type.Optional(
    Type.Codec(Type.String({ maxLength: 20, description: "Optional name" }))
      .Decode((value) => value.trim())
      .Encode((value) => value),
  ),
});

export const getHelloResponse = new ResponseShape("HelloResponse")
  .setDescription("Response for the hello endpoint")
  .addSchema("text/plain", Type.String({ description: "The text response." }));
