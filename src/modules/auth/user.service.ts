import httpStatus from 'http-status-codes';
import { User } from './user.model';
import { IUser } from './user.interface';
import { ApiError } from '../../core/ApiError';

export const createUser = async (userBody: Partial<IUser>): Promise<IUser> => {
    if (await User.isEmailTaken(userBody.email!, userBody.tenantId!)) {
        throw new ApiError(httpStatus.BAD_REQUEST, 'Email already taken');
    }
    return User.create(userBody);
};

export const getUserById = async (id: string): Promise<IUser | null> => {
    return User.findById(id);
};

export const getUserByEmail = async (email: string, tenantId: string): Promise<IUser | null> => {
    return User.findOne({ email, tenantId });
};
