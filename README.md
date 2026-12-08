# 斯文Buddy · AI伴学

本地打开就能学的单页网站。Mac 和 Windows 都用同一份文件夹，不需要安装服务器，也不需要登录。

主课 136 节已经做进网页。FDE 商业专栏在网页里只保留目录，正文未开放，原稿也不在这个仓库里。

## 给学员智能体

目标：帮学员把**整个仓库**下载到自己的电脑，并打开 `斯文Buddy AI伴学.html`。不要改课程，不要重新生成网站。

1. 下载整个仓库，不要只保存这一个 HTML。
2. 确认 `斯文Buddy AI伴学.html` 和 `assets/logo.png` 在同一层。
3. 用下面对应系统的命令打开。
4. 打开后告诉学员：学习进度、笔记和收藏只存在当前浏览器里，换浏览器或换电脑不会自动带过去。

获取：

```bash
git clone https://github.com/sunweyun-blip/siwen-buddy-ai.git
```

没有 Git 时，在本仓库页面选择 Code → Download ZIP，再用系统自带的解压工具解压，避免中文文件名乱码。

Mac（在解压或克隆后的文件夹里）：

```bash
open "斯文Buddy AI伴学.html"
```

如果双击 `打开伴学.command` 被系统拦住，先执行 `chmod +x 打开伴学.command`，再双击；或右键该文件选择「打开」。

Windows（在解压或克隆后的文件夹里，PowerShell）：

```powershell
Invoke-Item ".\斯文Buddy AI伴学.html"
```

也可以直接双击 `斯文Buddy AI伴学.html` 或 `打开伴学.bat`。建议使用 Chrome 或 Edge。

不要做这些事：

- 不要运行 `更新网站.command`、`更新网站.bat` 或 `node 构建工具/生成网站.mjs`。未开放专栏的原稿不在仓库里，重新生成会停下来；如果绕过保护，网页里的专栏目录会丢失。
- 不要把 HTML 单独发给学员。没有旁边的 `assets` 文件夹时，logo 不会显示。
- 不要把课程正文再公开发到别的网站。

更短的执行说明在 [AGENTS.md](AGENTS.md)。

## 学员自己打开

把整个文件夹留在电脑上，然后：

- Mac：双击 `斯文Buddy AI伴学.html`，或双击 `打开伴学.command`
- Windows：双击 `斯文Buddy AI伴学.html`，或双击 `打开伴学.bat`

浏览器建议用 Chrome、Edge 或 Mac 自带的 Safari。

## 文件夹里有什么

| 文件 | 作用 |
| --- | --- |
| `斯文Buddy AI伴学.html` | 直接学习用的网站 |
| `assets/` | 网站 logo，必须和网页放在一起 |
| `知识库/` | 主课 Markdown 原文 |
| `构建工具/` | 老师改完课稿后重新生成网站 |
| `打开伴学.command` / `打开伴学.bat` | 分别给 Mac 和 Windows 打开网站 |
| `更新网站.command` / `更新网站.bat` | 分别给 Mac 和 Windows 重新生成网站，学员不要运行 |

## 老师改课之后

需要本机已安装 [Node.js](https://nodejs.org)。在仓库根目录执行：

```bash
node 构建工具/生成网站.mjs
```

Mac 也可以双击 `更新网站.command`，Windows 可以双击 `更新网站.bat`。

如果提示缺少专栏目录，说明未开放专栏的原稿不在这个仓库里。命令会停下来，不会改动现成网页。学员继续打开现成网页即可。老师若确定去掉该专栏，先编辑 `知识库/_专栏结构.json`，删掉对应项，再重新生成。
