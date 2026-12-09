import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  storyContentsVariantOkdkdjInternalSchema,
  storyContentsVariantOkdkdjSchema,
  type StoryContentsVariantOkdkdj,
} from "./story-contents-variant-okdkdj.js";

export type ApiV3EntityTemplatesResponse = {
  /** A string description of this resource. */
  entityType: string;
  /** The unique identifier for the entity template. */
  id: string;
  /** The time/date when the entity template was created. */
  createdAt: Date;
  /** The time/date when the entity template was last updated. */
  updatedAt: Date;
  /** The template's name. */
  name: string;
  /** The unique ID of the member who created the template. */
  authorId: string;
  /** The last time that someone created an entity using this template. */
  lastUsedAt: Date;
  storyContents: StoryContentsVariantOkdkdj;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const apiV3EntityTemplatesResponseProperties: s.Shape<ApiV3EntityTemplatesResponse> = {
  entityType: s.string(),
  id: s.string(),
  createdAt: s.dateTime(),
  updatedAt: s.dateTime(),
  name: s.string(),
  authorId: s.string(),
  lastUsedAt: s.dateTime(),
  storyContents: storyContentsVariantOkdkdjInternalSchema,
  _keysMap: {
    entityType: "entity_type",
    createdAt: "created_at",
    updatedAt: "updated_at",
    authorId: "author_id",
    lastUsedAt: "last_used_at",
    storyContents: "story_contents",
  },
};

export const apiV3EntityTemplatesResponseInternalSchema: Schema<ApiV3EntityTemplatesResponse> =
  s.object<ApiV3EntityTemplatesResponse>(apiV3EntityTemplatesResponseProperties, {
    additionalProperties: s.json(),
  });

export const apiV3EntityTemplatesResponseSchema: Schema<ApiV3EntityTemplatesResponse> = s.lazySchema(() =>
  s.object<ApiV3EntityTemplatesResponse>(
    {
      ...apiV3EntityTemplatesResponseProperties,
      storyContents: storyContentsVariantOkdkdjSchema,
    },
    { additionalProperties: s.json() },
  ),
);
