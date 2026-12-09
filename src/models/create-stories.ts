import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  createStoryParamsInternalSchema,
  createStoryParamsSchema,
  type CreateStoryParams,
} from "./create-story-params.js";

export type CreateStories = {
  /** An array of stories to be created. */
  stories: CreateStoryParams[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const createStoriesProperties: s.Shape<CreateStories> = {
  stories: s.array(s.lazy(() => createStoryParamsInternalSchema)),
};

export const createStoriesInternalSchema: Schema<CreateStories> = s.object<CreateStories>(
  createStoriesProperties,
  { additionalProperties: s.json() },
);

export const createStoriesSchema: Schema<CreateStories> = s.lazySchema(() =>
  s.object<CreateStories>(
    {
      ...createStoriesProperties,
      stories: s.array(s.lazy(() => createStoryParamsSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
