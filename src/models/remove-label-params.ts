import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Request parameters for removing a Label from a Shortcut Story. */
export type RemoveLabelParams = {
  /** The name of the new Label to remove. */
  name: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const removeLabelParamsProperties: s.Shape<RemoveLabelParams> = {
  name: s.string(),
};

export const removeLabelParamsInternalSchema: Schema<RemoveLabelParams> = s.object<RemoveLabelParams>(
  removeLabelParamsProperties,
  { additionalProperties: s.json() },
);

export const removeLabelParamsSchema: Schema<RemoveLabelParams> = s.lazySchema(() =>
  s.object<RemoveLabelParams>(
    {
      ...removeLabelParamsProperties,
      name: s.string().check(s.minLength(1), s.maxLength(128)),
    },
    { additionalProperties: s.json() },
  ),
);
