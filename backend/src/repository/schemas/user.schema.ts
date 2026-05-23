import { Schema, model, type HydratedDocument, type Types } from 'mongoose';

import { DEFAULT_USER_ROLE, USER_ROLES, type UserRole } from '../../constants/auth.constant';

export interface UserRecord {
  createdAt?: Date;
  email: string;
  isActive: boolean;
  name: string;
  passwordHash: string;
  role: UserRole;
  updatedAt?: Date;
}

export interface UserLeanDocument extends UserRecord {
  _id: Types.ObjectId;
}

export type UserDocument = HydratedDocument<UserRecord>;

const userSchema = new Schema<UserRecord>(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      maxlength: 80
    },
    email: {
      type: String,
      required: true,
      lowercase: true,
      trim: true,
      maxlength: 120
    },
    passwordHash: {
      type: String,
      required: true,
      select: false
    },
    role: {
      type: String,
      enum: [...USER_ROLES],
      default: DEFAULT_USER_ROLE,
      required: true
    },
    isActive: {
      type: Boolean,
      default: true,
      required: true
    }
  },
  {
    collection: 'users',
    timestamps: true,
    versionKey: false
  }
);

userSchema.index({ email: 1 }, { name: 'idx_user_email_unique', unique: true });
userSchema.index({ role: 1 }, { name: 'idx_user_role' });

export const UserModel = model<UserRecord>('User', userSchema);

