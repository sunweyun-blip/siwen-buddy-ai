# 给学员智能体

帮学员在自己的 Mac 或 Windows 上用起「斯文Buddy · AI伴学」。这是一个本地网页，不是需要安装的软件。

## 做成什么样

- 学员电脑上有完整文件夹。
- 默认浏览器打开了 `斯文Buddy AI伴学.html`。
- 页面能看到「斯文Buddy · AI伴学」，logo 正常显示。

## 按这个做

1. 克隆或下载整个仓库，不要只保存 HTML。

   ```bash
   git clone https://github.com/sunweyun-blip/siwen-buddy-ai.git
   ```

   没有 Git 时，用 GitHub 页面的 Code → Download ZIP，并用系统自带解压，保证中文文件名不变。

2. 进入解压或克隆后的文件夹。确认旁边有 `assets/logo.png`。

3. 打开网站。

   Mac：

   ```bash
   open "斯文Buddy AI伴学.html"
   ```

   Windows PowerShell：

   ```powershell
   Invoke-Item ".\斯文Buddy AI伴学.html"
   ```

   学员也可以双击该 HTML。Mac 可双击 `打开伴学.command`（若被拦住，先 `chmod +x 打开伴学.command`，或右键选择「打开」）。Windows 可双击 `打开伴学.bat`。

4. 告诉学员：进度、笔记、收藏存在当前浏览器本地，换浏览器或换电脑不会跟着走。

## 不要做

- 不要修改知识库、网页或构建脚本，除非学员明确要求改课程。
- 不要运行 `更新网站.command`、`更新网站.bat` 或 `node 构建工具/生成网站.mjs`。
- 不要把课程正文再上传到公开网盘、网站或其他代码仓库。
