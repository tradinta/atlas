import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import httpStatus from 'http-status-codes';
import { config } from './config';
import { errorConverter, errorHandler } from './middlewares/error';
import { ApiError } from './core/ApiError';
import routes from './routes';

const app = express();

// Security HTTP headers
app.use(helmet());

// Enable CORS
app.use(cors());

// Parse JSON request body
app.use(express.json());

// Parse urlencoded request body
app.use(express.urlencoded({ extended: true }));

// API routes
app.use('/v1', routes);

// Send 404 error for any unknown api request
app.use((req, res, next) => {
    next(new ApiError(httpStatus.NOT_FOUND, 'Not found'));
});

// Convert error to ApiError, if needed
app.use(errorConverter);

// Handle error
app.use(errorHandler);

export default app;
