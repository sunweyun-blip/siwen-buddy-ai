# 给智能体：下载后请你亲自打开课程

学员是初学者。不要叫他们自己去文件夹里找网页。

你的任务在浏览器里出现「斯文Buddy · AI 伴学」之后才算完成。然后只用白话告诉学员：网站已经打开，从左边第一课开始学。进度记在这个浏览器里。

## 1. 下载整个仓库

```bash
git clone https://github.com/sunweyun-blip/siwen-buddy-ai.git
cd siwen-buddy-ai
```

没有 Git 时，用本页 Code → Download ZIP，系统自带解压，进入里面有 `index.html` 的那一层。

## 2. 你来执行打开

Mac：

```bash
open index.html
```

Windows PowerShell：

```powershell
Start-Process .\index.html
```

没有打开时，你继续试，不要把步骤交还给学员。Mac 可以再执行 `open "斯文Buddy AI伴学.html"`。Windows 可以再执行 `.\打开伴学.bat`。

## 3. 你没法操作学员的电脑时

不要教下载、解压和双击。只发这一个链接：

https://sunweyun-blip.github.io/siwen-buddy-ai/

更短的执行说明在 [AGENTS.md](AGENTS.md)。

## 课程是什么

这是一个本地就能学的单页网站。Mac 和 Windows 用同一份文件夹，不需要安装服务器，也不需要登录。

主课 136 节已经在网页里。FDE 商业专栏只保留目录，正文未开放，原稿不在这个仓库里。

学习进度、笔记和收藏存在当前浏览器里。换浏览器或换电脑不会自动带过去。

## 文件夹

| 文件 | 作用 |
| --- | --- |
| `index.html` | 智能体和在线课程的入口，会立刻进入课程页 |
| `斯文Buddy AI伴学.html` | 课程页面本身 |
| `assets/` | 网站 logo，必须和网页放在一起 |
| `知识库/` | 主课 Markdown 原文 |
| `打开伴学.command` / `打开伴学.bat` | Mac / Windows 打开课程 |
| `更新网站.command` / `更新网站.bat` | 老师改课稿后重新生成网站，学员和智能体不要运行 |

## 老师改课之后

需要本机已安装 [Node.js](https://nodejs.org)。在仓库根目录执行：

```bash
node 构建工具/生成网站.mjs
```

如果提示缺少专栏目录，说明未开放专栏的原稿不在这个仓库里。命令会停下来，不会改动现成网页。老师若确定去掉该专栏，先编辑 `知识库/_专栏结构.json`，删掉对应项，再重新生成。
