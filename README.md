# Waypoint

一个服务入口页：左侧标签列出各个服务，每个服务展示链接和二维码，方便扫码打开。支持内网/外网地址切换和亮/暗色主题。

**在线预览**：<https://ehehaye.github.io/waypoint/>（内置示例配置，实际使用请按下文配置自己的服务）

## 配置

`public/config.json` 是你的私人配置，已加入 `.gitignore`，不会被提交。首次使用请先从模板复制并填写自己的服务：

```bash
cp public/config.example.json public/config.json
```

服务列表在 `public/config.json` 中维护，数组每一项：

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `id` | string | 唯一标识，用作标签 key |
| `label` | string | 显示名称 |
| `lan` | string | 内网访问地址（必填） |
| `wan` | string | 外网访问地址（可选，缺省时回退到 `lan`） |

页面默认根据当前访问域名自动判断内外网（见 `src/utils/net.ts`），也可以通过页面顶部的开关手动切换。

## 开发

```bash
pnpm install
pnpm dev
pnpm test
```

目录结构：`src/utils` 放纯工具函数（内网判断、URL 解析、配置加载、剪贴板），`src/components` 放 UI 组件，`src/hooks` 放数据 hooks，测试文件与源码同目录。
