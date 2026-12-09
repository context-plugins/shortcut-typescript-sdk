import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  storyContentsWithFileIdsInternalSchema,
  storyContentsWithFileIdsSchema,
  type StoryContentsWithFileIds,
} from "./story-contents-with-file-ids.js";

export type ApiV3EntityTemplatesRequestUpdateEntityTemplate = {
  /** The updated template name. */
  name?: string;
  storyContents?: StoryContentsWithFileIds;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const apiV3EntityTemplatesRequestUpdateEntityTemplateProperties: s.Shape<ApiV3EntityTemplatesRequestUpdateEntityTemplate> =
  {
    name: s.optional(s.string()),
    storyContents: s.optional(s.lazy(() => storyContentsWithFileIdsInternalSchema)),
    _keysMap: {
      storyContents: "story_contents",
    },
  };

export const apiV3EntityTemplatesRequestUpdateEntityTemplateInternalSchema: Schema<ApiV3EntityTemplatesRequestUpdateEntityTemplate> =
  s.object<ApiV3EntityTemplatesRequestUpdateEntityTemplate>(
    apiV3EntityTemplatesRequestUpdateEntityTemplateProperties,
    { additionalProperties: s.json() },
  );

export const apiV3EntityTemplatesRequestUpdateEntityTemplateSchema: Schema<ApiV3EntityTemplatesRequestUpdateEntityTemplate> =
  s.lazySchema(() =>
    s.object<ApiV3EntityTemplatesRequestUpdateEntityTemplate>(
      {
        ...apiV3EntityTemplatesRequestUpdateEntityTemplateProperties,
        name: s.optional(s.string().check(s.minLength(1), s.maxLength(128))),
        storyContents: s.optional(s.lazy(() => storyContentsWithFileIdsSchema)),
      },
      { additionalProperties: s.json() },
    ),
  );
