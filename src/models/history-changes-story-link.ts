import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { objectIdSchema, type ObjectId } from "./object-id.js";
import { subjectIdSchema, type SubjectId } from "./subject-id.js";
import { verbWithOldSchema, type VerbWithOld } from "./verb-with-old.js";

/** The changes that have occurred as a result of the action. */
export type HistoryChangesStoryLink = {
  verb?: VerbWithOld;
  objectId?: ObjectId;
  subjectId?: SubjectId;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const historyChangesStoryLinkSchema: Schema<HistoryChangesStoryLink> =
  s.object<HistoryChangesStoryLink>(
    {
      verb: s.optional(s.lazy(() => verbWithOldSchema)),
      objectId: s.optional(s.lazy(() => objectIdSchema)),
      subjectId: s.optional(s.lazy(() => subjectIdSchema)),
      _keysMap: {
        objectId: "object_id",
        subjectId: "subject_id",
      },
    },
    { additionalProperties: s.json() },
  );
