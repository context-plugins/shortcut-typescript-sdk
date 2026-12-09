import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdateCustomFieldEnumValue = {
  /** The unique ID of an existing EnumValue within the CustomField's domain. */
  id?: string;
  /** A string value within the domain of this Custom Field. */
  value?: string;
  colorKey?: unknown;
  /**
   * Whether this EnumValue is enabled for its CustomField or not. Leaving this key out of the
   * request leaves the current enabled state untouched.
   */
  enabled?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const updateCustomFieldEnumValueProperties: s.Shape<UpdateCustomFieldEnumValue> = {
  id: s.optional(s.string()),
  value: s.optional(s.string()),
  colorKey: s.optional(s.unknown()),
  enabled: s.optional(s.boolean()),
  _keysMap: {
    colorKey: "color_key",
  },
};

export const updateCustomFieldEnumValueInternalSchema: Schema<UpdateCustomFieldEnumValue> =
  s.object<UpdateCustomFieldEnumValue>(updateCustomFieldEnumValueProperties, {
    additionalProperties: s.json(),
  });

export const updateCustomFieldEnumValueSchema: Schema<UpdateCustomFieldEnumValue> = s.lazySchema(() =>
  s.object<UpdateCustomFieldEnumValue>(
    {
      ...updateCustomFieldEnumValueProperties,
      value: s.optional(s.string().check(s.minLength(1), s.maxLength(63))),
    },
    { additionalProperties: s.json() },
  ),
);
