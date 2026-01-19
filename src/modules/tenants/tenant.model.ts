import mongoose, { Schema } from 'mongoose';
import { ITenant } from './tenant.interface';

const tenantSchema = new Schema<ITenant>(
    {
        name: {
            type: String,
            required: true,
            trim: true,
        },
        slug: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true,
        },
        status: {
            type: String,
            enum: ['active', 'inactive'],
            default: 'active',
        },
    },
    {
        timestamps: true,
    }
);

export const Tenant = mongoose.model<ITenant>('Tenant', tenantSchema);
