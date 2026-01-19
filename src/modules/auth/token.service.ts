import jwt from 'jsonwebtoken';
import moment from 'moment';
import httpStatus from 'http-status-codes';
import { config } from '../../config/index';
// import { userService } from './user.service'; // User Service not created yet
import { IUser } from './user.interface';
import { ApiError } from '../../core/ApiError';
import { Document, Types } from 'mongoose';

export enum TokenType {
    ACCESS = 'access',
    REFRESH = 'refresh',
}

const generateToken = (
    userId: string | Types.ObjectId,
    expires: moment.Moment,
    type: TokenType,
    secret = config.jwt.secret
) => {
    const payload = {
        sub: userId,
        iat: moment().unix(),
        exp: expires.unix(),
        type,
    };
    return jwt.sign(payload, secret);
};

export const generateAuthTokens = async (user: IUser) => {
    const accessTokenExpires = moment().add(config.jwt.accessExpirationMinutes, 'minutes');
    const accessToken = generateToken(user._id as string, accessTokenExpires, TokenType.ACCESS);

    const refreshTokenExpires = moment().add(config.jwt.refreshExpirationDays, 'days');
    const refreshToken = generateToken(user._id as string, refreshTokenExpires, TokenType.REFRESH);

    // In a real app, save refresh token to DB here to allow revocation

    return {
        access: {
            token: accessToken,
            expires: accessTokenExpires.toDate(),
        },
        refresh: {
            token: refreshToken,
            expires: refreshTokenExpires.toDate(),
        },
    };
};

export const verifyToken = async (token: string, type: TokenType) => {
    try {
        const payload = jwt.verify(token, config.jwt.secret);
        return payload;
    } catch (error) {
        throw new ApiError(httpStatus.UNAUTHORIZED, 'Invalid token');
    }
};
