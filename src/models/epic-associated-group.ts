import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EpicAssociatedGroup = {
  /** The Group ID of the associated group. */
  groupId: string;
  /** The number of stories this Group owns in the Epic. */
  associatedStoriesCount?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const epicAssociatedGroupSchema: Schema<EpicAssociatedGroup> = s.object<EpicAssociatedGroup>(
  {
    groupId: s.string(),
    associatedStoriesCount: s.optional(s.int()),
    _keysMap: {
      groupId: "group_id",
      associatedStoriesCount: "associated_stories_count",
    },
  },
  { additionalProperties: s.json() },
);
