import { Document } from 'mongoose';

export interface IProject extends Document {
    tenantId: string;
    name: string;
    description?: string;
    status: 'active' | 'archived';
    createdAt: Date;
    updatedAt: Date;
}
