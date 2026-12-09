import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { verbSchema, type Verb } from "./verb.js";

/** Request parameters for creating a Story Link within a Story. */
export type CreateStoryLinkParams = {
  /** The unique ID of the Story defined as subject. */
  subjectId?: number;
  verb: Verb;
  /** The unique ID of the Story defined as object. */
  objectId?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createStoryLinkParamsSchema: Schema<CreateStoryLinkParams> = s.object<CreateStoryLinkParams>(
  {
    subjectId: s.optional(s.int()),
    verb: verbSchema,
    objectId: s.optional(s.int()),
    _keysMap: {
      subjectId: "subject_id",
      objectId: "object_id",
    },
  },
  { additionalProperties: s.json() },
);
