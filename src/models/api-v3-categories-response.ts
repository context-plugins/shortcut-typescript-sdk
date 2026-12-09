import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ApiV3CategoriesResponse = {
  /** A true/false boolean indicating if the Category has been archived. */
  archived: boolean;
  /** A string description of this resource. */
  entityType: string;
  /** The hex color to be displayed with the Category (for example, "#ff0000"). */
  color: string | null;
  /** The name of the Category. */
  name: string;
  /** The Global ID of the Category. */
  globalId: string;
  /**
   * The type of entity this Category is associated with; currently Milestone or Objective is the
   * only type of Category.
   */
  type: string;
  /** The time/date that the Category was updated. */
  updatedAt: Date;
  /**
   * This field can be set to another unique ID. In the case that the Category has been imported
   * from another tool, the ID in the other tool can be indicated here.
   */
  externalId: string | null;
  /** The unique ID of the Category. */
  id: number;
  /** The time/date that the Category was created. */
  createdAt: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const apiV3CategoriesResponseProperties: s.Shape<ApiV3CategoriesResponse> = {
  archived: s.boolean(),
  entityType: s.string(),
  color: s.nullable(s.string()),
  name: s.string(),
  globalId: s.string(),
  type: s.string(),
  updatedAt: s.dateTime(),
  externalId: s.nullable(s.string()),
  id: s.int(),
  createdAt: s.dateTime(),
  _keysMap: {
    entityType: "entity_type",
    globalId: "global_id",
    updatedAt: "updated_at",
    externalId: "external_id",
    createdAt: "created_at",
  },
};

export const apiV3CategoriesResponseInternalSchema: Schema<ApiV3CategoriesResponse> =
  s.object<ApiV3CategoriesResponse>(apiV3CategoriesResponseProperties, { additionalProperties: s.json() });

export const apiV3CategoriesResponseSchema: Schema<ApiV3CategoriesResponse> = s.lazySchema(() =>
  s.object<ApiV3CategoriesResponse>(
    {
      ...apiV3CategoriesResponseProperties,
      color: s.nullable(s.string().check(s.minLength(1), s.pattern("^#[a-fA-F0-9]{6}$"))),
    },
    { additionalProperties: s.json() },
  ),
);
