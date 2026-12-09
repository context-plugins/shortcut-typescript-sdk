import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteStories = {
  /** An array of IDs of Stories to delete. */
  storyIds: number[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const deleteStoriesProperties: s.Shape<DeleteStories> = {
  storyIds: s.array(s.int()),
  _keysMap: {
    storyIds: "story_ids",
  },
};

export const deleteStoriesInternalSchema: Schema<DeleteStories> = s.object<DeleteStories>(
  deleteStoriesProperties,
  { additionalProperties: s.json() },
);

export const deleteStoriesSchema: Schema<DeleteStories> = s.lazySchema(() =>
  s.object<DeleteStories>(
    {
      ...deleteStoriesProperties,
      storyIds: s.array(s.int()).check(s.uniqueItems()),
    },
    { additionalProperties: s.json() },
  ),
);
