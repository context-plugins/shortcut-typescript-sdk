import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SyncedItemVariantUiqajt = {
  /** The id used to reference an external entity. */
  externalId: string;
  /** The url to the external entity. */
  url: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const syncedItemVariantUiqajtSchema: Schema<SyncedItemVariantUiqajt> =
  s.object<SyncedItemVariantUiqajt>(
    {
      externalId: s.string(),
      url: s.string(),
      _keysMap: {
        externalId: "external_id",
      },
    },
    { additionalProperties: s.json() },
  );
