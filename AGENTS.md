# AGENTS.md

Waypoint：自托管服务入口页（服务导航、内网/外网切换、二维码分享）。

## 常用命令

```bash
pnpm install        # 安装依赖（只用 pnpm，lockfile 已提交）
pnpm dev            # 开发服务器（--host）
pnpm test           # Vitest 单次运行
pnpm test:watch     # Vitest watch 模式
pnpm lint           # ESLint
pnpm build          # tsc -b && vite build
```

注意：`pnpm build` 输出到 `~/workspace/nginx/html`（本地部署目标），不是仓库内 `dist/`。CI（`.github/workflows/deploy.yml`）用 `vite build --outDir dist` 构建并部署到 GitHub Pages。

## 隐私红线（最重要）

本项目开源，**任何真实家庭信息不得进入仓库**：

- 内网 IP（如 `192.168.1.x`）、Tailscale/内网域名、真实设备名一律不允许提交。
- `public/config.json` 是用户的私人配置，已被 `.gitignore` 忽略，永远不要 `git add -f` 它。
- 提交到仓库的模板与测试夹具只能用占位数据：`192.0.2.x`（RFC 5737）、`service.example.com`。
- 改动后用敏感词扫描自查：`grep -rniE '192\.168\.|ts\.net|MITV'`（排除 `config.json`）。

## 配置与环境变量

- 服务列表由 `public/config.json` 驱动，字段见 `src/types.ts`（`lan` 必填，`wan` 可选）。
- 标题文案走环境变量：`VITE_APP_TITLE`、`VITE_APP_SUBTITLE`，默认值在 `.env`，个人覆盖放 `.env.local`（被 `*.local` 忽略）。`index.html` 里的 `<title>` 用 `%VITE_APP_TITLE%` 占位，构建时由 Vite 替换。

## 目录约定

- `src/utils/`：纯工具函数（内网判断、URL 解析、配置加载、剪贴板），无 React 依赖。
- `src/components/`：UI 组件；`src/hooks/`：数据 hooks。
- 测试与源码同目录同名（`foo.tsx` → `foo.test.tsx`），测试环境 happy-dom。
- UI 文案使用中文。

## 代码风格

- 现有测试全部通过后才能交付改动（当前基线：62 项）。
- 依赖版本以 `pnpm-lock.yaml` 为准；改动依赖或 `packageManager` 字段后需同步更新 lockfile。
