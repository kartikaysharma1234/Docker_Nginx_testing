import bcrypt from 'bcryptjs';
import jwt, { type Secret, type SignOptions } from 'jsonwebtoken';

import { env } from '../config';
import { DEFAULT_USER_ROLE, FIRST_USER_ROLE, type UserRole } from '../constants/auth.constant';
import { RESPONSE_MESSAGES } from '../constants/response.constant';
import { HTTP_STATUS } from '../constants/status.constant';
import { userRepository } from '../repository/user.repository';
import type { UserDocument, UserLeanDocument, UserRecord } from '../repository/schemas/user.schema';
import type { AuthUserContext } from '../types/auth.types';
import { ApiError } from '../utils/common';
import type { LoginInput, SignupInput } from '../validations/auth.validation';

export interface AuthUserResponse {
  createdAt?: Date;
  email: string;
  id: string;
  name: string;
  role: UserRole;
}

export interface AuthResponse {
  token: string;
  user: AuthUserResponse;
}

interface JwtPayload {
  email: string;
  name: string;
  role: UserRole;
  sub: string;
}

const toPlainUser = (user: UserDocument | UserLeanDocument): UserLeanDocument => {
  if ('toObject' in user) {
    return user.toObject() as UserLeanDocument;
  }

  return user;
};

const toUserResponse = (user: UserDocument | UserLeanDocument): AuthUserResponse => {
  const plain = toPlainUser(user);

  return {
    id: plain._id.toString(),
    name: plain.name,
    email: plain.email,
    role: plain.role,
    createdAt: plain.createdAt
  };
};

class AuthService {
  public async signup(payload: SignupInput): Promise<AuthResponse> {
    const email = payload.email.toLowerCase().trim();
    const existingUser = await userRepository.findByEmail(email);

    if (existingUser) {
      throw new ApiError(HTTP_STATUS.CONFLICT, RESPONSE_MESSAGES.EMAIL_ALREADY_EXISTS);
    }

    const totalUsers = await userRepository.countUsers();
    const passwordHash = await bcrypt.hash(payload.password, 12);
    const role = totalUsers === 0 ? FIRST_USER_ROLE : DEFAULT_USER_ROLE;

    const user = await userRepository.create({
      name: payload.name.trim(),
      email,
      passwordHash,
      role,
      isActive: true
    } satisfies UserRecord);

    return {
      user: toUserResponse(user),
      token: this.signToken(user)
    };
  }

  public async login(payload: LoginInput): Promise<AuthResponse> {
    const user = await userRepository.findByEmail(payload.email, true);

    if (!user) {
      throw new ApiError(HTTP_STATUS.UNAUTHORIZED, RESPONSE_MESSAGES.INVALID_CREDENTIALS);
    }

    if (!user.isActive) {
      throw new ApiError(HTTP_STATUS.UNAUTHORIZED, RESPONSE_MESSAGES.ACCOUNT_INACTIVE);
    }

    const passwordMatches = await bcrypt.compare(payload.password, user.passwordHash);

    if (!passwordMatches) {
      throw new ApiError(HTTP_STATUS.UNAUTHORIZED, RESPONSE_MESSAGES.INVALID_CREDENTIALS);
    }

    return {
      user: toUserResponse(user),
      token: this.signToken(user)
    };
  }

  public async getProfile(userId: string): Promise<AuthUserResponse> {
    const user = await userRepository.findById(userId);

    if (!user || !user.isActive) {
      throw new ApiError(HTTP_STATUS.UNAUTHORIZED, RESPONSE_MESSAGES.UNAUTHORIZED);
    }

    return toUserResponse(user);
  }

  public verifyToken(token: string): AuthUserContext {
    try {
      const payload = jwt.verify(token, env.JWT_SECRET as Secret) as JwtPayload;

      return {
        userId: payload.sub,
        email: payload.email,
        name: payload.name,
        role: payload.role
      };
    } catch {
      throw new ApiError(HTTP_STATUS.UNAUTHORIZED, RESPONSE_MESSAGES.UNAUTHORIZED);
    }
  }

  private signToken(user: UserDocument | UserLeanDocument): string {
    const plain = toPlainUser(user);
    const payload: Omit<JwtPayload, 'sub'> = {
      email: plain.email,
      name: plain.name,
      role: plain.role
    };

    const options: SignOptions = {
      expiresIn: env.JWT_EXPIRES_IN as SignOptions['expiresIn'],
      subject: plain._id.toString()
    };

    return jwt.sign(payload, env.JWT_SECRET as Secret, options);
  }
}

export const authService = new AuthService();

