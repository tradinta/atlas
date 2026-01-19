import app from './app';
import { config } from './config';
import { logger } from './core/logger';
import { connectDB } from './infra/database';
import { connectRedis, redisClient } from './infra/redis';
import mongoose from 'mongoose';

let server: any;

const startServer = async () => {
    await connectDB();
    await connectRedis();

    server = app.listen(config.port, () => {
        logger.info(`Listening to port ${config.port}`);
    });
};

startServer();

const exitHandler = () => {
    if (server) {
        server.close(() => {
            logger.info('Server closed');
            process.exit(1);
        });
    } else {
        process.exit(1);
    }
};

const unexpectedErrorHandler = (error: Error) => {
    logger.error(error);
    exitHandler();
};

process.on('uncaughtException', unexpectedErrorHandler);
process.on('unhandledRejection', unexpectedErrorHandler);

process.on('SIGTERM', () => {
    logger.info('SIGTERM received');
    if (server) {
        server.close();
    }
    mongoose.connection.close(false);
    redisClient.quit();
});
