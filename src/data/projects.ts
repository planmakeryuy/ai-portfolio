export type Project = {
  title: string;
  summary: string;
  date: string;
  category: 'web' | 'automation' | 'writing';
  categoryLabel: string;
  tags: string[];
  tools: string[];
  cover: string;
  emoji: string;
  status: '已完成' | '进行中';
  featured?: boolean;
};

export const projects: Project[] = [
  {
    title: 'AI 手作集',
    summary: '就是这个站。用来记录我用 AI 做过的每一个东西，以及它们是怎么被做出来的。',
    date: '2026.12',
    category: 'web',
    categoryLabel: '网页',
    tags: ['Astro', 'Tailwind', '静态站'],
    tools: ['DeepSeek'],
    cover: 'from-[#ead9cb] via-[#ddbfa9] to-[#c99c7f]',
    emoji: '🐋',
    status: '进行中',
    featured: true,
  },
  {
    title: '每日信息简报',
    summary: '每天早上自动抓取几个信息源，用 AI 总结成一张能 30 秒读完的卡片。',
    date: '2026.11',
    category: 'automation',
    categoryLabel: '自动化',
    tags: ['Python', '定时任务', 'LLM'],
    tools: ['DeepSeek'],
    cover: 'from-[#e3e4d6] via-[#cbd0bc] to-[#aeb79c]',
    emoji: '📰',
    status: '已完成',
    featured: true,
  },
  {
    title: '读书笔记整理器',
    summary: '把随手记的零散想法交给 AI 归类、补全，汇成一篇有条理的笔记。',
    date: '2026.10',
    category: 'writing',
    categoryLabel: '写作',
    tags: ['Markdown', '提示词'],
    tools: ['Claude'],
    cover: 'from-[#f0e5d0] via-[#e2cba3] to-[#cdaf7e]',
    emoji: '📚',
    status: '已完成',
  },
  {
    title: '桌面小助手',
    summary: '一个常驻桌面的小工具，帮我记待办、查日程，顺便提醒喝水。',
    date: '2026.09',
    category: 'automation',
    categoryLabel: '自动化',
    tags: ['Electron', 'Python'],
    tools: ['Claude Code', 'DeepSeek'],
    cover: 'from-[#e1e8e3] via-[#c4d2c8] to-[#a3b7ab]',
    emoji: '🖥️',
    status: '进行中',
  },
  {
    title: '个人导航页',
    summary: '把每天要打开的站点收进一个干净的页面，带搜索和几个顺手的小组件。',
    date: '2026.08',
    category: 'web',
    categoryLabel: '网页',
    tags: ['React', 'Vite'],
    tools: ['Claude Code'],
    cover: 'from-[#ede0dd] via-[#dbc1b9] to-[#c49e93]',
    emoji: '🧭',
    status: '已完成',
  },
  {
    title: '短篇小说练笔',
    summary: '和 AI 一人一句往下写的实验，保存对话过程，看看故事会走向哪里。',
    date: '2026.07',
    category: 'writing',
    categoryLabel: '写作',
    tags: ['创意写作', '对话'],
    tools: ['GPT'],
    cover: 'from-[#e4e2ea] via-[#cbc6d7] to-[#ada4bf]',
    emoji: '✍️',
    status: '已完成',
  },
];

export const logs = [
  { date: '2026-12-15', text: '搭好了这个作品集的第一版，先放几个示例作品进去。' },
  { date: '2026-11-20', text: '把每日简报从手动整理改成了定时任务，省下每天早上十分钟。' },
  { date: '2026-10-02', text: '试了用 AI 整理读书笔记，第一次觉得「整理」这件事没那么烦了。' },
];
