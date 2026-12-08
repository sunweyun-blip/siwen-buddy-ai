# 给任何智能体

学员是初学者。你的任务到浏览器里出现课程页面才算完成。不要让学员自己去文件夹里找网页、双击或解压。

## 你要做成这样

浏览器里能看到「斯文Buddy · AI 伴学」。然后只用白话告诉学员：网站已经打开，从左边第一课开始学。学习进度记在这个浏览器里，换浏览器或换电脑不会自动带过去。

不要解释 Git、HTML、文件夹和命令。

## 下载到学员的电脑

优先克隆整个仓库：

```bash
git clone https://github.com/sunweyun-blip/siwen-buddy-ai.git
```

然后进入 `siwen-buddy-ai` 文件夹。没有 Git 时，下载 GitHub 上的 ZIP，用系统自带解压，进入解压出来的、里面有 `index.html` 的那一层。

## 你自己打开网站

先确认当前文件夹里有 `index.html`，再执行对应系统的这一条。

Mac：

```bash
open index.html
```

Windows PowerShell：

```powershell
Start-Process .\index.html
```

打开失败时，你继续处理，不要把这一步交还给学员：

- Mac 再执行 `open "斯文Buddy AI伴学.html"`。若系统拦住 `.command` 文件，执行 `chmod +x 打开伴学.command` 后再运行它。
- Windows 再执行 `.\打开伴学.bat`，或在命令提示符里执行 `start "" "斯文Buddy AI伴学.html"`。

## 你没法操作学员的电脑时

不要教学员下载、解压、找文件。只把这一个链接发给学员，让他点开：

https://sunweyun-blip.github.io/siwen-buddy-ai/

## 不要做

- 不要运行 `更新网站.command`、`更新网站.bat` 或 `node 构建工具/生成网站.mjs`。
- 不要修改课程，除非学员明确要求改课。
- 不要把课程正文再公开发到别的地方。
