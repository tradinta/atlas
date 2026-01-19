import { Document } from 'mongoose';

export interface ITenant extends Document {
    name: string;
    slug: string; // unique identifier for subdomain/URL
    status: 'active' | 'inactive';
    createdAt: Date;
    updatedAt: Date;
}
