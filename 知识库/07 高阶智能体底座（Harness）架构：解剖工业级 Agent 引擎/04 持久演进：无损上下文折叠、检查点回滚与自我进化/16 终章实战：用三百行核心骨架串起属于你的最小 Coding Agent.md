---
标题: 终章实战：用三百行核心骨架串起属于你的最小 Coding Agent
模块: 高阶智能体底座（Harness）架构：解剖工业级 Agent 引擎
模块序号: 7
主题: 持久演进：无损上下文折叠、检查点回滚与自我进化
标签: 实战模板
顺序: 7-4-16
摘要: 把前十五节拆开的所有齿轮重新组装回一起！亲眼看清一个五脏俱全的迷你智能体底座是怎么从零跑起来的。
---

> 💡 **这一节先聊透一件事**：剥掉炫酷的界面外壳，顶尖工业级 Coding Agent 的底座引擎绝不是什么几十万行代码堆出来的神秘黑盒。把我们前十五节拆开的每一颗齿轮重新扣回一起，你会震撼地发现：仅仅用不到三百行干净透亮的核心骨架，就能让一个懂感知、会改码、有护栏、防卡死、能长跑的迷你智能体在你的电脑里活过来！

刚推开模块 07 大门时，看着那些在终端里上下翻飞的旗舰智能体——自己搜病灶、精准打补丁、跑测试看红字自愈、窗口快满了还会悄悄收拾桌面——很多人难免犯嘀咕：「这么精密的系统，背后怕不是百人团队写了几年的黑魔法？」

可当你跟着前十五节课，把系统提示词、工具设计、安全沙箱、循环保险丝、双轨压缩、影子快照与进化闭环挨个掀开底牌后，神秘滤镜就彻底碎了。今天是模块 07 的总装收官时刻，我们把所有零件重新拼回一起，画出一份五脏俱全的 **最小可运行 Coding Agent 架构蓝图**。

## 总装点名：六大核心部件如何咬合成闭环？

在看代码骨架之前，我们先站在总工程师的视角，看清这台迷你引擎里缺一不可的六个标准工位是怎么串联运转的：

| 部件编号与名称 | 对应本模块前文核心机关 | 在三百行骨架里承担什么具体职责 |
| :--- | :--- | :--- |
| **① 启动环境探针** | 动态上下文与规则注入 | 开机自动探测当前操作系统、工作目录文件树，并读取根目录 `AGENTS.md` 沉淀的经验守则，拼装成接地气的 System Prompt。 |
| **② 四大正交工具箱** | 极简高内聚工具集设计 | 不搞花哨冗余，只配最锋利的四把刀：`read`（带行号读文件）、`search`（全局搜关键词）、`patch`（唯一片段精准替换）、`bash`（跑命令验真伪）。 |
| **③ 分级审批闸门** | 权限边界与人工护栏 | `read` 与 `search` 只读无害，绿灯全自动秒过；`patch` 改文件与 `bash` 跑命令涉及状态变更，执行前弹窗展示差异或命令，由人类点头放行。 |
| **④ 长输出截断阀** | 单步观测防爆仓保护 | 工具每次返回结果若超过安全阈值（如 8000 字符），自动执行「保头保尾、挖掉中间重复噪音」的截断提示，绝不允许单条报错灌满窗口。 |
| **⑤ 双保险丝主循环** | 防死循环与预算熔断 | 外层挂载「单次任务最大 25 步硬上限」，内层挂载「连续 3 次相同参数调用熔断器」，一旦发现原地鬼打墙，立刻注入强提醒逼模型换路子。 |
| **⑥ 快照与脱水保养** | 持久演进与检查点 | 用户每发一轮指令前静默记下影子快照指纹；每推进一轮顺手把 8 轮以前的陈旧大段工具输出原地脱水成一行存根。 |

你看，没有一行故弄玄虚的废话，每一个部件都是为了堵住大模型某一个天生的工程软肋而生的！

## 亲眼见证：浓缩版最小 Coding Agent 核心骨架

下面这份浓缩版 Python 骨架把六大部件串成了一条清晰主干（省略底层导入与文件读写琐碎辅助函数，完整展开约三百行）。顺着注释读一遍，你能清晰听见每颗齿轮咬合的声音：

```python
# === 1. 环境探针与经验规则装配 ===
def build_system_prompt(cwd: str) -> str:
    os_info = platform.system()
    tree_preview = list_top_files(cwd, max_entries=40)
    # 自动挂载沉淀的项目进化守则（第 15 节）
    project_rules = read_if_exists(os.path.join(cwd, "AGENTS.md"))
    return f"""你是运行在本地工作区的极简 Coding Agent。
当前系统: {os_info} | 工作目录: {cwd}
目录概览:\n{tree_preview}
项目长期守则:\n{project_rules or '暂无特殊守则'}
行动铁律: 修改文件前必须先 read 确认最新内容；修改后优先用 bash 运行测试验证闭环。"""

# === 2. 四大精炼正交工具与防爆仓截断 ===
READ_ONLY_TOOLS = {"read", "search"}  # 只读白名单自动放行；patch 与 bash 需人工审批

def truncate_output(text: str, limit: int = 8000) -> str:
    """工具长输出头尾保留截断，防止单条日志撑爆窗口"""
    if len(text) <= limit:
        return text
    half = limit // 2
    omitted = len(text) - limit
    return f"{text[:half]}\n...[已截断中间 {omitted} 字符，请缩小搜索或读取范围]...\n{text[-half:]}"

def execute_tool(name: str, args: dict) -> str:
    # 分级安全审批闸门：写文件与执行命令必须经人类确认
    if name not in READ_ONLY_TOOLS:
        if not ask_human_approval(name, args):
            return "[用户已拒绝执行该操作，请调整方案或询问用户意图]"
    try:
        if name == "read":
            return add_line_numbers(read_lines(args["path"], args.get("start", 1), args.get("end", 200)))
        elif name == "search":
            return run_ripgrep(args["pattern"], args.get("path", "."))
        elif name == "patch":
            # 要求 old_str 在文件内唯一匹配，否则返回清晰报错让模型补充上下文重打
            return apply_unique_patch(args["path"], args["old_str"], args["new_str"])
        elif name == "bash":
            return run_shell_with_timeout(args["command"], timeout_sec=30)
    except Exception as err:
        # 把程序异常转化为大模型能读懂的自愈线索，绝不直接崩溃退出
        return f"[工具执行报错] {type(err).__name__}: {err}"

# === 3. 陈旧工具废料原地脱水（第 13 节第一阶段手术） ===
def prune_old_tool_outputs(messages: list, keep_recent: int = 8):
    cutoff = max(0, len(messages) - keep_recent)
    for msg in messages[:cutoff]:
        if msg["role"] == "tool" and len(msg["content"]) > 600:
            msg["content"] = f"[历史工具输出已折叠 | 原始长度 {len(msg['content'])} 字符，如需最新内容请重新调用]"

# === 4. 带快照、双保险丝的 Agent 核心主循环 ===
def run_agent_turn(user_input: str, messages: list, cwd: str):
    checkpoint_id = shadow_git_snapshot(cwd)  # 动手前静默抓拍检查点（第 14 节）
    messages.append({"role": "user", "content": user_input, "checkpoint": checkpoint_id})
    recent_signatures = []  # 记录近期工具调用指纹，专抓鬼打墙死循环

    for step in range(1, 26):  # 保险丝一：单轮最多自主推进 25 步
        prune_old_tool_outputs(messages)
        response = call_llm(system=build_system_prompt(cwd), messages=messages, tools=TOOL_SCHEMAS)
        messages.append(response.to_dict())

        if not response.tool_calls:
            return response.text  # 无工具调用，说明任务圆满收官，直接向用户汇报！

        for call in response.tool_calls:
            sig = f"{call.name}:{json.dumps(call.args, sort_keys=True)}"
            recent_signatures.append(sig)
            # 保险丝二：连续 3 次一模一样的调用，立即熔断并强行唤醒反思
            if recent_signatures[-3:] == [sig] * 3:
                obs = "[底座熔断警告] 你已连续 3 次用完全相同的参数调用该工具！请立即停止重复，换一种思路或向用户求助。"
            else:
                obs = truncate_output(execute_tool(call.name, call.args))
            messages.append({"role": "tool", "tool_call_id": call.id, "content": obs})

    return "[达到单轮 25 步安全上限] 已暂停执行，请确认当前方向是否正确后输入『继续』。"
```

端详上面这几十行主干，一种通透感油然而生：当你敲下「帮我查出 `order.py` 为什么算错折扣并修好」，骨架先静默拍下影子快照；模型调绿灯放行的 `search` 和 `read` 锁定病灶；准备调 `patch` 改码时弹出审批框等你点头；万一补丁没匹配上，异常被温柔捕获送回模型重调；最后调 `bash` 跑通测试，干脆停下循环报喜！

想在电脑上亲手跑起完整版三百行单文件 Agent，把下面这段蓝图发给你的编程搭档即可：

```prompt
请帮我用【Python 或 Node.js】编写一个零复杂框架依赖、单文件约 300 行即可直接在终端运行的最小 Coding Agent（使用【OpenAI 兼容接口 / Anthropic 接口】）。

请严格包含以下六个工业级 Harness 核心模块，并保持代码结构清晰、关键处附中文注释：
1. 动态 System Prompt：自动注入当前操作系统、工作目录【默认当前目录】前两层文件列表，以及工作区下的 `AGENTS.md`（若存在）；
2. 四个正交工具 Schema 与实现：`read`（带行号范围读取）、`search`（关键词搜索）、`patch`（要求目标片段唯一匹配的局部替换）、`bash`（带 30 秒超时的命令执行）；
3. 分级审批开关：`read` 和 `search` 自动执行，`patch` 和 `bash` 在终端打印预览并要求我输入 `y` 确认；
4. 输出保护与脱水：单次工具返回超过 6000 字符做头尾保留截断；超过 8 轮以前的长工具输出自动折叠为简短存根；
5. 双保险丝：单轮最大 20 步上限 + 连续 3 次完全相同工具参数调用的死循环拦截提示；
6. 附上完整的环境变量配置说明（API Key 与模型名：【填写你常用的模型名称】）及一键启动命令。
```

## 收官沉淀：高阶 Harness 设计的三条终极哲学

在合上整个模块 07 的图纸之前，让我们跳出具体的代码细节，把这十六节课凝聚成三条无论明年大模型升级到第几代都绝不过时的 **底座架构心法**：

1. **给模型减负，而不是添乱**：新手总想往底座里塞五十个工具、十万字背景资料，生怕模型不够用；高手都在拼命做减法——只留四把最顺手的刀，随时刮干净案板上的陈旧废料。**模型的视野越干净，它的有效智商就越高。**
2. **确定性的逻辑归代码，模糊的推理判断归模型**：算行号、截断超长日志、抓重复死循环、拍文件快照、拦截高危命令——凡是能用十行确定性代码百分之百算准的事，绝不写进提示词里求着大模型「自觉遵守」；把模型宝贵的推理算力，全留给理解人类意图、定位复杂病灶与权衡架构方案。
3. **永远假设错误一定会发生，提前留好退路**：哪怕是最顶级的模型，也一定会偶尔看串行号、理解偏需求、写出带小瑕疵的补丁。优秀的底座从不赌「一把全对」，而是用可读的报错帮模型自愈、用影子检查点给人类备好后悔药、用规则闭环把今天的跟头变成明天的护栏。

---

祝贺你！跨过这座硬核底座大山，你不仅看透了顶尖 AI 工具引擎盖下的奥秘，更拥有了驾驭 AI 造出复杂真软件的硬实力。

但请先回忆一个扎心的场景：你花周末做出一款功能扎实、逻辑严密的小产品，满怀期待发到社群——别人点开看到刺眼的蓝紫渐变大字、挤作一团毫无呼吸感的卡片、干瘪生硬的报错弹窗，三秒钟就划走了，心里还飘过一句：**「哦，又是一个廉价的 AI 塑料玩具。」**

硬核底座决定了作品 **「能不能稳稳跑起来」**，而审美质感决定了人们 **「愿不愿意看第一眼、敢不敢交出信任」**。下一大模块——**模块 08 · 审美工程**，我们将彻底撕掉廉价的「AI 塑料感」，把「好品味」拆解成人人可掌握的视觉与交互工程学，让你的作品不仅内核强悍，更能一眼惊艳！