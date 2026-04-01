import { Role } from '../constants/enums';

export abstract class UserBase {
  constructor(
    public readonly id: string,
    public readonly name: string,
    public readonly email: string,
    public readonly role: Role
  ) {}

  public abstract canAssignBug(): boolean;
  public abstract canManageUsers(): boolean;
  public abstract canUpdateStatus(): boolean;
}

export class AdminUser extends UserBase {
  public canAssignBug(): boolean {
    return true;
  }

  public canManageUsers(): boolean {
    return true;
  }

  public canUpdateStatus(): boolean {
    return true;
  }
}

export class DeveloperUser extends UserBase {
  public canAssignBug(): boolean {
    return false;
  }

  public canManageUsers(): boolean {
    return false;
  }

  public canUpdateStatus(): boolean {
    return true;
  }
}

export class ReporterUser extends UserBase {
  public canAssignBug(): boolean {
    return false;
  }

  public canManageUsers(): boolean {
    return false;
  }

  public canUpdateStatus(): boolean {
    return false;
  }
}

export class UserFactory {
  public static createUserEntity(params: {
    id: string;
    name: string;
    email: string;
    role: Role;
  }): UserBase {
    const { id, name, email, role } = params;

    switch (role) {
      case Role.ADMIN:
        return new AdminUser(id, name, email, role);
      case Role.DEVELOPER:
        return new DeveloperUser(id, name, email, role);
      case Role.REPORTER:
      default:
        return new ReporterUser(id, name, email, role);
    }
  }
}
