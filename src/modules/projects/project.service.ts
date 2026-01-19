import { Project } from './project.model';
import { IProject } from './project.interface';
import { ApiError } from '../../core/ApiError';
import httpStatus from 'http-status-codes';
import { redisClient } from '../../infra/redis';

export const createProject = async (projectBody: Partial<IProject>): Promise<IProject> => {
    return Project.create(projectBody);
};

export const getProjects = async (tenantId: string, page = 1, limit = 10): Promise<IProject[]> => {
    const cacheKey = `projects:${tenantId}:${page}:${limit}`;
    const cachedProjects = await redisClient.get(cacheKey);

    if (cachedProjects) {
        return JSON.parse(cachedProjects);
    }

    // Basic pagination
    const skip = (page - 1) * limit;
    const projects = await Project.find({ tenantId })
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit);

    await redisClient.setEx(cacheKey, 60 * 5, JSON.stringify(projects)); // Cache for 5 mins
    return projects;
};

export const getProjectById = async (id: string, tenantId: string): Promise<IProject | null> => {
    return Project.findOne({ _id: id, tenantId });
};

export const updateProject = async (id: string, tenantId: string, updateBody: Partial<IProject>): Promise<IProject | null> => {
    const project = await getProjectById(id, tenantId);
    if (!project) {
        throw new ApiError(httpStatus.NOT_FOUND, 'Project not found');
    }
    Object.assign(project, updateBody);
    await project.save();
    return project;
};

export const deleteProject = async (id: string, tenantId: string): Promise<void> => {
    const project = await getProjectById(id, tenantId);
    if (!project) {
        throw new ApiError(httpStatus.NOT_FOUND, 'Project not found');
    }
    await project.deleteOne();
};
