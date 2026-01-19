import mongoose, { Schema } from 'mongoose';
import bcrypt from 'bcryptjs';
import { IUser, IUserModel, Role } from './user.interface';

const userSchema = new Schema<IUser, IUserModel>(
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
        email: {
            type: String,
            required: true,
            trim: true,
            lowercase: true,
        },
        password: {
            type: String,
            required: true,
            trim: true,
            minlength: 8,
            private: true, // used by plugins if any, or manual filtering
        },
        role: {
            type: String,
            enum: Object.values(Role),
            default: Role.USER,
        },
        isEmailVerified: {
            type: Boolean,
            default: false,
        },
    },
    {
        timestamps: true,
    }
);

// Compound index to ensure unique email per tenant
userSchema.index({ tenantId: 1, email: 1 }, { unique: true });

userSchema.statics.isEmailTaken = async function (email: string, tenantId: string, excludeUserId?: string) {
    const user = await this.findOne({ email, tenantId, _id: { $ne: excludeUserId } });
    return !!user;
};

userSchema.methods.isPasswordMatch = async function (password: string) {
    const user = this;
    return bcrypt.compare(password, user.password);
};

userSchema.pre('save', async function (next) {
    const user = this;
    if (user.isModified('password')) {
        user.password = await bcrypt.hash(user.password, 8);
    }
    next();
});

export const User = mongoose.model<IUser, IUserModel>('User', userSchema);
