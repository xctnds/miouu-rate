# miouu-rate

> **miouu 喵呜 · 汇率小助手** — 轻量、可爱又好用的日常汇率换算小工具。

基于 **React 19 + TypeScript + Vite** 构建，支持多币种参考汇率查询、四则算式输入、浅色/深色无闪烁主题切换，以及桌面端与移动端多断点响应式排版。

## 功能特性

- **8 种常用货币互转**：支持美元（USD）、欧元（EUR）、日元（JPY）、港币（HKD）、英镑（GBP）、澳元（AUD）、加元（CAD）、人民币（CNY），支持一键交换币种。
- **四则算式快速换算**：金额输入框内置轻量算式解析器，支持 `+` `-` `*` `/` 与小数运算（例如输入 `12.5*2` 或 `5*12`），实时展示计算结果与参考汇率。
- **6 组常用换算快捷切换**：桌面端与平板端提供国旗图标常用换算面板，移动端自动切换为紧凑型下拉选择。
- **浅色 / 深色无闪烁主题**：自动跟随系统偏好并支持手动切换，通过首屏预加载脚本提前同步主题与状态栏颜色，切换无闪烁。
- **实时时钟与性能优化**：顶部状态栏实时显示汇率更新日期；时钟按分钟整点对齐更新；支持内存汇率缓存、防抖查询与过期请求自动取消。
- **严格生产安全策略**：生产构建自动注入严格 `Content-Security-Policy`（CSP），禁用内联资源与无关外部请求。

## 技术栈

- **框架**：React 19 + TypeScript
- **构建工具**：Vite 6
- **样式**：原生 CSS 变量（Light / Dark 双主题 + 多断点媒体查询）
- **汇率接口**：[Frankfurter API](https://api.frankfurter.dev)（每日更新参考汇率）

## 快速开始

需要 **Node.js**（推荐 20+）环境：

```bash
# 1. 安装依赖
npm install

# 2. 启动本地开发服务器
npm run dev

# 3. 类型检查
npm run typecheck

# 4. 构建生产产物（输出到 dist/）
npm run build

# 5. 本地预览生产构建
npm run preview
```

## 静态部署

项目配置了 `base: './'` 与独立资源输出，执行 `npm run build` 后将 `dist/` 目录直接上传至任意静态托管平台（如 GitHub Pages、Cloudflare Pages、Vercel、Netlify 或 Nginx）即可使用，无需后端服务。

## 目录结构

```text
.
├── index.html                  # 应用入口 HTML
├── package.json                # 依赖与构建脚本
├── vite.config.ts              # Vite 构建配置与生产 CSP 注入
├── public/
│   ├── favorite.svg            # 站点图标
│   └── theme-init.js           # 首屏防闪烁主题初始化脚本
└── src/
    ├── main.tsx                # React 挂载入口
    ├── App.tsx                 # 根组件
    ├── assets/                 # 压缩后的吉祥物图片（WebP / PNG）
    ├── constants/              # 货币列表、符号与常用换算配置
    ├── hooks/                  # 汇率查询缓存 Hook、主题切换 Hook
    ├── utils/                  # 四则算式解析器与格式化工具
    ├── styles/                 # 全局样式与双主题/响应式规则
    └── components/             # 页头、时钟、欢迎横幅、自定义下拉框、换算面板、页脚
```

## 数据说明

参考汇率数据来自公开的 [Frankfurter API](https://api.frankfurter.dev)（每日更新，非实时牌价），换算结果仅供日常参考，请以实际交易汇率为准。

## 开源协议

本项目基于 [MIT License](./LICENSE) 开源。
