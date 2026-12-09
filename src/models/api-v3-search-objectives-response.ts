import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  objectiveSearchResultInternalSchema,
  objectiveSearchResultSchema,
  type ObjectiveSearchResult,
} from "./objective-search-result.js";

export type ApiV3SearchObjectivesResponse = {
  /**
   * The total number of matches for the search query. The first 1000 matches can be paged through
   * via the API.
   */
  total: number;
  /** A list of search results. */
  data: ObjectiveSearchResult[];
  /** The URL path and query string for the next page of search results. */
  next: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const apiV3SearchObjectivesResponseProperties: s.Shape<ApiV3SearchObjectivesResponse> = {
  total: s.int(),
  data: s.array(s.lazy(() => objectiveSearchResultInternalSchema)),
  next: s.nullable(s.string()),
};

export const apiV3SearchObjectivesResponseInternalSchema: Schema<ApiV3SearchObjectivesResponse> =
  s.object<ApiV3SearchObjectivesResponse>(apiV3SearchObjectivesResponseProperties, {
    additionalProperties: s.json(),
  });

export const apiV3SearchObjectivesResponseSchema: Schema<ApiV3SearchObjectivesResponse> = s.lazySchema(() =>
  s.object<ApiV3SearchObjectivesResponse>(
    {
      ...apiV3SearchObjectivesResponseProperties,
      data: s.array(s.lazy(() => objectiveSearchResultSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
