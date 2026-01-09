import { AuthService, LoginCredentials, RegisterData } from '../auth';

describe('AuthService', () => {
  let authService: AuthService;

  beforeEach(() => {
    authService = new AuthService();
  });

  describe('register', () => {
    it('应该成功注册新用户', async () => {
      const registerData: RegisterData = {
        username: 'testuser',
        email: 'test@example.com',
        password: 'password123',
      };

      const user = await authService.register(registerData);

      expect(user).toBeDefined();
      expect(user.username).toBe(registerData.username);
      expect(user.email).toBe(registerData.email);
      expect(user.id).toBeDefined();
      expect(user.createdAt).toBeInstanceOf(Date);
    });

    it('应该拒绝空用户名', async () => {
      const registerData: RegisterData = {
        username: '',
        email: 'test@example.com',
        password: 'password123',
      };

      await expect(authService.register(registerData)).rejects.toThrow(
        '用户名、邮箱和密码不能为空'
      );
    });

    it('应该拒绝无效的邮箱格式', async () => {
      const registerData: RegisterData = {
        username: 'testuser',
        email: 'invalid-email',
        password: 'password123',
      };

      await expect(authService.register(registerData)).rejects.toThrow(
        '邮箱格式不正确'
      );
    });

    it('应该拒绝重复的用户名', async () => {
      const registerData: RegisterData = {
        username: 'testuser',
        email: 'test@example.com',
        password: 'password123',
      };

      await authService.register(registerData);

      await expect(authService.register(registerData)).rejects.toThrow(
        '用户名已存在'
      );
    });
  });

  describe('login', () => {
    beforeEach(async () => {
      await authService.register({
        username: 'testuser',
        email: 'test@example.com',
        password: 'password123',
      });
    });

    it('应该成功登录', async () => {
      const credentials: LoginCredentials = {
        username: 'testuser',
        password: 'password123',
      };

      const authToken = await authService.login(credentials);

      expect(authToken).toBeDefined();
      expect(authToken.token).toBeDefined();
      expect(authToken.expiresAt).toBeInstanceOf(Date);
      expect(authToken.expiresAt.getTime()).toBeGreaterThan(Date.now());
    });

    it('应该拒绝空用户名', async () => {
      const credentials: LoginCredentials = {
        username: '',
        password: 'password123',
      };

      await expect(authService.login(credentials)).rejects.toThrow(
        '用户名和密码不能为空'
      );
    });

    it('应该拒绝不存在的用户', async () => {
      const credentials: LoginCredentials = {
        username: 'nonexistent',
        password: 'password123',
      };

      await expect(authService.login(credentials)).rejects.toThrow(
        '用户名或密码错误'
      );
    });
  });

  describe('verifyToken', () => {
    let token: string;

    beforeEach(async () => {
      await authService.register({
        username: 'testuser',
        email: 'test@example.com',
        password: 'password123',
      });

      const authToken = await authService.login({
        username: 'testuser',
        password: 'password123',
      });

      token = authToken.token;
    });

    it('应该验证有效的令牌', async () => {
      const user = await authService.verifyToken(token);

      expect(user).toBeDefined();
      expect(user.username).toBe('testuser');
    });

    it('应该拒绝无效的令牌', async () => {
      await expect(authService.verifyToken('invalid-token')).rejects.toThrow(
        '令牌无效'
      );
    });
  });

  describe('logout', () => {
    let token: string;

    beforeEach(async () => {
      await authService.register({
        username: 'testuser',
        email: 'test@example.com',
        password: 'password123',
      });

      const authToken = await authService.login({
        username: 'testuser',
        password: 'password123',
      });

      token = authToken.token;
    });

    it('应该成功登出', async () => {
      await authService.logout(token);

      await expect(authService.verifyToken(token)).rejects.toThrow('令牌无效');
    });
  });
});
