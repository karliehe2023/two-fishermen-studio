# Walkthrough: 前后端一体化应用实现

本指南详细介绍了如何将“两条渔 (Two Fishermen Studio)”前端项目升级为前后端一体化应用，并集成 Supabase 数据库。

## 1. 系统架构
该应用现在由三个核心部分组成：
- **Frontend**: React + Vite + Tailwind CSS (运行于端口 3000)
- **Backend API**: Express.js + tsx (运行于端口 5000)
- **Database**: Supabase (PostgreSQL)

## 2. 核心代码变更

### 后端实现 (`server/index.ts`)
我们创建了一个轻量级的 Express 服务器，包含以下路由：
- `POST /api/subscribe`: 接收用户邮箱并存入 `subscriptions` 表。
- `POST /api/bookings`: 接收用户的报价配置（类别、套餐、增值服务、总价）并存入 `bookings` 表。

### 数据库设计 (`supabase_setup.sql`)
定义了两个数据表：
1. `subscriptions`: 存储用户订阅信息。
2. `bookings`: 存储用户锁定的拍摄方案，包含 `JSONB` 格式的增值服务列表。
3. 启用了 **RLS (Row Level Security)** 并配置了公共插入权限。

### 前端联调 (`src/App.tsx`)
- 修改了 `handleSubscribe` 函数，从原来的 `localStorage` 存储切换为真实的 `fetch` API 调用。
- 在 `PricingTool` 中增加了数据搜集逻辑，并通过 `handleBooking` 函数将方案发送至后端存储。
- 配置了 Vite 代理（`vite.config.ts`），将前端对 `/api/*` 的请求自动转发到后端服务，解决了跨域问题。

## 3. 设置指南

### 第一步：准备 Supabase
1. 访问 [Supabase](https://supabase.com/) 并创建一个新项目。
2. 在 **SQL Editor** 中点击 "New Query"，粘贴 [`supabase_setup.sql`](./supabase_setup.sql) 的内容并运行。

### 第二步：配置环境变量
1. 在根目录找到或创建 `.env` 文件。
2. 在 Supabase 后台的 **Project Settings > API** 中获取以下信息并填入：
   - `SUPABASE_URL`
   - `SUPABASE_SERVICE_ROLE_KEY` (用于后端操作数据库)

### 第三步：运行应用
1. **安装依赖**：
   ```bash
   npm install
   ```
2. **启动后端**：
   ```bash
   npm run server
   ```
3. **启动前端**：
   ```bash
   npm run dev
   ```

## 4. 如何验证
1. 打开网站，滚动到页脚输入邮箱并订阅，检查 Supabase 的 `subscriptions` 表是否有新数据。
2. 进入“服务定价”页面，选好配置后点击“锁定此报价计划”，检查 `bookings` 表是否记录了你的选择。
