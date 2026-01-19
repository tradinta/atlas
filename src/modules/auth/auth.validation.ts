import { z } from 'zod';

export const register = z.object({
    body: z.object({
        email: z.string().email(),
        password: z.string().min(8),
        name: z.string().min(1),
    }),
});

export const login = z.object({
    body: z.object({
        email: z.string().email(),
        password: z.string(),
    }),
});
