import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { displayIconSchema, type DisplayIcon } from "./display-icon.js";

export type ProfileVariantDznijs = {
  /** A string description of this resource. */
  entityType: string;
  /** A true/false boolean indicating whether the Member has been deactivated within Shortcut. */
  deactivated: boolean;
  /** If Two Factor Authentication is activated for this User. */
  twoFactorAuthActivated?: boolean;
  /** The Member's username within the Organization. */
  mentionName: string;
  /** The Member's name within the Organization. */
  name: string | null;
  /** Whether this profile is an Agent/Bot user. */
  isAgent?: boolean;
  /** This is the gravatar hash associated with email_address. */
  gravatarHash: string | null;
  /** The unique identifier of the profile. */
  id: string;
  displayIcon: DisplayIcon;
  /** A boolean indicating whether this profile is an owner at their associated organization. */
  isOwner: boolean;
  /** The primary email address of the Member with the Organization. */
  emailAddress: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const profileVariantDznijsSchema: Schema<ProfileVariantDznijs> = s.object<ProfileVariantDznijs>(
  {
    entityType: s.string(),
    deactivated: s.boolean(),
    twoFactorAuthActivated: s.optional(s.boolean()),
    mentionName: s.string(),
    name: s.nullable(s.string()),
    isAgent: s.optional(s.boolean()),
    gravatarHash: s.nullable(s.string()),
    id: s.string(),
    displayIcon: displayIconSchema,
    isOwner: s.boolean(),
    emailAddress: s.nullable(s.string()),
    _keysMap: {
      entityType: "entity_type",
      twoFactorAuthActivated: "two_factor_auth_activated",
      mentionName: "mention_name",
      isAgent: "is_agent",
      gravatarHash: "gravatar_hash",
      displayIcon: "display_icon",
      isOwner: "is_owner",
      emailAddress: "email_address",
    },
  },
  { additionalProperties: s.json() },
);
