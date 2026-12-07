# miouu-rate

个人使用的汇率换算工具。

```bash
npm install
npm run dev
npm run build
```

推送普通提交不会触发发布。

发布新版本时创建并推送 `v*` 标签，例如 `v1.0.0`，GitHub Actions 会编译前端并将 `dist` 打包为 Release 附件。

汇率数据来自 Frankfurter API，仅供参考。
