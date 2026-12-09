import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The amount of detail included in each result item. "full" will include all descriptions and
 * comments and more fields on related items such as pull requests, branches and tasks. "slim" omits
 * larger fulltext fields such as descriptions and comments and only references related items by id.
 * The default is "full".
 */
export const DetailVariantZatlyh = {
  Full: "full",
  Slim: "slim",
} as const;
export type DetailVariantZatlyh =
  | (typeof DetailVariantZatlyh)[keyof typeof DetailVariantZatlyh]
  | (string & {});

export const detailVariantZatlyhSchema: EnumSchema<DetailVariantZatlyh> =
  s.enumOf<DetailVariantZatlyh>(DetailVariantZatlyh);
