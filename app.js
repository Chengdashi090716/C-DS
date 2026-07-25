// ---------- 数据：职业探索问卷 ----------
const QUESTIONS = [
  {
    id: 'q1',
    text: '一个项目做完，最让你有成就感的部分是？（可多选）',
    type: 'multi',
    options: [
      { v: 'content', t: '想出来的选题/文案/画面被很多人喜欢' },
      { v: 'data', t: '看数据发现规律，把转化率做上去了' },
      { v: 'brand', t: '整个项目的故事和调性是我定的基调' },
      { v: 'ads', t: '搞定了合作方/客户，项目顺利落地' },
      { v: 'ecom', t: '直接看到订单/销量涨了' },
    ],
  },
  {
    id: 'q2',
    text: '在广播电视学的课程/作业里，你相对更擅长（或更喜欢）哪一类？（可多选）',
    type: 'multi',
    options: [
      { v: 'content', t: '拍摄剪辑、短视频/图文内容创作' },
      { v: 'brand', t: '策划提案、讲故事、做整体创意' },
      { v: 'data', t: '收视率/传播效果分析、数据类作业' },
      { v: 'ads', t: '组织协调、对外沟通、活动执行' },
    ],
  },
  {
    id: 'q3',
    text: '如果要你每天面对，你更能接受哪种工作节奏？（可多选）',
    type: 'multi',
    options: [
      { v: 'content', t: '内容日更、追热点，变化快但有创作乐趣' },
      { v: 'data', t: '盯数据报表、做AB测试，偏理性重复但精细' },
      { v: 'brand', t: '周期性做大项目/campaign，前期烧脑后期爆发' },
      { v: 'ads', t: '经常见客户、开会、协调资源，社交量大' },
    ],
  },
  {
    id: 'q4',
    text: '对"数字和逻辑"类工作（Excel、数据分析、投放优化）的感觉是？（可多选）',
    type: 'multi',
    options: [
      { v: 'data', t: '还挺喜欢的，愿意深入学' },
      { v: 'mid', t: '能接受，但不是强项' },
      { v: 'content', t: '尽量少碰，更想做内容/创意类工作' },
    ],
  },
  {
    id: 'q5',
    text: '对"陌生社交/谈合作/对接资源"这类事，你的感觉是？（可多选）',
    type: 'multi',
    options: [
      { v: 'ads', t: '不排斥，甚至有点擅长' },
      { v: 'mid', t: '能做，但更喜欢先把内容/专业能力做好' },
      { v: 'content', t: '比较不适应，更喜欢埋头产出内容' },
    ],
  },
  {
    id: 'q6',
    text: '关于晋升，你更看重哪种成长曲线？（可多选）',
    type: 'multi',
    options: [
      { v: 'data', t: '专业壁垒高、天花板高，愿意先苦后甜（数据/增长方向）' },
      { v: 'brand', t: '综合能力强、有大局观，走管理路线（品牌方向）' },
      { v: 'content', t: '上手快、能尽早看到成果，边做边成长（内容/新媒体方向）' },
      { v: 'ecom', t: '业绩导向、成长速度直接和结果挂钩（私域/电商方向）' },
    ],
  },
  {
    id: 'q7',
    text: '目前你的技能自评',
    type: 'multi',
    options: [
      { v: 'shoot', t: '拍摄/运镜' },
      { v: 'edit', t: '剪辑（PR/剪映等）' },
      { v: 'write', t: '文案/脚本写作' },
      { v: 'design', t: '基础设计（PS/AI/Figma）' },
      { v: 'data', t: '数据分析/Excel' },
      { v: 'speak', t: '公开表达/主持/镜头感' },
      { v: 'ai', t: 'AI工具使用（ChatGPT/Claude等）' },
      { v: 'none', t: '以上都还比较薄弱，刚起步' },
    ],
  },
  {
    id: 'q8',
    text: '目前有没有已经在做的自媒体账号、社团、学生组织经历？（简单描述，没有也没关系，可留空）',
    type: 'text',
  },
  {
    id: 'q9',
    text: '毕业后更倾向的城市/行业方向？（比如：留厦门、去一线城市大厂、回老家、进国企/事业单位等，没想清楚也可以写"还没想好"）',
    type: 'text',
  },
];

const TRACK_NAMES = {
  content: '内容营销 / 新媒体运营',
  brand: '品牌营销',
  data: '数据 / 增长营销',
  ads: '广告 / 媒介策划',
  ecom: '私域 / 电商营销',
  mid: '综合/待定',
  none: '基础薄弱，待起步',
};

// ---------- 状态存储 ----------
const store = {
  get profile() { return JSON.parse(localStorage.getItem('cc_profile') || 'null'); },
  set profile(v) { localStorage.setItem('cc_profile', JSON.stringify(v)); },
  get planHistory() { return JSON.parse(localStorage.getItem('cc_plan_history') || '[]'); },
  set planHistory(v) { localStorage.setItem('cc_plan_history', JSON.stringify(v)); },
  get currentPlan() { const h = this.planHistory; return h.length ? h[h.length - 1] : null; },
  get chatHistory() { return JSON.parse(localStorage.getItem('cc_chat_history') || '[]'); },
  set chatHistory(v) { localStorage.setItem('cc_chat_history', JSON.stringify(v)); },
};

// ---------- 问卷渲染 ----------
function renderQuiz() {
  const form = document.getElementById('quiz-form');
  form.innerHTML = '';
  QUESTIONS.forEach((q) => {
    const div = document.createElement('div');
    div.className = 'question';
    const p = document.createElement('p');
    p.className = 'q-text';
    p.textContent = q.text;
    div.appendChild(p);

    if (q.type === 'text') {
      const wrap = document.createElement('div');
      wrap.className = 'free-text';
      const ta = document.createElement('textarea');
      ta.rows = 2;
      ta.name = q.id;
      wrap.appendChild(ta);
      div.appendChild(wrap);
    } else {
      const opts = document.createElement('div');
      opts.className = 'options';
      q.options.forEach((opt) => {
        const label = document.createElement('label');
        label.className = 'option-label';
        const input = document.createElement('input');
        input.type = q.type === 'multi' ? 'checkbox' : 'radio';
        input.name = q.id;
        input.value = opt.v;
        label.appendChild(input);
        label.appendChild(document.createTextNode(opt.t));
        opts.appendChild(label);
      });
      div.appendChild(opts);
    }
    form.appendChild(div);
  });
}

function collectQuizAnswers() {
  const scores = { content: 0, brand: 0, data: 0, ads: 0, ecom: 0 };
  const skills = [];
  let freeText = {};

  QUESTIONS.forEach((q) => {
    if (q.type === 'text') {
      const el = document.querySelector(`textarea[name="${q.id}"]`);
      freeText[q.id] = el ? el.value.trim() : '';
      return;
    }
    const inputs = document.querySelectorAll(`input[name="${q.id}"]:checked`);
    inputs.forEach((inp) => {
      if (q.id === 'q7') { skills.push(inp.value); return; }
      if (scores[inp.value] !== undefined) scores[inp.value] += 1;
    });
  });

  const sortedTracks = Object.entries(scores).sort((a, b) => b[1] - a[1]).map(([k]) => k);

  return {
    trackScores: scores,
    topTracks: sortedTracks.slice(0, 2).map((k) => TRACK_NAMES[k]),
    skills,
    experience: freeText.q8 || '',
    goalCity: freeText.q9 || '',
    filledAt: new Date().toISOString(),
  };
}

// ---------- Tab 切换 ----------
function switchView(view) {
  document.querySelectorAll('.view').forEach((v) => v.classList.add('hidden'));
  document.getElementById(`view-${view}`).classList.remove('hidden');
  document.querySelectorAll('.tab-btn').forEach((b) => b.classList.toggle('active', b.dataset.view === view));
  if (view === 'plan') renderPlan();
  if (view === 'chat') renderChat();
  if (view === 'history') renderHistory();
}

document.querySelectorAll('.tab-btn').forEach((btn) => {
  btn.addEventListener('click', () => switchView(btn.dataset.view));
});

// ---------- Loading ----------
function setLoading(on, text) {
  const overlay = document.getElementById('loading-overlay');
  overlay.classList.toggle('hidden', !on);
  if (text) document.getElementById('loading-text').textContent = text;
}

// ---------- API 调用 ----------
async function callAI(messages) {
  const res = await fetch('/api/chat', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({
      messages,
      profile: store.profile,
      currentPlan: store.currentPlan ? store.currentPlan.text : null,
    }),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || '请求失败');
  return data.text;
}

// ---------- 问卷提交 ----------
document.getElementById('quiz-submit').addEventListener('click', async () => {
  const profile = collectQuizAnswers();
  store.profile = profile;

  setLoading(true, 'AI 正在根据你的问卷结果生成第一份四年规划…（大约15-30秒）');
  try {
    const text = await callAI([
      { role: 'user', content: '这是我第一次填写问卷，请根据我的档案和行业快照，帮我生成一份完整的四年学习+实习路径规划。' },
    ]);
    const history = store.planHistory;
    history.push({ date: new Date().toISOString(), text, note: '首次生成（基于职业探索问卷）' });
    store.planHistory = history;
    switchView('plan');
  } catch (e) {
    alert('生成失败：' + e.message);
  } finally {
    setLoading(false);
  }
});

// ---------- 规划页 ----------
function renderPlan() {
  const plan = store.currentPlan;
  const content = document.getElementById('plan-content');
  const dateEl = document.getElementById('plan-date');
  if (!plan) {
    content.innerHTML = '<p class="hint">你还没有生成规划，先去"问卷"页完成职业探索问卷吧。</p>';
    dateEl.textContent = '';
    return;
  }
  content.innerHTML = marked.parse(plan.text);
  dateEl.textContent = '更新于 ' + new Date(plan.date).toLocaleString('zh-CN');
}

document.getElementById('regen-plan').addEventListener('click', async () => {
  if (!store.profile) { alert('请先完成问卷'); switchView('quiz'); return; }
  setLoading(true, 'AI 正在结合最新行业快照重新推演你的规划…');
  try {
    const text = await callAI([
      { role: 'user', content: '请结合最新的行业快照和我的对话历史，重新生成一份更新版的四年规划，并说明这次相比上一版做了哪些调整、为什么。' },
    ]);
    const history = store.planHistory;
    history.push({ date: new Date().toISOString(), text, note: '手动重新生成' });
    store.planHistory = history;
    renderPlan();
  } catch (e) {
    alert('生成失败：' + e.message);
  } finally {
    setLoading(false);
  }
});

document.getElementById('plan-correction-send').addEventListener('click', async () => {
  const input = document.getElementById('plan-correction-input');
  const text = input.value.trim();
  if (!text) return;
  if (!store.profile) { alert('请先完成问卷'); switchView('quiz'); return; }

  const userMsg = `我要纠正之前档案/规划里不准确的信息：${text}。请结合这个纠正重新生成一份准确的四年规划，并说明相比上一版做了哪些调整。`;

  const history = store.chatHistory;
  history.push({ role: 'user', content: userMsg });
  store.chatHistory = history;

  setLoading(true, 'AI 正在根据你的纠正重新调整规划…');
  try {
    const reply = await callAI(history.map((m) => ({ role: m.role, content: m.content })));
    const h2 = store.chatHistory;
    h2.push({ role: 'assistant', content: reply });
    store.chatHistory = h2;

    const planHist = store.planHistory;
    planHist.push({ date: new Date().toISOString(), text: reply, note: '根据用户纠正信息重新生成' });
    store.planHistory = planHist;

    input.value = '';
    renderPlan();
  } catch (e) {
    alert('提交失败：' + e.message);
  } finally {
    setLoading(false);
  }
});

// ---------- 对话页 ----------
function renderChat() {
  const log = document.getElementById('chat-log');
  log.innerHTML = '';
  store.chatHistory.forEach((m) => {
    const div = document.createElement('div');
    div.className = 'msg ' + m.role;
    div.innerHTML = m.role === 'assistant' ? marked.parse(m.content) : escapeHtml(m.content);
    log.appendChild(div);
  });
  log.scrollTop = log.scrollHeight;
}

function escapeHtml(s) {
  const d = document.createElement('div');
  d.textContent = s;
  return d.innerHTML;
}

document.getElementById('chat-send').addEventListener('click', async () => {
  const input = document.getElementById('chat-input');
  const text = input.value.trim();
  if (!text) return;
  if (!store.profile) { alert('请先完成问卷'); switchView('quiz'); return; }

  const history = store.chatHistory;
  history.push({ role: 'user', content: text });
  store.chatHistory = history;
  input.value = '';
  renderChat();

  setLoading(true, 'AI 正在思考…');
  try {
    const reply = await callAI(history.map((m) => ({ role: m.role, content: m.content })));
    const h2 = store.chatHistory;
    h2.push({ role: 'assistant', content: reply });
    store.chatHistory = h2;
    renderChat();
  } catch (e) {
    alert('发送失败：' + e.message);
  } finally {
    setLoading(false);
  }
});

// ---------- 历史页 ----------
function renderHistory() {
  const list = document.getElementById('history-list');
  const history = [...store.planHistory].reverse();
  if (!history.length) {
    list.innerHTML = '<p class="hint">暂无历史版本。</p>';
    return;
  }
  list.innerHTML = '';
  history.forEach((item, idx) => {
    const div = document.createElement('div');
    div.className = 'history-item';
    const realIdx = store.planHistory.length - 1 - idx;
    div.innerHTML = `
      <div class="hdate">${new Date(item.date).toLocaleString('zh-CN')} · ${item.note || ''}</div>
      <button class="btn secondary view-history-btn" data-idx="${realIdx}">查看这个版本</button>
    `;
    list.appendChild(div);
  });
  list.querySelectorAll('.view-history-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = store.planHistory[Number(btn.dataset.idx)];
      alert(''); // no-op to avoid confusion
      const win = document.getElementById('plan-content');
      switchView('plan');
      win.innerHTML = marked.parse(item.text);
      document.getElementById('plan-date').textContent = '历史版本 · ' + new Date(item.date).toLocaleString('zh-CN');
    });
  });
}

// ---------- 初始化 ----------
renderQuiz();
if (store.profile && store.planHistory.length) {
  switchView('plan');
} else {
  switchView('quiz');
}
