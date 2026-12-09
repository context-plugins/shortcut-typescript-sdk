import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { epicSlimInternalSchema, epicSlimSchema, type EpicSlim } from "./epic-slim.js";

export type ApiV3EpicsPaginatedResponse = {
  /** Array of Epic objects on the current page */
  data: EpicSlim[];
  /** The next page number if there are more results, or null for the last page */
  next: number | null;
  /** The total number of Epics matching the query over all pages */
  total: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const apiV3EpicsPaginatedResponseProperties: s.Shape<ApiV3EpicsPaginatedResponse> = {
  data: s.array(s.lazy(() => epicSlimInternalSchema)),
  next: s.nullable(s.int()),
  total: s.int(),
};

export const apiV3EpicsPaginatedResponseInternalSchema: Schema<ApiV3EpicsPaginatedResponse> =
  s.object<ApiV3EpicsPaginatedResponse>(apiV3EpicsPaginatedResponseProperties, {
    additionalProperties: s.json(),
  });

export const apiV3EpicsPaginatedResponseSchema: Schema<ApiV3EpicsPaginatedResponse> = s.lazySchema(() =>
  s.object<ApiV3EpicsPaginatedResponse>(
    {
      ...apiV3EpicsPaginatedResponseProperties,
      data: s.array(s.lazy(() => epicSlimSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
