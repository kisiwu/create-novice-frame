import { ResponseShape, SchemaShape } from "@novice1/frame/docs";
import vine from "@vinejs/vine";

export const getHelloQuerySchema = vine.create({
  name: vine
    .string()
    .trim()
    .maxLength(20)
    .optional()
    .meta({ description: "Optional name" }),
});

const getHelloResponseSchema = vine.create(
  vine.string().meta({ description: "The text response." }),
);

export const getHelloResponse = new ResponseShape("HelloResponse")
  .setDescription("Response for the hello endpoint")
  .addSchema(
    "text/plain",
    new SchemaShape("HelloResponseSchema", getHelloResponseSchema, {
      override: getHelloResponseSchema.toJSONSchema(),
    }),
    true,
  );
