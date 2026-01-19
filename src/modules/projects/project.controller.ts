import { Request, Response } from 'express';
import httpStatus from 'http-status-codes';
import { asyncHandler } from '../../core/utils';
import * as projectService from './project.service';
import { context } from '../../core/context';
import { ApiError } from '../../core/ApiError';
import { SuccessResponse } from '../../core/ApiResponse';

export const createProject = asyncHandler(async (req: Request, res: Response) => {
    const tenantId = context.getTenantId();
    if (!tenantId) {
        throw new ApiError(httpStatus.BAD_REQUEST, 'Tenant ID is required');
    }
    const project = await projectService.createProject({ ...req.body, tenantId });
    new SuccessResponse('Project created successfully', project).send(res);
});

export const getProjects = asyncHandler(async (req: Request, res: Response) => {
    const tenantId = context.getTenantId();
    if (!tenantId) {
        throw new ApiError(httpStatus.BAD_REQUEST, 'Tenant ID is required');
    }
    const page = req.query.page ? parseInt(req.query.page as string, 10) : 1;
    const limit = req.query.limit ? parseInt(req.query.limit as string, 10) : 10;

    const projects = await projectService.getProjects(tenantId, page, limit);
    new SuccessResponse('Projects retrieved successfully', projects).send(res);
});

export const getProject = asyncHandler(async (req: Request, res: Response) => {
    const tenantId = context.getTenantId();
    if (!tenantId) {
        throw new ApiError(httpStatus.BAD_REQUEST, 'Tenant ID is required');
    }
    const project = await projectService.getProjectById(req.params.projectId, tenantId);
    if (!project) {
        throw new ApiError(httpStatus.NOT_FOUND, 'Project not found');
    }
    new SuccessResponse('Project retrieved successfully', project).send(res);
});

export const updateProject = asyncHandler(async (req: Request, res: Response) => {
    const tenantId = context.getTenantId();
    if (!tenantId) {
        throw new ApiError(httpStatus.BAD_REQUEST, 'Tenant ID is required');
    }
    const project = await projectService.updateProject(req.params.projectId, tenantId, req.body);
    new SuccessResponse('Project updated successfully', project).send(res);
});

export const deleteProject = asyncHandler(async (req: Request, res: Response) => {
    const tenantId = context.getTenantId();
    if (!tenantId) {
        throw new ApiError(httpStatus.BAD_REQUEST, 'Tenant ID is required');
    }
    await projectService.deleteProject(req.params.projectId, tenantId);
    res.status(httpStatus.NO_CONTENT).send();
});
