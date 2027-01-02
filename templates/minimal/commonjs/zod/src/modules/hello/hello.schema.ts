import { ResponseShape } from "@novice1/frame/docs";
import { z } from "zod";

export const getHelloQuerySchema = z.object({
  name: z
    .string()
    .trim()
    .max(20)
    .optional()
    .meta({ description: "Optional name" }),
});

export const getHelloResponse = new ResponseShape("HelloResponse")
  .setDescription("Response for the hello endpoint")
  .addSchema(
    "text/plain",
    z.string().meta({ description: "The text response." }),
  );
