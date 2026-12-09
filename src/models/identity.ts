import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** The Identity of the VCS user that authored the Commit. */
export type Identity = {
  /** A string description of this resource. */
  entityType: string;
  /** This is your login in VCS. */
  name: string | null;
  type: unknown;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const identitySchema: Schema<Identity> = s.object<Identity>(
  {
    entityType: s.string(),
    name: s.nullable(s.string()),
    type: s.unknown(),
    _keysMap: {
      entityType: "entity_type",
    },
  },
  { additionalProperties: s.json() },
);
