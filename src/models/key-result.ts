import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { currentObservedValueSchema, type CurrentObservedValue } from "./current-observed-value.js";
import { currentTargetValueSchema, type CurrentTargetValue } from "./current-target-value.js";
import { initialObservedValueSchema, type InitialObservedValue } from "./initial-observed-value.js";
import { typeSchema, type Type } from "./type.js";

export type KeyResult = {
  /** The ID of the Key Result. */
  id: string;
  /** The name of the Key Result. */
  name: string;
  /** The Objective to which this Key Result belongs. */
  objectiveId: number;
  type: Type;
  initialObservedValue: InitialObservedValue;
  currentObservedValue: CurrentObservedValue;
  currentTargetValue: CurrentTargetValue;
  /** The integer percentage of progress toward completion of the Key Result. */
  progress: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const keyResultSchema: Schema<KeyResult> = s.object<KeyResult>(
  {
    id: s.string(),
    name: s.string(),
    objectiveId: s.int(),
    type: typeSchema,
    initialObservedValue: initialObservedValueSchema,
    currentObservedValue: currentObservedValueSchema,
    currentTargetValue: currentTargetValueSchema,
    progress: s.int(),
    _keysMap: {
      objectiveId: "objective_id",
      initialObservedValue: "initial_observed_value",
      currentObservedValue: "current_observed_value",
      currentTargetValue: "current_target_value",
    },
  },
  { additionalProperties: s.json() },
);
