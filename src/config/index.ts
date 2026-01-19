import dotenv from 'dotenv';
import { z } from 'zod';

dotenv.config();

const envSchema = z.object({
    NODE_ENV: z.enum(['development', 'production', 'test']).default('development'),
    PORT: z.string().default('3000'),
    DATABASE_URL: z.string(),
    REDIS_URL: z.string().default('redis://localhost:6379'),
    JWT_SECRET: z.string().min(10),
    JWT_ACCESS_EXPIRATION_MINUTES: z.string().default('30'),
    JWT_REFRESH_EXPIRATION_DAYS: z.string().default('30'),
});

const envVars = envSchema.safeParse(process.env);

if (!envVars.success) {
    console.error('Invalid environment variables:', envVars.error.format());
    throw new Error('Invalid environment variables');
}

export const config = {
    env: envVars.data.NODE_ENV,
    port: parseInt(envVars.data.PORT, 10),
    mongoose: {
        url: envVars.data.DATABASE_URL,
        options: {
            useCreateIndex: true,
            useNewUrlParser: true,
            useUnifiedTopology: true,
        },
    },
    redis: {
        url: envVars.data.REDIS_URL,
    },
    jwt: {
        secret: envVars.data.JWT_SECRET,
        accessExpirationMinutes: parseInt(envVars.data.JWT_ACCESS_EXPIRATION_MINUTES, 10),
        refreshExpirationDays: parseInt(envVars.data.JWT_REFRESH_EXPIRATION_DAYS, 10),
    },
};
