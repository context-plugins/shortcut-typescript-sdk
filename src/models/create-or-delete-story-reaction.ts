import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateOrDeleteStoryReaction = {
  /** The emoji short-code to add / remove. E.g. `:thumbsup::skin-tone-4:`. */
  emoji: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createOrDeleteStoryReactionSchema: Schema<CreateOrDeleteStoryReaction> =
  s.object<CreateOrDeleteStoryReaction>(
    {
      emoji: s.string(),
    },
    { additionalProperties: s.json() },
  );
