import { Document, Model } from 'mongoose';

export enum Role {
    USER = 'user',
    ADMIN = 'admin',
}

export interface IUser extends Document {
    tenantId: string;
    name: string;
    email: string;
    password?: string;
    role: Role;
    isEmailVerified: boolean;
    createdAt: Date;
    updatedAt: Date;
    isPasswordMatch(password: string): Promise<boolean>;
}

export interface IUserModel extends Model<IUser> {
    isEmailTaken(email: string, tenantId: string, excludeUserId?: string): Promise<boolean>;
}
