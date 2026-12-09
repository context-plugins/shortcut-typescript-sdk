import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { verbSchema, type Verb } from "./verb.js";

export type CreateStoryLink = {
  verb: Verb;
  /** The ID of the subject Story. */
  subjectId: number;
  /** The ID of the object Story. */
  objectId: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createStoryLinkSchema: Schema<CreateStoryLink> = s.object<CreateStoryLink>(
  {
    verb: verbSchema,
    subjectId: s.int(),
    objectId: s.int(),
    _keysMap: {
      subjectId: "subject_id",
      objectId: "object_id",
    },
  },
  { additionalProperties: s.json() },
);
