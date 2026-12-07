# miouu-rate

轻量的个人汇率换算网页。

![网站演示](./preview.png)

## 功能

- 支持常用货币互换与一键交换
- 支持金额加减乘除算式
- 支持常用汇率组合快捷选择
- 支持浅色、深色主题切换
- 汇率数据来自 Frankfurter API，仅供参考

## 本地运行

需要 Node.js 20 或更高版本。

```bash
npm install
npm run dev
```

构建静态产物：

```bash
npm run build
```

产物位于 `dist/`。

## 部署到 VPS

在 Debian、Ubuntu、CentOS、Rocky Linux 或 Alpine VPS 上执行：

```bash
sudo bash <(curl -Ls https://raw.githubusercontent.com/xctnds/miouu-rate/main/deploy.sh)
```

脚本会检查并安装 nginx，下载最新 GitHub Release 的 `miouu-rate-dist.tar.gz`，然后解压到 `/var/www/html`。

如果 `/var/www/html` 已有文件，脚本会询问：

- 输入 `y`：清空旧文件并部署
- 输入 `n` 或回车：保留旧文件并停止

## 发布新版本

在本地提交代码后创建版本标签：

```bash
git tag v1.0.1
git push origin v1.0.1
```

推送 `v*` 标签会触发 GitHub Actions 构建并创建 Release，普通提交不会触发。
