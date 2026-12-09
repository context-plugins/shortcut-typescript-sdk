import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { verbSchema, type Verb } from "./verb.js";

export type UpdateStoryLink = {
  verb?: Verb;
  /** The ID of the subject Story. */
  subjectId?: number;
  /** The ID of the object Story. */
  objectId?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateStoryLinkSchema: Schema<UpdateStoryLink> = s.object<UpdateStoryLink>(
  {
    verb: s.optional(s.lazy(() => verbSchema)),
    subjectId: s.optional(s.int()),
    objectId: s.optional(s.int()),
    _keysMap: {
      subjectId: "subject_id",
      objectId: "object_id",
    },
  },
  { additionalProperties: s.json() },
);
