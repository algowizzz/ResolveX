import { BaseRepository } from './BaseRepository';
import { IUserDocument } from '../models/documents/userDocument';
import { UserModel } from '../models/UserModel';
import { Role } from '../constants/enums';

export class UserRepository extends BaseRepository<IUserDocument> {
  constructor() {
    super(UserModel);
  }

  public async createUser(payload: {
    name: string;
    email: string;
    password: string;
    role: Role;
  }): Promise<IUserDocument> {
    return this.model.create(payload);
  }

  public async findByEmail(email: string): Promise<IUserDocument | null> {
    return this.model.findOne({ email: email.toLowerCase().trim() });
  }

  public async findAll(): Promise<IUserDocument[]> {
    return this.model.find().sort({ createdAt: -1 });
  }
}
