# Skill Dojo - Code Review Skill 示例

这是一个 Code Review Skill 示例项目，展示如何使用 Claude Code 的 skill 功能进行代码审查。

## 项目结构

```
skill-dojo/
├── .claude/
│   └── skills/
│       └── code-review/            # Code Review Skill
├── src/
│   ├── auth.ts                     # 用户认证服务示例
│   ├── utils/
│   │   └── string.ts               # 字符串工具函数
│   ├── __tests__/                  # 测试文件
│   └── index.ts
├── package.json
├── tsconfig.json
├── jest.config.js
└── README.md
```

## 快速开始

### 1. 安装依赖

```bash
pnpm install
```

### 2. 运行测试

```bash
pnpm test
```

### 3. 使用 Code Review Skill

在 Claude Code 中：

1. 暂存代码：`git add .`
2. 请求审查：`请对我的代码进行 code review`
3. Claude Code 会检查代码并提供审查报告

## 示例代码

### 用户认证服务 (`src/auth.ts`)

- 用户注册、登录
- 令牌验证
- 用户登出

### 字符串工具 (`src/utils/string.ts`)

- 首字母大写
- 驼峰/短横线命名转换
- 字符串截断
- HTML 处理

## Git Commit 规范

```
<类型>: <简短描述>

[可选详细描述]
```

类型：`feat` | `fix` | `docs` | `style` | `refactor` | `perf` | `test` | `chore`

## 许可证

MIT
