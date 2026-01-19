import mongoose, { Schema } from 'mongoose';
import { IProject } from './project.interface';

const projectSchema = new Schema<IProject>(
    {
        tenantId: {
            type: String,
            required: true,
            index: true,
        },
        name: {
            type: String,
            required: true,
            trim: true,
        },
        description: {
            type: String,
            trim: true,
        },
        status: {
            type: String,
            enum: ['active', 'archived'],
            default: 'active',
        },
    },
    {
        timestamps: true,
    }
);

// Index for tenant-scoped querying
projectSchema.index({ tenantId: 1, createdAt: -1 });

export const Project = mongoose.model<IProject>('Project', projectSchema);
