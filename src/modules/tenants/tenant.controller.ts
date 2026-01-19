import { Request, Response } from 'express';
import httpStatus from 'http-status-codes';
import { asyncHandler } from '../../core/utils';
import * as tenantService from './tenant.service';
import { SuccessResponse } from '../../core/ApiResponse';

export const createTenant = asyncHandler(async (req: Request, res: Response) => {
    const tenant = await tenantService.createTenant(req.body);
    new SuccessResponse('Tenant created successfully', tenant).send(res);
});

export const getTenants = asyncHandler(async (req: Request, res: Response) => {
    const tenants = await tenantService.getTenants();
    new SuccessResponse('Tenants retrieved successfully', tenants).send(res);
});

export const getTenant = asyncHandler(async (req: Request, res: Response) => {
    const tenant = await tenantService.getTenantBySlug(req.params.slug);
    if (!tenant) {
        res.status(httpStatus.NOT_FOUND).send({ message: 'Tenant not found' });
        return;
    }
    new SuccessResponse('Tenant retrieved successfully', tenant).send(res);
});
