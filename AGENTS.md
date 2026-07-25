# 项目背景（给接手的 AI 编程助手看）

这是"职业指南针"——一个帮广播电视学学生规划"转型市场营销"四年学习+实习路径的工具。使用者**没有编程背景**，所有代码改动、部署、账号操作都需要 AI 助手手把手指导（给出具体点击步骤，而不是假设用户会用终端/命令行）。

## 项目是什么

- 纯静态前端（HTML/CSS/原生JS，无构建流程）+ 1 个 Vercel Serverless 函数做后端代理
- 部署在 Vercel，免费额度内运行，通过手机浏览器访问
- 线上地址：https://c-ds.vercel.app
- GitHub 仓库：https://github.com/Chengdashi090716/C-DS

## 目录结构

- `index.html` / `style.css` / `app.js`：前端页面，四个 tab（问卷/规划/对话/历史），数据存在浏览器 `localStorage`（没有数据库，换设备/清缓存数据会丢失，目前是已知限制）
- `api/chat.js`：Serverless 函数，代理调用 DeepSeek API（`https://api.deepseek.com/chat/completions`，模型 `deepseek-chat`），系统提示词在这个文件里拼装，会读取 `data/industry-snapshot.md` 注入
- `data/industry-snapshot.md`：行业趋势快照，**每 6-12 个月需要人工联网调研后更新**，这是"实时性"的核心机制——不是自动爬虫，而是每隔一段时间由 AI 助手联网搜索后重写这份文件

## 关键约定

- 环境变量 `DEEPSEEK_API_KEY` 配置在 Vercel 项目的 Environment Variables 里（不在代码/仓库中），用户的 key 由她自己在 DeepSeek 平台申请充值（支付宝/微信充值，因为她没有国际信用卡，无法使用 Anthropic/OpenAI 官方计费）
- 问卷题目在 `app.js` 顶部 `QUESTIONS` 数组，1-9 题目前全部为多选或文本题（用户明确要求过全部改为多选，`type: 'multi'`），打分逻辑 `collectQuizAnswers()` 天然兼容多选，不需要额外改造
- git 远程仓库用 SSH 方式连接（已在 GitHub 添加过本机公钥），push 不需要用户提供密码/token
- 每次改完代码，`git push` 到 `main` 分支后 Vercel 会自动重新构建部署，无需手动操作

## 和用户协作时要注意

- 她完全不懂代码，任何需要她本人操作的步骤（比如去某个网站点某个按钮）都要给出**具体到点击哪个按钮**的截图级别指引，不要用"配置一下xxx"这种模糊说法
- 涉及账号密码/API Key/Token，提醒她不要在对话里长期暴露，用完建议她去源头撤销/重新生成
- 她的目标方向：厦门双非院校广播电视学专业，转型市场营销，看重"晋升空间大、能持续成长"，四年规划要具体可落地（精确到学期级别的行动清单），不要空泛鼓励式的话术
- 每 6-12 个月的例行维护动作是：联网调研当下营销行业趋势 → 改写 `data/industry-snapshot.md` → commit & push，之后生成的规划会自动用上新信息
