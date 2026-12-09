import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { type4Schema, type Type4 } from "./type4.js";
import { idSchema, type Id } from "./unions/id.js";

/** A references to a Story Workflow State. */
export type HistoryReferenceWorkflowState = {
  /** The ID of the entity referenced. */
  id: Id;
  /** The type of entity referenced. */
  entityType: string;
  type: Type4;
  /** The name of the entity referenced. */
  name: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const historyReferenceWorkflowStateSchema: Schema<HistoryReferenceWorkflowState> =
  s.object<HistoryReferenceWorkflowState>(
    {
      id: idSchema,
      entityType: s.string(),
      type: type4Schema,
      name: s.string(),
      _keysMap: {
        entityType: "entity_type",
      },
    },
    { additionalProperties: s.json() },
  );
