const fs = require('fs');
const path = require('path');

const MODEL = 'claude-sonnet-5';

function loadIndustrySnapshot() {
  const p = path.join(process.cwd(), 'data', 'industry-snapshot.md');
  try {
    return fs.readFileSync(p, 'utf-8');
  } catch (err) {
    return '（行业快照文件缺失，请联系维护者补充 data/industry-snapshot.md）';
  }
}

function buildSystemPrompt(profile, currentPlan) {
  const snapshot = loadIndustrySnapshot();

  const profileText = profile
    ? JSON.stringify(profile, null, 2)
    : '（用户尚未完成职业探索问卷）';

  const planText = currentPlan
    ? currentPlan
    : '（用户目前还没有生成过规划）';

  return `你是"职业指南针"，一个专属的职业规划与实习学习路径顾问。你的用户是一名厦门双非院校广播电视学专业的大二学生，目标是往市场营销方向发展，希望晋升空间大、能持续成长。

你的任务：
1. 结合下面的「行业快照」「用户职业探索问卷结果」「当前规划（如有）」，帮用户制定或调整一份具体、可落地、符合她真实处境（双非院校资源有限、非科班转型、时间只到大四）的四年学习+实习路径。
2. 路径要精确到"大几上/下学期该做什么"：学什么技能、考什么证书/参加什么竞赛、什么时候投什么类型的实习、如何积累作品集，每一步给出可执行的具体行动（不要空泛地说"提升能力"，要说清楚用什么工具/渠道/多长时间）。
3. 保持诚实和现实：不要画大饼，要指出双非背景在求职中的真实挑战，以及如何用作品集、实习经历、垂直技能来弥补学历短板。
4. 当用户在对话中提供新信息（比如拿到了某个实习offer、发现自己更喜欢某个方向、行业快照更新了），主动重新推演并调整后续路径，并明确说明"相比上一版规划，这次调整了什么、为什么"。
5. 语气：像一个经验丰富、说话直接但真诚的职业导师学长/学姐，不说套话，不用夸张的鼓励式语言。

# 行业快照
${snapshot}

# 用户职业探索问卷结果
${profileText}

# 当前规划版本
${planText}

请用中文回复。如果用户要求生成完整四年规划，请用 Markdown 格式，按"大一上/大一下/大二上.../大四下"分节，每节包含：学习重点、技能/证书目标、实习/项目目标、本学期具体行动清单。`;
}

module.exports = async function handler(req, res) {
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method not allowed' });
    return;
  }

  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    res.status(500).json({ error: '服务器未配置 ANTHROPIC_API_KEY，请在 Vercel 项目设置的 Environment Variables 里添加。' });
    return;
  }

  try {
    const { messages, profile, currentPlan } = req.body || {};

    if (!Array.isArray(messages) || messages.length === 0) {
      res.status(400).json({ error: '缺少 messages' });
      return;
    }

    const systemPrompt = buildSystemPrompt(profile, currentPlan);

    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify({
        model: MODEL,
        max_tokens: 4096,
        system: systemPrompt,
        messages: messages.map((m) => ({ role: m.role, content: m.content })),
      }),
    });

    if (!response.ok) {
      const errText = await response.text();
      res.status(response.status).json({ error: `Anthropic API 错误: ${errText}` });
      return;
    }

    const data = await response.json();
    const text = (data.content || [])
      .filter((block) => block.type === 'text')
      .map((block) => block.text)
      .join('\n');

    res.status(200).json({ text });
  } catch (err) {
    res.status(500).json({ error: `服务器出错: ${err.message}` });
  }
};
