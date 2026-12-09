import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { initialObservedValueSchema, type InitialObservedValue } from "./initial-observed-value.js";
import { observedValueSchema, type ObservedValue } from "./observed-value.js";
import { targetValueSchema, type TargetValue } from "./target-value.js";

export type UpdateKeyResult = {
  /** The name of the Key Result. */
  name?: string;
  initialObservedValue?: InitialObservedValue;
  observedValue?: ObservedValue;
  targetValue?: TargetValue;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const updateKeyResultProperties: s.Shape<UpdateKeyResult> = {
  name: s.optional(s.string()),
  initialObservedValue: s.optional(s.lazy(() => initialObservedValueSchema)),
  observedValue: s.optional(s.lazy(() => observedValueSchema)),
  targetValue: s.optional(s.lazy(() => targetValueSchema)),
  _keysMap: {
    initialObservedValue: "initial_observed_value",
    observedValue: "observed_value",
    targetValue: "target_value",
  },
};

export const updateKeyResultInternalSchema: Schema<UpdateKeyResult> = s.object<UpdateKeyResult>(
  updateKeyResultProperties,
  { additionalProperties: s.json() },
);

export const updateKeyResultSchema: Schema<UpdateKeyResult> = s.lazySchema(() =>
  s.object<UpdateKeyResult>(
    {
      ...updateKeyResultProperties,
      name: s.optional(s.string().check(s.maxLength(1024))),
    },
    { additionalProperties: s.json() },
  ),
);
