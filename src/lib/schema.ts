import { z } from "astro/zod";

// The content editor can save an empty optional field as "" or null instead of leaving it out.
export const blankAsMissing = <T extends z.ZodType>(schema: T) =>
  z.preprocess((value) => (value === "" || value === null ? undefined : value), schema);
