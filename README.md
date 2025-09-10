# Superme Club - 定制你的数字化员工

> 让结果自己会说话

## 项目简介

Superme Club 是一个展示型获客网站，专注于数字化员工（Agent）的展示和需求撮合。用户可以浏览各种专业 Agent，提交定制需求，创作者可以申请上架自己的 Agent。

## 核心功能

- 🏠 **首页展示** - 产品介绍、热门用例、服务流程
- 🤖 **Agent 市场** - 浏览和搜索各类数字化员工
- 📝 **联系表单** - 需求方和创作者的双向表单
- 🔐 **用户认证** - 基于短信验证码的登录注册（模拟）
- ❓ **FAQ 页面** - 常见问题解答

## 技术栈

- **前端**: Next.js 15 + TypeScript + Tailwind CSS
- **组件库**: shadcn/ui
- **图标**: Lucide React
- **样式**: Tailwind CSS + CSS Variables
- **认证**: 模拟短信验证（验证码: 123456）
- **邮件**: 模拟邮件发送到 hannahchen955@gmail.com

## 项目结构

```
superme-club/
├── app/                    # Next.js App Router
│   ├── layout.tsx         # 根布局
│   ├── page.tsx           # 首页
│   ├── about/             # 关于我们页面
│   ├── agents/            # Agent 市场和详情
│   ├── faq/               # 常见问题
│   ├── contact/           # 联系我们
│   ├── login/             # 登录页面
│   ├── register/          # 注册页面
│   └── api/               # API 路由
├── components/            # React 组件
│   ├── layout/           # 布局组件
│   └── ui/               # shadcn/ui 组件
├── lib/                  # 工具函数
│   └── utils.ts          # cn 工具函数
└── public/               # 静态资源
```

## 快速开始

### 1. 安装依赖

```bash
npm install
```

### 2. 启动开发服务器

```bash
npm run dev
```

### 3. 打开浏览器

访问 [http://localhost:3000](http://localhost:3000)

## 页面预览

- **首页**: `/` - 产品介绍和热门用例
- **Agent 市场**: `/agents` - 数字化员工列表
- **Agent 详情**: `/agents/[id]` - 具体 Agent 的详细信息
- **关于我们**: `/about` - 团队介绍和用户评价
- **常见问题**: `/faq` - FAQ 折叠列表
- **联系我们**: `/contact` - 双向表单（需求方/创作者）
- **登录**: `/login` - 手机号 + 验证码登录
- **注册**: `/register` - 新用户注册

## 环境变量

项目包含 `.env.local` 文件，主要配置：

```env
# 邮件配置
EMAIL_TO=hannahchen955@gmail.com

# 应用 URL
NEXT_PUBLIC_APP_URL=http://localhost:3000

# 环境
NODE_ENV=development
```

## Mock 数据

### Agent 数据

项目内置了 5 个示例 Agent：

1. **智能线索清洗专家** - 销售增长类
2. **JD 智能匹配系统** - 人力资源类  
3. **行业研究分析师** - 市场研究类
4. **客户反馈分析器** - 客户服务类
5. **社媒内容监测员** - 品牌管理类

### 认证系统

- **验证码**: 固定为 `123456`（测试环境）
- **用户角色**: buyer（需求方）/ creator（创作者）
- **存储**: 内存存储（重启后清空）

## 部署说明

### Vercel 部署

1. Fork 此仓库
2. 连接到 Vercel
3. 设置环境变量
4. 部署

### 其他平台

项目为标准 Next.js 应用，支持任何支持 Node.js 的平台。

## 开发指南

### 添加新页面

在 `app/` 目录下创建新文件夹和 `page.tsx` 文件。

### 修改样式

项目使用 Tailwind CSS，可直接在组件中使用 Tailwind 类名。

### 添加新组件

在 `components/` 目录下创建新组件，使用 shadcn/ui 作为基础。

## 联系方式

如有问题或建议，请发送邮件至：hannahchen955@gmail.com

## 许可证

MIT License
