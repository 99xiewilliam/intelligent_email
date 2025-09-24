# Email Copilot (Next.js)

智能邮件指挥中心（前端）。基于 Next.js App Router + Tailwind + NextAuth。

## 快速开始

1. 安装依赖

```bash
pnpm i
```

2. 配置环境变量

复制 `.env.example` 为 `.env.local`，按需填写：

- `NEXTAUTH_URL`、`NEXTAUTH_SECRET`
- `GOOGLE_CLIENT_ID`、`GOOGLE_CLIENT_SECRET`（可选）
- `AZURE_AD_CLIENT_ID`、`AZURE_AD_CLIENT_SECRET`、`AZURE_AD_TENANT_ID`（可选）
- `OPENAI_API_KEY`、`USE_OPENAI`（可选，摘要/行动项 API）
- `NEXT_PUBLIC_DEMO_MODE`（true 允许演示免配置登录）

3. 启动开发

```bash
pnpm dev
```

访问 `http://localhost:3000`。

## 路由概览

- `/` 未登录跳转登录；已登录跳转 `/inbox`
- `/login` 登录页（Google/Azure/演示）
- `/inbox` 收件箱列表（占位数据）
- `/thread/[id]` 线程详情（摘要、行动项占位）
- `/search` 语义搜索（占位）

## API

- `POST /api/summarize` { text } → { summary }
- `POST /api/actions` { text } → { actions }

在 `.env.local` 设置 `USE_OPENAI=true` 且提供 `OPENAI_API_KEY` 即可使用 OpenAI；否则返回 Mock。

## 说明

- 当前仅为前端原型；实际邮件读取、向量检索、RAG 管道需要后端服务与邮箱 OAuth 集成。
- 可作为浏览器扩展或独立 Web App 的 UI 基础。
