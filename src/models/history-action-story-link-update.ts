import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  changesHistoryActionStoryLinkUpdateSchema,
  type ChangesHistoryActionStoryLinkUpdate,
} from "./changes-history-action-story-link-update.js";
import { verb1Schema, type Verb1 } from "./verb1.js";

/** An action representing a Story Link being updated. */
export type HistoryActionStoryLinkUpdate = {
  /** The ID of the entity referenced. */
  id: number;
  /** The type of entity referenced. */
  entityType: string;
  /** The action of the entity referenced. @default "update" */
  action?: "update";
  verb: Verb1;
  /** The Story ID of the subject Story. */
  subjectId: number;
  /** The Story ID of the object Story. */
  objectId: number;
  changes: ChangesHistoryActionStoryLinkUpdate;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const historyActionStoryLinkUpdateSchema: Schema<HistoryActionStoryLinkUpdate> =
  s.object<HistoryActionStoryLinkUpdate>(
    {
      id: s.int(),
      entityType: s.string(),
      action: s.defaulted(s.literal("update"), "update"),
      verb: verb1Schema,
      subjectId: s.int(),
      objectId: s.int(),
      changes: changesHistoryActionStoryLinkUpdateSchema,
      _keysMap: {
        entityType: "entity_type",
        subjectId: "subject_id",
        objectId: "object_id",
      },
    },
    { additionalProperties: s.json() },
  );
