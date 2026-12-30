# 项目记忆

## 2026-12-08 上传 GitHub，供学员在 Mac 与 Windows 下载使用

- 任务目标：把「斯文Buddy · AI伴学」放到 GitHub，让学员的智能体帮他们下载并在 Mac、Windows 上打开学习。
- 完成内容：公开仓库已创建并推送 `main`。地址 https://github.com/sunweyun-blip/siwen-buddy-ai 。克隆地址 `https://github.com/sunweyun-blip/siwen-buddy-ai.git`。本地远程 `origin` 为 `git@github.com:sunweyun-blip/siwen-buddy-ai.git`。
- 关键文件：`斯文Buddy AI伴学.html`（直接打开的网站）、`assets/`、`知识库/`、`构建工具/生成网站.mjs`、`README.md`、`AGENTS.md`、`使用说明.txt`、`打开伴学.command`、`打开伴学.bat`、`更新网站.command`、`更新网站.bat`。
- 关键决策及理由：
  - [本人] 要求上传到 GitHub，并让 Mac 与 Windows 学员都能使用。授权时已说明仓库公开，便于学员智能体无需额外账号即可克隆。
  - 主课 136 节在网页和 `知识库/` 中。FDE 专栏在网页里只有目录，正文为空；专栏原稿目录 `知识库/_专栏_FDE商业实战` 不在这个资料包里。
  - [AI 推测 2026-12-08] 学员不需要重新生成网站。`构建工具/生成网站.mjs` 在专栏目录缺失时会停止，避免覆盖现成网页里的专栏目录。2026-12-08 已运行一次，退出码 1，网页校验和未变。
- 未完成事项：没有在 Windows 真机上双击验证。Mac 侧只确认了生成脚本会拒绝覆盖网页，没有在浏览器里逐节点开课程。
- 需要验证或回填的结果：仓库页面与根目录文件已通过 GitHub API 确认公开可读（2026-12-08）。`raw.githubusercontent.com` 当次请求超时，待确认。

## 2026-12-08 下载后由智能体直接打开课程

- 任务目标：[本人] 希望学员使用任何智能体产品，下载仓库后直接看到课程网页，不要再自己去文件夹里打开。
- 完成内容：新增 `index.html` 作为入口，打开后立刻进入 `斯文Buddy AI伴学.html`。`README.md`、`AGENTS.md`、`CLAUDE.md`、`GEMINI.md`、`.github/copilot-instructions.md` 都要求智能体自己执行打开命令。不能操作学员电脑时，只发送在线地址 https://sunweyun-blip.github.io/siwen-buddy-ai/ 。
- 关键决策及理由：聊天类智能体无法在学员电脑上执行命令，所以保留一个点开就能学的网址；能执行命令的智能体则必须打开本地 `index.html`。加了 `.nojekyll`，避免 GitHub Pages 用 Jekyll 改写静态文件。
- 验证：2026-12-08 在本机用 `http://127.0.0.1:9876/index.html` 打开，浏览器跳到课程页，标题为「斯文Buddy · AI 伴学」，能看到 logo、12 大主课和「从主课第一节开始」。
- 需要回填的结果：2026-12-08 已开启 GitHub Pages。打开 https://sunweyun-blip.github.io/siwen-buddy-ai/ 会进入课程页，标题为「斯文Buddy · AI 伴学」，页面上有 12 大主课。Windows 真机未测。

## 2026-12-30 本机首页改为书封面网格，构建可沿用锁定专栏目录

- 本次按改版要求修改 `构建工具/template.html` 和 `构建工具/生成网站.mjs`，重新生成 `斯文Buddy AI伴学.html`。仅本机验收，未提交、推送或发布。
- 构建行为更新，取代 12 月 8 日的缺目录即退出说明。专栏源目录缺失时，从现有网页的 `window.KB` 复用对应专栏及课节目录，主课仍从知识库生成。若源目录、旧网页同时缺失，仍以退出码 1 停止。学员直接打开入口的流程不变。
- Node 比对改版前后整个 `window.KB` 一致。主课 12 模块、136 节，索引 0–135。FDE 22 讲，索引 136–157，全部锁定、正文为空。离线 Chrome 已验首页、进度、已读书签、阅读及专栏入口。未测 Windows 真机。
