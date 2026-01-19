import { Tenant } from './tenant.model';
import { ITenant } from './tenant.interface';
import { ApiError } from '../../core/ApiError';
import httpStatus from 'http-status-codes';

export const createTenant = async (tenantBody: Partial<ITenant>): Promise<ITenant> => {
    if (await Tenant.findOne({ slug: tenantBody.slug })) {
        throw new ApiError(httpStatus.BAD_REQUEST, 'Tenant already exists');
    }
    return Tenant.create(tenantBody);
};

export const getTenants = async (): Promise<ITenant[]> => {
    return Tenant.find();
};

export const getTenantBySlug = async (slug: string): Promise<ITenant | null> => {
    return Tenant.findOne({ slug });
};
