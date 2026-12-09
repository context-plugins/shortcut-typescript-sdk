import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The user state, one of partial, full, disabled, or imported. A partial user is disabled, has no
 * means to log in, and is not an import user. A full user is enabled and has a means to log in. A
 * disabled user is disabled and has a means to log in. An import user is disabled, has no means to
 * log in, and is marked as an import user.
 */
export const State1 = {
  Partial: "partial",
  Full: "full",
  Disabled: "disabled",
  Imported: "imported",
} as const;
export type State1 = (typeof State1)[keyof typeof State1] | (string & {});

export const state1Schema: EnumSchema<State1> = s.enumOf<State1>(State1);
