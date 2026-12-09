import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  objectiveSearchResultInternalSchema,
  objectiveSearchResultSchema,
  type ObjectiveSearchResult,
} from "./objective-search-result.js";

export type ApiV3SearchMilestonesResponse = {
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

const apiV3SearchMilestonesResponseProperties: s.Shape<ApiV3SearchMilestonesResponse> = {
  total: s.int(),
  data: s.array(s.lazy(() => objectiveSearchResultInternalSchema)),
  next: s.nullable(s.string()),
};

export const apiV3SearchMilestonesResponseInternalSchema: Schema<ApiV3SearchMilestonesResponse> =
  s.object<ApiV3SearchMilestonesResponse>(apiV3SearchMilestonesResponseProperties, {
    additionalProperties: s.json(),
  });

export const apiV3SearchMilestonesResponseSchema: Schema<ApiV3SearchMilestonesResponse> = s.lazySchema(() =>
  s.object<ApiV3SearchMilestonesResponse>(
    {
      ...apiV3SearchMilestonesResponseProperties,
      data: s.array(s.lazy(() => objectiveSearchResultSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
