#!/usr/bin/env bash
set -euo pipefail

DOWNLOAD_URL="https://github.com/xctnds/miouu-rate/releases/latest/download/miouu-rate-dist.tar.gz"
WEB_ROOT="/var/www/html"
ARCHIVE="/tmp/miouu-rate-dist.tar.gz"

trap 'rm -f "$ARCHIVE"' EXIT

if [[ $EUID -ne 0 ]]; then
  echo "请使用 root 用户或在命令前加 sudo 运行此脚本。"
  exit 1
fi

install_nginx() {
  if command -v apt-get >/dev/null 2>&1; then
    apt-get update
    apt-get install -y nginx curl tar
  elif command -v dnf >/dev/null 2>&1; then
    dnf install -y nginx curl tar
  elif command -v yum >/dev/null 2>&1; then
    yum install -y nginx curl tar
  elif command -v apk >/dev/null 2>&1; then
    apk add nginx curl tar
  else
    echo "无法识别系统包管理器，请手动安装 nginx、curl 和 tar。"
    exit 1
  fi
}

if command -v nginx >/dev/null 2>&1; then
  echo "检测到 nginx 已安装。"
else
  echo "未检测到 nginx，正在安装..."
  install_nginx
fi

for command_name in curl tar; do
  if ! command -v "$command_name" >/dev/null 2>&1; then
    echo "缺少命令：$command_name"
    exit 1
  fi
done

echo "正在下载最新 Release 产物..."
rm -f "$ARCHIVE"
if ! curl -fL --retry 3 --output "$ARCHIVE" "$DOWNLOAD_URL"; then
  echo "下载失败，请确认 GitHub 已存在 Latest Release 和附件 miouu-rate-dist.tar.gz。"
  exit 1
fi

mkdir -p "$WEB_ROOT"

if [[ -n "$(find "$WEB_ROOT" -mindepth 1 -maxdepth 1 -print -quit 2>/dev/null)" ]]; then
  read -r -p "$WEB_ROOT 目录中已有内容，是否清空？[y/N] " answer
  case "$answer" in
    y|Y|yes|YES)
      find "$WEB_ROOT" -mindepth 1 -maxdepth 1 -exec rm -rf -- {} +
      echo "已清空 $WEB_ROOT"
      ;;
    *)
      echo "已取消清空，保留原有文件并停止部署。"
      rm -f "$ARCHIVE"
      exit 0
      ;;
  esac
fi

echo "正在解压到 $WEB_ROOT..."
tar -xzvf "$ARCHIVE" -C "$WEB_ROOT"
rm -f "$ARCHIVE"

chown -R root:root "$WEB_ROOT"
chmod -R 755 "$WEB_ROOT"

if command -v systemctl >/dev/null 2>&1; then
  systemctl enable nginx
  systemctl restart nginx
  nginx -t && systemctl reload nginx
elif command -v rc-update >/dev/null 2>&1; then
  rc-update add nginx default
  rc-service nginx restart
else
  nginx
fi

echo "部署完成：$WEB_ROOT"
