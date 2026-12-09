import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { profileVariantDznijsSchema, type ProfileVariantDznijs } from "./profile-variant-dznijs.js";
import { state1Schema, type State1 } from "./state1.js";

/** Details about an individual user within the Workspace. */
export type Member = {
  /** The Member's role in the Workspace. */
  role: string;
  /** A string description of this resource. */
  entityType: string;
  /** True/false boolean indicating whether the Member has been disabled within the Workspace. */
  disabled: boolean;
  globalId: string;
  state: State1;
  /** The time/date the Member was last updated. */
  updatedAt: Date | null;
  /** Whether this member was created as a placeholder entity. */
  createdWithoutInvite: boolean;
  /** The Member's group ids */
  groupIds: string[];
  /** The Member's ID in Shortcut. */
  id: string;
  /** Only set for agents. The installation id associated with this agent. */
  installationId?: string;
  profile: ProfileVariantDznijs;
  /** The time/date the Member was created. */
  createdAt: Date | null;
  /** The id of the member that replaces this one when merged. */
  replacedBy?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const memberSchema: Schema<Member> = s.object<Member>(
  {
    role: s.string(),
    entityType: s.string(),
    disabled: s.boolean(),
    globalId: s.string(),
    state: state1Schema,
    updatedAt: s.nullable(s.dateTime()),
    createdWithoutInvite: s.boolean(),
    groupIds: s.array(s.string()),
    id: s.string(),
    installationId: s.optional(s.string()),
    profile: profileVariantDznijsSchema,
    createdAt: s.nullable(s.dateTime()),
    replacedBy: s.optional(s.string()),
    _keysMap: {
      entityType: "entity_type",
      globalId: "global_id",
      updatedAt: "updated_at",
      createdWithoutInvite: "created_without_invite",
      groupIds: "group_ids",
      installationId: "installation_id",
      createdAt: "created_at",
      replacedBy: "replaced_by",
    },
  },
  { additionalProperties: s.json() },
);
