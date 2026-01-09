export interface User {
  id: string;
  username: string;
  email: string;
  createdAt: Date;
}

export interface LoginCredentials {
  username: string;
  password: string;
}

export interface RegisterData {
  username: string;
  email: string;
  password: string;
}

export interface AuthToken {
  token: string;
  expiresAt: Date;
}

export class AuthService {
  private users = new Map<string, User>();
  private tokens = new Map<string, { userId: string; expiresAt: Date }>();

  async login({ username, password }: LoginCredentials): Promise<AuthToken> {
    if (!username || !password) {
      throw new Error('用户名和密码不能为空');
    }

    const user = Array.from(this.users.values()).find(
      (u) => u.username === username
    );
    if (!user) throw new Error('用户名或密码错误');

    const token = `token_${Date.now()}_${Math.random().toString(36).slice(2, 11)}`;
    const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);

    this.tokens.set(token, { userId: user.id, expiresAt });
    return { token, expiresAt };
  }

  async register({ username, email, password }: RegisterData): Promise<User> {
    if (!username || !email || !password) {
      throw new Error('用户名、邮箱和密码不能为空');
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      throw new Error('邮箱格式不正确');
    }

    if (Array.from(this.users.values()).some((u) => u.username === username)) {
      throw new Error('用户名已存在');
    }

    const user: User = {
      id: `user_${Date.now()}_${Math.random().toString(36).slice(2, 11)}`,
      username,
      email,
      createdAt: new Date(),
    };

    this.users.set(user.id, user);
    return user;
  }

  async verifyToken(token: string): Promise<User> {
    const tokenData = this.tokens.get(token);
    if (!tokenData) throw new Error('令牌无效');

    if (tokenData.expiresAt < new Date()) {
      this.tokens.delete(token);
      throw new Error('令牌已过期');
    }

    const user = this.users.get(tokenData.userId);
    if (!user) throw new Error('用户不存在');

    return user;
  }

  async logout(token: string): Promise<void> {
    this.tokens.delete(token);
  }
}
