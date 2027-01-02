import {
  OpenAPIJsonHelper,
  PostmanJsonHelper,
} from "@novice1/api-doc-json-helper";

function hasToJSONSchema(
  value: unknown,
): value is { toJSONSchema: () => unknown } {
  return !!(
    value &&
    typeof value === "object" &&
    "toJSONSchema" in value &&
    typeof (value as any).toJSONSchema === "function"
  );
}

function toJSONSchema(value: unknown) {
  if (hasToJSONSchema(value)) {
    return value.toJSONSchema();
  }
  return value;
}

function isRequiredObjectSchema(
  value: unknown,
): value is { type?: string; required?: string[] } {
  return !!(
    value &&
    typeof value === "object" &&
    "type" in value &&
    value.type === "object" &&
    "required" in value &&
    Array.isArray(value.required) &&
    value.required.length > 0
  );
}

export class OpenAPIVineJSHelper extends OpenAPIJsonHelper {
  constructor(...args: ConstructorParameters<typeof OpenAPIJsonHelper>) {
    const [first, ...rest] = args;
    super({ ...first, value: toJSONSchema(first.value) }, ...rest);
  }

  override isRequired(): boolean {
    if (isRequiredObjectSchema(this._schema)) {
      return true;
    }
    return super.isRequired();
  }
}

export class PostmanVineJSHelper extends PostmanJsonHelper {
  constructor(...args: ConstructorParameters<typeof PostmanJsonHelper>) {
    const [first, ...rest] = args;
    super({ ...first, value: toJSONSchema(first.value) }, ...rest);
  }

  override isRequired(): boolean {
    if (isRequiredObjectSchema(this._schema)) {
      return true;
    }
    return super.isRequired();
  }
}
