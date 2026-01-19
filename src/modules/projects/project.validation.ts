import { z } from 'zod';

export const createProject = z.object({
    body: z.object({
        name: z.string().min(1),
        description: z.string().optional(),
    }),
});

export const getProjects = z.object({
    query: z.object({
        page: z.string().optional(),
        limit: z.string().optional(),
    }),
});

export const updateProject = z.object({
    body: z.object({
        name: z.string().min(1).optional(),
        description: z.string().optional(),
        status: z.enum(['active', 'archived']).optional(),
    }),
});
