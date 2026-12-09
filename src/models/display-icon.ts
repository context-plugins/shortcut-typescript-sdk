import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DisplayIcon = {
  /** A string description of this resource. */
  entityType: string;
  /** The unique ID of the Icon. */
  id: string;
  /** The time/date that the Icon was created. */
  createdAt: Date;
  /** The time/date that the Icon was updated. */
  updatedAt: Date;
  /** The URL of the Icon. */
  url: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const displayIconSchema: Schema<DisplayIcon> = s.object<DisplayIcon>(
  {
    entityType: s.string(),
    id: s.string(),
    createdAt: s.dateTime(),
    updatedAt: s.dateTime(),
    url: s.string(),
    _keysMap: {
      entityType: "entity_type",
      createdAt: "created_at",
      updatedAt: "updated_at",
    },
  },
  { additionalProperties: s.json() },
);
