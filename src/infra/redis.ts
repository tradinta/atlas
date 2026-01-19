import { createClient } from 'redis';
import { config } from '../config';
import { logger } from '../core/logger';

export const redisClient = createClient({
    url: config.redis.url,
});

redisClient.on('error', (err) => logger.error('Redis Client Error', err));
redisClient.on('connect', () => logger.info('Connected to Redis'));

export const connectRedis = async (): Promise<void> => {
    try {
        await redisClient.connect();
    } catch (error) {
        logger.error('Could not connect to Redis', error);
    }
};
