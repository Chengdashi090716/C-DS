# 职业指南针 · 四年营销转型路径规划工具

面向广播电视学专业、目标转型市场营销方向的学生，提供：职业探索问卷、AI生成四年学习+实习路径、持续对话追问调整、规划版本历史。

## 目录结构

- `index.html` / `style.css` / `app.js`：前端页面（纯静态，无需构建）
- `api/chat.js`：Vercel Serverless 函数，代理调用 DeepSeek API（保护你的 API Key 不暴露给浏览器）
- `data/industry-snapshot.md`：行业趋势快照，每 6-12 个月人工更新一次，AI 生成规划时会读取这份文件

## 部署步骤（首次上线）

1. 把这个文件夹推送到你的 GitHub 仓库
2. 在 Vercel 里 "Add New Project" → 选择这个仓库 → 直接 Deploy（无需改任何构建设置）
3. 部署完成后，进入 Vercel 项目 → Settings → Environment Variables，添加：
   - Key: `DEEPSEEK_API_KEY`
   - Value: 你在 platform.deepseek.com 申请的 API Key（`sk-...`）
4. 添加完环境变量后，回到 Deployments，点最新一条部署右侧的 "..." → Redeploy（环境变量只有重新部署后才会生效）
5. 部署成功后会得到一个 `https://xxx.vercel.app` 网址，手机浏览器打开，可以"添加到主屏幕"

## 日常更新（每 6-12 个月）

回到 Claude Code 里说："帮我重新调研一下营销行业趋势，更新 data/industry-snapshot.md"，Claude 会联网调研并改写这份文件。改完后：

```
git add data/industry-snapshot.md
git commit -m "更新行业快照"
git push
```

Vercel 检测到 GitHub 有新提交，会自动重新部署，之后生成的规划都会用上最新的行业信息。

## 本地预览（可选）

如果之后想在自己电脑上先看效果再部署，可以用 Vercel CLI：

```
npm i -g vercel
vercel dev
```
