import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusSchema, type Status } from "./status.js";

export type ApiV3ObjectivesHealthResponse = {
  /** A string description of this resource. */
  entityType: string;
  /** The ID of the permission who created or updated the Health record. */
  authorId?: string;
  /** The ID of the Epic associated with this Health record. */
  epicId?: number;
  /** The ID of the Objective associated with this Health record. */
  objectiveId?: number;
  /** The time that the Health record was updated. */
  updatedAt?: Date;
  status: Status;
  /** The unique ID of the Health record. */
  id: string | null;
  /** The time that the Health record was created. */
  createdAt?: Date;
  /** The text of the Health record. */
  text?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const apiV3ObjectivesHealthResponseSchema: Schema<ApiV3ObjectivesHealthResponse> =
  s.object<ApiV3ObjectivesHealthResponse>(
    {
      entityType: s.string(),
      authorId: s.optional(s.string()),
      epicId: s.optional(s.int()),
      objectiveId: s.optional(s.int()),
      updatedAt: s.optional(s.dateTime()),
      status: statusSchema,
      id: s.nullable(s.string()),
      createdAt: s.optional(s.dateTime()),
      text: s.optional(s.string()),
      _keysMap: {
        entityType: "entity_type",
        authorId: "author_id",
        epicId: "epic_id",
        objectiveId: "objective_id",
        updatedAt: "updated_at",
        createdAt: "created_at",
      },
    },
    { additionalProperties: s.json() },
  );
