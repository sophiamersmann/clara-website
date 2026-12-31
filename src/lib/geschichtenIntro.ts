import { z } from "astro/zod";
import { blankAsMissing } from "./schema";
import { frontmatter, Content } from "../../content/queere-geschichten.md";

const schema = z.object({
  title: z.string(),
  subtitle: blankAsMissing(z.string().optional()),
  editors: z.string(),
  cover: blankAsMissing(z.string().optional()),
  coverAlt: z.string(),
  link: z.url(),
  linkText: z.string(),
});

const result = schema.safeParse(frontmatter);
if (!result.success) {
  throw new Error(`content/queere-geschichten.md is invalid\n${z.prettifyError(result.error)}`);
}

export const intro = result.data;
export { Content as IntroText };
