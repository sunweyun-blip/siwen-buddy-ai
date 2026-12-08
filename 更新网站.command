#!/bin/bash
cd "$(dirname "$0")"
node "构建工具/生成网站.mjs"
echo
read -n 1 -s -p "按任意键关闭…"
