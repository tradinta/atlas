import { Request, Response, NextFunction } from 'express';
import { context } from '../core/context';
import { ApiError } from '../core/ApiError';
import httpStatus from 'http-status-codes';

export const tenantMiddleware = (req: Request, res: Response, next: NextFunction) => {
    const tenantId = req.headers['x-tenant-id'] as string;

    if (!tenantId) {
        // In a real app, this might be optional for some public routes
        // But for this platform, we enforce tenant context for now or allow bypass for specific routes
        // For now, let's just initialize the context empty if not present, but we might enforce it later
    }

    // Wrap the rest of the request in the context
    context.run({ tenantId }, () => {
        next();
    });
};

export const requireTenant = (req: Request, res: Response, next: NextFunction) => {
    const tenantId = context.getTenantId();
    if (!tenantId) {
        throw new ApiError(httpStatus.BAD_REQUEST, 'Tenant ID header (x-tenant-id) is required');
    }
    next();
};
