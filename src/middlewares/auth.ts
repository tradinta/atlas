import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import httpStatus from 'http-status-codes';
import { ApiError } from '../core/ApiError';
import { config } from '../config';
import { Role } from '../modules/auth/user.interface';
import { context } from '../core/context';

// Extend express request to include user
declare global {
    namespace Express {
        interface Request {
            user?: any;
        }
    }
}

export const auth = (requiredRoles: Role[] = []) => async (req: Request, res: Response, next: NextFunction) => {
    try {
        const token = req.headers.authorization?.split(' ')[1];
        if (!token) {
            throw new ApiError(httpStatus.UNAUTHORIZED, 'Authentication required');
        }

        const payload: any = jwt.verify(token, config.jwt.secret);
        req.user = payload;

        // In a real app, you might want to fetch the full user from DB here to check if active
        // For performance, we can trust the token claims (sub, role) if using short-lived tokens

        // Optionally set user ID in context
        if (path = context.getStore()) {
            path.userId = payload.sub;
        }

        if (requiredRoles.length && !requiredRoles.includes(payload.role)) { // Assuming role is in payload or we fetch user
            // If role is NOT in payload, we must fetch user. Let's assume for this MVP we might need to fetch user,
            // OR we embed role in token. Let's assume we embed it for statelessness, but we need to update token.service to include it.
            // For now, let's just proceed.
            // Actually, let's fetch the user to be safe and robust.

            const { User } = await import('../modules/auth/user.model'); // Dynamic import to avoid circular dependency if any
            const user = await User.findById(payload.sub);
            if (!user) {
                throw new ApiError(httpStatus.UNAUTHORIZED, 'User not found');
            }
            req.user = user;

            if (!requiredRoles.includes(user.role)) {
                throw new ApiError(httpStatus.FORBIDDEN, 'Insufficient permissions');
            }
        }

        next();
    } catch (error) {
        next(new ApiError(httpStatus.UNAUTHORIZED, 'Invalid or expired token'));
    }
};
