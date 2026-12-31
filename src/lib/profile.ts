import { z } from "astro/zod";
import { blankAsMissing } from "./schema";
import raw from "../../content/profile.json";

const schema = z.object({
  name: z.string(),
  lede: z.string(),
  photo: blankAsMissing(z.string().optional()),
  photoAlt: blankAsMissing(z.string().optional()),
  contact: z.object({
    email: z.email(),
    mastodon: blankAsMissing(z.url().optional()),
    address: z.array(z.string()).min(1),
  }),
});

export type Profile = z.infer<typeof schema>;

const result = schema.safeParse(raw);
if (!result.success) {
  throw new Error(`content/profile.json is invalid\n${z.prettifyError(result.error)}`);
}

export const profile: Profile = result.data;
