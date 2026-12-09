import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { docSlimSchema, type DocSlim } from "./doc-slim.js";

export type ApiV3SearchDocumentsResponse = {
  /**
   * The total number of matches for the search query. The first 1000 matches can be paged through
   * via the API.
   */
  total: number;
  /** A list of document search results. */
  data: DocSlim[];
  /** The URL path and query string for the next page of search results. */
  next: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const apiV3SearchDocumentsResponseSchema: Schema<ApiV3SearchDocumentsResponse> =
  s.object<ApiV3SearchDocumentsResponse>(
    {
      total: s.int(),
      data: s.array(s.lazy(() => docSlimSchema)),
      next: s.nullable(s.string()),
    },
    { additionalProperties: s.json() },
  );
