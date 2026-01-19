import mongoose from 'mongoose';
import { config } from '../config';
import { logger } from '../core/logger';

export const connectDB = async (): Promise<void> => {
    try {
        mongoose.set('strictQuery', false);
        logger.info('Connecting to MongoDB...');
        await mongoose.connect(config.mongoose.url, config.mongoose.options as mongoose.ConnectOptions);
        logger.info('Connected to MongoDB');
    } catch (error) {
        logger.error('Could not connect to MongoDB', error);
        process.exit(1);
    }
};
