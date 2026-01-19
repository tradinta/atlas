import { Request, Response } from 'express';
import httpStatus from 'http-status-codes';
import { asyncHandler } from '../../core/utils';
import * as authService from './auth.service';
import * as tokenService from './token.service';
import { context } from '../../core/context';
import { ApiError } from '../../core/ApiError';
import { SuccessResponse } from '../../core/ApiResponse';

export const register = asyncHandler(async (req: Request, res: Response) => {
    const tenantId = context.getTenantId();
    if (!tenantId) {
        throw new ApiError(httpStatus.BAD_REQUEST, 'Tenant ID is required for registration');
    }
    const user = await authService.register({ ...req.body, tenantId });
    const tokens = await tokenService.generateAuthTokens(user);
    new SuccessResponse('Registered successfully', { user, tokens }).send(res);
});

export const login = asyncHandler(async (req: Request, res: Response) => {
    const { email, password } = req.body;
    const tenantId = context.getTenantId();
    if (!tenantId) {
        throw new ApiError(httpStatus.BAD_REQUEST, 'Tenant ID is required for login');
    }
    const user = await authService.loginUserWithEmailAndPassword(email, password, tenantId);
    const tokens = await tokenService.generateAuthTokens(user);
    new SuccessResponse('Logged in successfully', { user, tokens }).send(res);
});
