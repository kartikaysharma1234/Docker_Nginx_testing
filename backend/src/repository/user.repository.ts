import {
  type UserDocument,
  type UserLeanDocument,
  UserModel,
  type UserRecord
} from './schemas/user.schema';

class UserRepository {
  public async create(payload: UserRecord): Promise<UserDocument> {
    return UserModel.create(payload);
  }

  public async countUsers(): Promise<number> {
    return UserModel.countDocuments().exec();
  }

  public async findByEmail(
    email: string,
    includePassword = false
  ): Promise<UserLeanDocument | null> {
    const query = UserModel.findOne({ email: email.toLowerCase() });

    if (includePassword) {
      query.select('+passwordHash');
    }

    return query.lean<UserLeanDocument>().exec();
  }

  public async findById(id: string): Promise<UserLeanDocument | null> {
    return UserModel.findById(id).lean<UserLeanDocument>().exec();
  }
}

export const userRepository = new UserRepository();

