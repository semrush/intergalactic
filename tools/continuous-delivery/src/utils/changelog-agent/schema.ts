import { z } from 'zod';

export const ChangelogSchema = z.object({
  components: z.record(
    z.string().regex(/^@semcore\/[a-z0-9-]+$/),
    z.object({
      incrementType: z.enum(['major', 'minor', 'patch']),
      changelog: z
        .array(
          z.object({
            label: z.enum(['Added', 'Changed', 'Fixed', 'BREAK']),
            description: z.string().min(1),
          }),
        )
        .min(1),
    }),
  ),
  notes: z
    .string()
    .describe('Notes for the human reviewer: uncertain decisions, skipped commits, things to double-check. Markdown.'),
});

export type ChangelogResponse = z.infer<typeof ChangelogSchema>;

export const changelogJsonSchema = JSON.stringify(z.toJSONSchema(ChangelogSchema));
