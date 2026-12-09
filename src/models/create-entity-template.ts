import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  storyContentsWithFileIdsWithNonNullableProjectIdInternalSchema,
  storyContentsWithFileIdsWithNonNullableProjectIdSchema,
  type StoryContentsWithFileIdsWithNonNullableProjectId,
} from "./story-contents-with-file-ids-with-non-nullable-project-id.js";

/** Request parameters for creating an entirely new entity template. */
export type CreateEntityTemplate = {
  /** The name of the new entity template */
  name: string;
  /** The id of the user creating this template. */
  authorId?: string;
  storyContents: StoryContentsWithFileIdsWithNonNullableProjectId;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const createEntityTemplateProperties: s.Shape<CreateEntityTemplate> = {
  name: s.string(),
  authorId: s.optional(s.string()),
  storyContents: storyContentsWithFileIdsWithNonNullableProjectIdInternalSchema,
  _keysMap: {
    authorId: "author_id",
    storyContents: "story_contents",
  },
};

export const createEntityTemplateInternalSchema: Schema<CreateEntityTemplate> =
  s.object<CreateEntityTemplate>(createEntityTemplateProperties, { additionalProperties: s.json() });

export const createEntityTemplateSchema: Schema<CreateEntityTemplate> = s.lazySchema(() =>
  s.object<CreateEntityTemplate>(
    {
      ...createEntityTemplateProperties,
      name: s.string().check(s.minLength(1), s.maxLength(128)),
      storyContents: storyContentsWithFileIdsWithNonNullableProjectIdSchema,
    },
    { additionalProperties: s.json() },
  ),
);
