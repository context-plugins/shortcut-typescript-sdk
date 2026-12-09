import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  storyContentsWithFileIdsWithNonNullableProjectIdInternalSchema,
  storyContentsWithFileIdsWithNonNullableProjectIdSchema,
  type StoryContentsWithFileIdsWithNonNullableProjectId,
} from "./story-contents-with-file-ids-with-non-nullable-project-id.js";

export type ApiV3EntityTemplatesRequest = {
  /** The name of the new entity template */
  name: string;
  /** The id of the user creating this template. */
  authorId?: string;
  storyContents: StoryContentsWithFileIdsWithNonNullableProjectId;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const apiV3EntityTemplatesRequestProperties: s.Shape<ApiV3EntityTemplatesRequest> = {
  name: s.string(),
  authorId: s.optional(s.string()),
  storyContents: storyContentsWithFileIdsWithNonNullableProjectIdInternalSchema,
  _keysMap: {
    authorId: "author_id",
    storyContents: "story_contents",
  },
};

export const apiV3EntityTemplatesRequestInternalSchema: Schema<ApiV3EntityTemplatesRequest> =
  s.object<ApiV3EntityTemplatesRequest>(apiV3EntityTemplatesRequestProperties, {
    additionalProperties: s.json(),
  });

export const apiV3EntityTemplatesRequestSchema: Schema<ApiV3EntityTemplatesRequest> = s.lazySchema(() =>
  s.object<ApiV3EntityTemplatesRequest>(
    {
      ...apiV3EntityTemplatesRequestProperties,
      name: s.string().check(s.minLength(1), s.maxLength(128)),
      storyContents: storyContentsWithFileIdsWithNonNullableProjectIdSchema,
    },
    { additionalProperties: s.json() },
  ),
);
