import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdateStoryComment = {
  /** The updated comment text. */
  text: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const updateStoryCommentProperties: s.Shape<UpdateStoryComment> = {
  text: s.string(),
};

export const updateStoryCommentInternalSchema: Schema<UpdateStoryComment> = s.object<UpdateStoryComment>(
  updateStoryCommentProperties,
  { additionalProperties: s.json() },
);

export const updateStoryCommentSchema: Schema<UpdateStoryComment> = s.lazySchema(() =>
  s.object<UpdateStoryComment>(
    {
      ...updateStoryCommentProperties,
      text: s.string().check(s.maxLength(100000)),
    },
    { additionalProperties: s.json() },
  ),
);
