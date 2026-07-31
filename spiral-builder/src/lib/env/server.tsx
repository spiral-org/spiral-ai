import z from "zod";

export const serverEnvSchema = z.object({
  NEXT_PUBLIC_DOCS_LINK: z.string().default("http://localhost:4000"),
});

export default serverEnvSchema.parse({
  NEXT_PUBLIC_DOCS_LINK: process.env.NEXT_PUBLIC_DOCS_LINK,
});
