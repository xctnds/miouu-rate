# miouu-rate

个人使用的汇率换算工具。

```bash
npm install
npm run dev
npm run build
```

推送普通提交不会触发发布。

发布新版本时创建并推送 `v*` 标签，例如 `v1.0.0`，GitHub Actions 会编译前端并将 `dist` 打包为 Release 附件。

## 部署到 VPS

在 Debian、Ubuntu、CentOS、Rocky Linux 或 Alpine VPS 上执行：

```bash
sudo bash <(curl -Ls https://raw.githubusercontent.com/xctnds/miouu-rate/main/deploy.sh)
```

脚本会：

- 通过 Bash 进程替换直接执行，不在 VPS 上保存部署脚本文件。
- 检查并安装 nginx；已安装时跳过。
- 下载最新 GitHub Release 中的 `miouu-rate-dist.tar.gz`。
- 解压到 `/var/www/html`。
- 如果目标目录已有文件，询问是否清空；输入 `y` 清空并部署，输入 `n` 或直接回车保留原文件并停止。
- 启动或重启 nginx。
- 正常完成或中途退出时删除临时压缩包，不留下下载文件。

汇率数据来自 Frankfurter API，仅供参考。
