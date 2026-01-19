import httpStatus from 'http-status-codes';
import * as userService from './user.service';
import * as tokenService from './token.service';
import { ApiError } from '../../core/ApiError';
import { IUser } from './user.interface';

export const loginUserWithEmailAndPassword = async (email: string, password: string, tenantId: string) => {
    const user = await userService.getUserByEmail(email, tenantId);
    if (!user || !(await user.isPasswordMatch(password))) {
        throw new ApiError(httpStatus.UNAUTHORIZED, 'Incorrect email or password');
    }
    return user;
};

export const register = async (userBody: Partial<IUser>) => {
    const user = await userService.createUser(userBody);
    return user;
};
