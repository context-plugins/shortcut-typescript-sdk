import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StatsWithNumStories = {
  /** The total number of stories in this Project. */
  numStories: number;
  /** The total number of points in this Project. */
  numPoints: number;
  /** The total number of documents related to this Project */
  numRelatedDocuments: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const statsWithNumStoriesSchema: Schema<StatsWithNumStories> = s.object<StatsWithNumStories>(
  {
    numStories: s.int(),
    numPoints: s.int(),
    numRelatedDocuments: s.int(),
    _keysMap: {
      numStories: "num_stories",
      numPoints: "num_points",
      numRelatedDocuments: "num_related_documents",
    },
  },
  { additionalProperties: s.json() },
);
