import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MemberInfoOrganization2 = {
  id: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const memberInfoOrganization2Schema: Schema<MemberInfoOrganization2> =
  s.object<MemberInfoOrganization2>(
    {
      id: s.string(),
    },
    { additionalProperties: s.json() },
  );
