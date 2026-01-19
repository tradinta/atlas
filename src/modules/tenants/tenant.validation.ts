import { z } from 'zod';

export const createTenantSchema = z.object({
    body: z.object({
        name: z.string().min(1),
        slug: z.string().min(1).regex(/^[a-z0-9-]+$/, 'Slug must only contain lowercase letters, numbers, and hyphens'),
    }),
});
