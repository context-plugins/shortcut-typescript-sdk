import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  storySearchResultInternalSchema,
  storySearchResultSchema,
  type StorySearchResult,
} from "./story-search-result.js";

export type ApiV3SearchStoriesResponse = {
  /**
   * The total number of matches for the search query. The first 1000 matches can be paged through
   * via the API.
   */
  total: number;
  /** A list of search results. */
  data: StorySearchResult[];
  /** The URL path and query string for the next page of search results. */
  next: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const apiV3SearchStoriesResponseProperties: s.Shape<ApiV3SearchStoriesResponse> = {
  total: s.int(),
  data: s.array(s.lazy(() => storySearchResultInternalSchema)),
  next: s.nullable(s.string()),
};

export const apiV3SearchStoriesResponseInternalSchema: Schema<ApiV3SearchStoriesResponse> =
  s.object<ApiV3SearchStoriesResponse>(apiV3SearchStoriesResponseProperties, {
    additionalProperties: s.json(),
  });

export const apiV3SearchStoriesResponseSchema: Schema<ApiV3SearchStoriesResponse> = s.lazySchema(() =>
  s.object<ApiV3SearchStoriesResponse>(
    {
      ...apiV3SearchStoriesResponseProperties,
      data: s.array(s.lazy(() => storySearchResultSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
