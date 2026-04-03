export const STORAGE_KEY = "adhd-support-app-state-v3";
export const PREVIEW_NOW = new Date("2026-04-02T19:10:00+08:00");

export const stateMix = [
  { label: "低唤醒", value: 28, tone: "low" },
  { label: "稳定", value: 47, tone: "steady" },
  { label: "过载", value: 25, tone: "high" },
];

export const timelineEvents = [
  {
    id: "desk-start",
    time: "09:10",
    title: "开始进入工作位",
    summary: "状态稳定，适合启动轻量任务。",
    tone: "steady",
    squeeze: {
      summary: "过去 15 分钟捏压维持在 9-11 次/分钟，节奏比较自然。",
      density: [9, 10, 11],
    },
  },
  {
    id: "attention-dip",
    time: "10:40",
    title: "注意力开始下滑",
    summary: "过去 20 分钟捏压变少，进入低唤醒趋势。",
    tone: "low",
    squeeze: {
      summary: "过去 15 分钟捏压从 10 次/分钟降到 4 次/分钟，刺激输入明显变少。",
      density: [10, 7, 4],
    },
  },
  {
    id: "meeting-overload",
    time: "14:20",
    title: "连续会议后过载抬升",
    summary: "HRV 波动变大，系统建议先做 30 秒呼吸练习。",
    tone: "high",
    squeeze: {
      summary: "过去 15 分钟捏压频率从 12 次/分钟降至 3 次/分钟，缓冲行为明显减少。",
      density: [12, 8, 3],
    },
  },
  {
    id: "recovered",
    time: "16:05",
    title: "恢复到稳定区间",
    summary: "完成呼吸训练后 12 分钟内状态回稳。",
    tone: "steady",
    squeeze: {
      summary: "训练后捏压逐步回到 8-9 次/分钟，节奏恢复平稳。",
      density: [4, 7, 9],
    },
  },
];

export const weeklyTrend = [
  { day: "一", steady: 62, low: 18, high: 20 },
  { day: "二", steady: 55, low: 24, high: 21 },
  { day: "三", steady: 69, low: 16, high: 15 },
  { day: "四", steady: 48, low: 22, high: 30 },
  { day: "五", steady: 64, low: 14, high: 22 },
  { day: "六", steady: 52, low: 28, high: 20 },
  { day: "日", steady: 58, low: 20, high: 22 },
];

export const taskTypeOptions = ["工作", "学习", "家务", "社交", "创作"];
export const sensitivityOptions = ["温和", "适中", "积极"];
export const followUpOptions = ["已回稳", "未改善", "未响应"];
export const eventFeelingOptions = ["紧张", "散漫", "还好", "有些焦虑"];
export const trainingFeedbackOptions = ["平稳一点了", "还是有些绷", "想再做一次", "准备回到任务"];

export const fontScaleOptions = [
  { id: "standard", label: "标准", scale: 1 },
  { id: "large", label: "较大", scale: 1.08 },
  { id: "max", label: "最大", scale: 1.16 },
];

export const feelingOptions = [
  {
    id: "scattered",
    label: "有点散",
    tone: "low",
    heroTitle: "你现在更像在低唤醒边缘。",
    heroBody: "先用一点点身体动作把自己叫回来，再回到任务会更省力。",
    confirmation: "已记录：有点散。系统会优先推荐启动类训练。",
    recommendedTrainingId: "movement-start",
  },
  {
    id: "steady",
    label: "比较稳",
    tone: "steady",
    heroTitle: "你现在处在相对稳定区间。",
    heroBody: "可以继续维持这段状态，做一个短训练会更容易把清晰感留住。",
    confirmation: "已记录：比较稳。系统会优先推荐维持类训练。",
    recommendedTrainingId: "body-scan",
  },
  {
    id: "tense",
    label: "有些绷",
    tone: "high",
    heroTitle: "你现在像是有点被绷紧了。",
    heroBody: "不需要马上恢复高效，先让身体从过载里退半步就很好。",
    confirmation: "已记录：有些绷。系统会优先推荐回落类训练。",
    recommendedTrainingId: "breath-reset",
  },
  {
    id: "unsure",
    label: "不太确定",
    tone: "steady",
    heroTitle: "暂时说不清也没关系。",
    heroBody: "可以先用一条更具体的引导，把注意力拉回到身体和环境。",
    confirmation: "已记录：不太确定。系统会先给你更低压力的推荐。",
    recommendedTrainingId: "sensory-grounding",
  },
];

export const trainingCategories = [
  { id: "low", label: "低唤醒" },
  { id: "overload", label: "过载" },
  { id: "steady", label: "稳态维持" },
  { id: "repair", label: "事后修复" },
];

export const trainingLibrary = [
  {
    id: "breath-reset",
    title: "30 秒呼吸回落",
    category: "overload",
    duration: "0:30",
    durationSeconds: 30,
    note: "适合会议后、社交刺激后或感官过载时快速降压。",
    tone: "high",
    hasAudio: true,
    type: "breathing",
    subtitle: "跟着节奏吸气、停顿、呼气。",
    phases: [
      { label: "吸气 4 秒", note: "慢慢把肩膀放下，不需要把胸口撑得很满。", seconds: 4 },
      { label: "停顿 2 秒", note: "轻轻停一拍，让注意力回到身体边界。", seconds: 2 },
      { label: "呼气 4 秒", note: "想象把绷紧感向下放掉，慢一点也没关系。", seconds: 4 },
    ],
  },
  {
    id: "sensory-grounding",
    title: "感官回落",
    category: "overload",
    duration: "1:00",
    durationSeconds: 60,
    note: "5-4-3-2-1 感官着陆法，帮助从感官过载中慢慢退出。",
    tone: "high",
    hasAudio: false,
    type: "sensory",
    subtitle: "一步一步把注意力拉回眼前。",
    prompts: [
      "说出 5 个你现在看到的东西。",
      "留意 4 个你现在听得到的声音。",
      "找到 3 个身体正在接触到的点。",
      "辨认 2 个此刻能闻到的味道或气味。",
      "对自己说 1 句正在发生的事实，例如“我现在在这里”。",
    ],
  },
  {
    id: "body-scan",
    title: "身体扫描",
    category: "steady",
    duration: "2:00",
    durationSeconds: 120,
    note: "从脚到头快速扫描，找到绷紧的位置，轻轻松开一点。",
    tone: "steady",
    hasAudio: true,
    type: "scan",
    subtitle: "适合稳住状态，也适合在绷紧前先做一次预防。",
    prompts: [
      "脚底踩稳地面，注意脚趾有没有悄悄蜷起来。",
      "膝盖和大腿放松一点，不用一直顶着力。",
      "把注意力移到腹部，试试看让呼吸落得更低一点。",
      "检查肩膀和下巴，把咬紧的地方松一毫米。",
      "最后把目光放回眼前，确认你还在这里。",
    ],
  },
  {
    id: "movement-start",
    title: "轻运动启动",
    category: "low",
    duration: "1:00",
    durationSeconds: 60,
    note: "5 次开合跳 + 10 秒原地踏步 + 3 次深呼吸，用最小动作唤醒身体。",
    tone: "low",
    hasAudio: false,
    type: "movement",
    subtitle: "先动起来一点点，再谈开始任务。",
    prompts: [
      "做 5 次轻量开合跳，动作小一点也可以。",
      "接 10 秒原地踏步，让身体热起来。",
      "最后做 3 次深呼吸，准备回到手边的任务。",
    ],
  },
  {
    id: "task-slice",
    title: "任务切片",
    category: "low",
    duration: "0:30",
    durationSeconds: 30,
    note: "只写下当前任务的第一个最小步骤，只做这一步，不想后面的。",
    tone: "low",
    hasAudio: false,
    type: "micro-task",
    subtitle: "把“开始”缩小到一条你现在就能做的动作。",
    prompts: [
      "先把任务名字写下来。",
      "只决定第一步，不决定后面。",
      "现在就做 30 秒，做完再说。",
    ],
  },
  {
    id: "self-compassion",
    title: "自责缓冲",
    category: "repair",
    duration: "1:30",
    durationSeconds: 90,
    note: "把失败归因从人格转回状态和环境，不让自责继续放大。",
    tone: "steady",
    hasAudio: true,
    type: "reflection",
    subtitle: "刚才没做到，不代表你不行。",
    prompts: [
      "刚才没做到，不等于你没有能力。",
      "更可能是状态、环境或者门槛卡住了你。",
      "先把“我不行”换成“这一步对现在的我太重了”。",
      "你不需要证明自己，只需要把下一步变轻一点。",
    ],
  },
  {
    id: "restart-now",
    title: "重新开始",
    category: "repair",
    duration: "1:00",
    durationSeconds: 60,
    note: "不需要从头来，只需要从“现在”重新开始。",
    tone: "steady",
    hasAudio: false,
    type: "restart",
    subtitle: "把视线从“已经浪费了多少”拉回“现在能做什么”。",
    prompts: [
      "不需要追回前面丢掉的时间。",
      "只要选一个此刻能做的最小动作。",
      "哪怕只是打开文档，也算重新开始。",
    ],
  },
];

export const defaultTrainingHistory = [
  { id: "h1", title: "30 秒呼吸回落", date: "今天 14:25", completed: true, feedback: "平稳一点了" },
  { id: "h2", title: "轻运动启动", date: "今天 09:15", completed: true, feedback: "准备回到任务" },
  { id: "h3", title: "感官回落", date: "昨天 16:40", completed: false, feedback: null },
];

export const defaultGoals = [
  { id: "goal-work", name: "上午 9 点进入写作模式", place: "书桌左侧锚点", time: "工作日 09:00 - 11:00", status: "进行中", completed: false },
  { id: "goal-leave", name: "出门前检查钥匙和耳机", place: "玄关提醒区", time: "每天 07:30 - 09:30", status: "稳定使用", completed: false },
  { id: "goal-night", name: "晚间 20 分钟温和收尾", place: "卧室床边", time: "每天 21:30 - 22:30", status: "本周新增", completed: false },
];

export const defaultEventNotes = {
  "meeting-overload": {
    activity: "连续项目同步会议",
    feeling: "有些焦虑",
    interrupted: true,
    outcome: "已回稳",
  },
};

export const helpItems = [
  "为什么今天没有看到完整状态图？",
  "提醒会不会太频繁？可以怎么调？",
  "手环断开之后，之前的数据会丢吗？",
  "如何理解“低唤醒”“过载”和“稳定”？",
];

export const supportArticles = [
  {
    id: "why-hard-to-start",
    title: "为什么我总是很难开始？",
    summary: "理解低唤醒不是懒，而是启动成本对你来说更高。",
    body: "当任务太大、反馈太晚、环境刺激又不够时，大脑会把“开始”识别成高成本动作。把任务缩成第一步，不是在降低标准，而是在给启动一条真正能走的路。",
  },
  {
    id: "overload-not-your-fault",
    title: "过载不是你的错",
    summary: "噪音、连续会议、社交切换都会把调节资源迅速拉空。",
    body: "过载往往不是单个事件造成的，而是很多细小刺激累积起来的结果。先回落感官和身体，再决定要不要继续，不代表逃避，而是在保护你的调节能力。",
  },
  {
    id: "not-failure",
    title: "没做到不等于失败",
    summary: "把评价从人格移回状态、门槛和环境。",
    body: "当你把一次卡住解释成“我就是不行”，下一次开始会更难。更有帮助的说法是：这一步对当时的我太重了，我需要更小的起点或更少的干扰。",
  },
  {
    id: "find-rhythm",
    title: "找到你的节奏",
    summary: "每个人的稳定时段都不同，复盘是为了找规律，不是考核自己。",
    body: "有人上午更稳，有人午后才真正清醒。看见规律的意义，不是要求自己每天都一样，而是慢慢把重要任务放到更容易成功的窗口里。",
  },
  {
    id: "band-data-reference",
    title: "手环数据只是参考",
    summary: "它帮助你看见趋势，但不会定义你今天值不值得被接住。",
    body: "数据可以提醒你“好像有点变了”，真正重要的仍然是你的主观感受。手动标记、补记事件、训练反馈，都是让系统更贴近你自己的方式。",
  },
];

export const resonanceSeedPosts = [
  { id: "r1", quote: "今天也是一上午什么都没做就过去了，但我下午还是重新开了一次。", tag: "重新开始" },
  { id: "r2", quote: "我以前会把过载当成自己脆弱，现在会先让耳朵和肩膀安静下来。", tag: "过载回落" },
  { id: "r3", quote: "把任务缩成“先写标题”之后，开始这件事真的没那么吓人了。", tag: "任务切片" },
];

export const defaultRules = [
  {
    id: "rule-1",
    scope: "周一到周五",
    window: "14:00 - 15:00",
    condition: "HRV 波动抬升",
    action: "提醒做呼吸训练",
  },
];

export const rhythmHeatmap = [
  ["高", "高", "中", "低"],
  ["高", "中", "中", "低"],
  ["高", "高", "中", "低"],
  ["中", "中", "低", "低"],
  ["高", "中", "中", "低"],
  ["中", "中", "低", "低"],
  ["中", "低", "低", "低"],
];

export const tabs = [
  { id: "home", label: "首页" },
  { id: "today", label: "今日" },
  { id: "training", label: "训练" },
  { id: "weekly", label: "周报" },
  { id: "profile", label: "我的" },
];

export const screenTabMap = {
  home: "home",
  "state-detail": "home",
  alert: "home",
  "bluetooth-error": "home",
  "low-data": "home",
  today: "today",
  "event-sheet": "today",
  training: "training",
  "training-session": "training",
  "training-feedback": "training",
  "empty-training": "training",
  weekly: "weekly",
  "weekly-insight": "weekly",
  "empty-weekly": "weekly",
  profile: "profile",
  device: "profile",
  notifications: "profile",
  privacy: "profile",
  help: "profile",
  goals: "profile",
  "goal-create": "profile",
  anchor: "profile",
  resonance: "profile",
  "rhythm-profile": "profile",
  rules: "profile",
};

export const showTabBar = new Set(Object.keys(screenTabMap));

export const pageVariants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -12 },
};

export const reducedVariants = {
  initial: { opacity: 1 },
  animate: { opacity: 1 },
  exit: { opacity: 1 },
};

export function toneLabel(tone) {
  if (tone === "low") return "低唤醒";
  if (tone === "high") return "过载";
  return "稳定";
}

export function getDefaultAppData() {
  return {
    preferences: {
      wakeTime: "07:30",
      sleepTime: "23:00",
      taskTypes: ["工作", "学习"],
      sensitivity: "适中",
      weeklySummary: true,
    },
    currentFeelingId: "steady",
    feelingLoggedAt: "09:41",
    trainingHistory: defaultTrainingHistory.map((item) => ({ ...item })),
    eventNotes: { ...defaultEventNotes },
    reminderState: {
      level: "light",
      ignoredCount: 0,
      mutedToday: false,
      followUpScheduled: false,
      lastAction: "今天 14:20 已发出一次轻提醒",
    },
    goals: defaultGoals.map((goal) => ({ ...goal })),
    fontScale: "standard",
    resonancePosts: resonanceSeedPosts.map((post) => ({ ...post })),
    rules: defaultRules.map((rule) => ({ ...rule })),
  };
}

export function loadAppData() {
  const defaults = getDefaultAppData();

  if (typeof window === "undefined") {
    return defaults;
  }

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);

    if (!raw) {
      return defaults;
    }

    const parsed = JSON.parse(raw);

    return {
      ...defaults,
      ...parsed,
      preferences: {
        ...defaults.preferences,
        ...(parsed.preferences || {}),
      },
      reminderState: {
        ...defaults.reminderState,
        ...(parsed.reminderState || {}),
      },
      trainingHistory: parsed.trainingHistory || defaults.trainingHistory,
      eventNotes: parsed.eventNotes || defaults.eventNotes,
      goals: parsed.goals || defaults.goals,
      resonancePosts: parsed.resonancePosts || defaults.resonancePosts,
      rules: parsed.rules || defaults.rules,
    };
  } catch {
    return defaults;
  }
}

export function formatDuration(totalSeconds) {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${minutes}:${String(seconds).padStart(2, "0")}`;
}

export function getFeelingMeta(feelingId) {
  return feelingOptions.find((item) => item.id === feelingId) || feelingOptions[1];
}

export function getTrainingById(trainingId) {
  return trainingLibrary.find((item) => item.id === trainingId) || trainingLibrary[0];
}

export function getFeedbackFeeling(feedback) {
  if (feedback === "还是有些绷") return "tense";
  if (feedback === "想再做一次") return "unsure";
  if (feedback === "准备回到任务") return "steady";
  return "steady";
}

export function getRecommendedTraining(feelingId) {
  const feeling = getFeelingMeta(feelingId);
  return getTrainingById(feeling.recommendedTrainingId);
}

export function getReminderCopy(reminderState) {
  if (reminderState.mutedToday) {
    return {
      tone: "steady",
      levelLabel: "今日降频",
      title: "今天同类提醒已经自动安静一点了。",
      body: "你连续忽略了两次提醒，系统会先降低当天同类提醒频率，避免追着你跑。",
    };
  }

  if (reminderState.level === "standard") {
    return {
      tone: "high",
      levelLabel: "已升级",
      title: "提醒已经升级成更明确一点的弹窗。",
      body: "因为第一次轻提醒没有被响应，系统改用更清晰的方式出现一次，但今天不会无限加码。",
    };
  }

  if (reminderState.level === "elevated") {
    return {
      tone: "high",
      levelLabel: "最后一次",
      title: "这是今天最后一次同类提醒。",
      body: "如果这次仍然没有响应，系统会把同类提醒降频到明天再说。",
    };
  }

  return {
    tone: "high",
    levelLabel: "轻提醒",
    title: "刚才系统给了你一次温和提醒。",
    body: "14:20 的会议结束后检测到过载趋势抬升，建议先做一个 30 秒呼吸回落练习。",
  };
}

export function getReviewReminder(now) {
  if (now.getDay() === 0) {
    return {
      title: "本周周报已经准备好了",
      body: "里面整理了你这周最稳的时段、容易低唤醒的窗口和最有效的训练。",
      target: "weekly",
      cta: "打开周报",
    };
  }

  if (now.getHours() >= 18) {
    return {
      title: "今天的状态轨迹已经生成，去看看？",
      body: "趁记忆还新鲜，把关键事件补记一下，系统之后会更懂你的节奏。",
      target: "today",
      cta: "查看今日",
    };
  }

  return null;
}

export function getTaskFirstStep(taskTypes) {
  if (taskTypes.includes("学习")) return "打开资料，只读第一段并划一个重点。";
  if (taskTypes.includes("创作")) return "打开文档，先写下今天想表达的一个句子。";
  if (taskTypes.includes("家务")) return "只做一个 30 秒动作，比如把桌面上最显眼的两样东西归位。";
  if (taskTypes.includes("社交")) return "先打开聊天框，输入一句最简单的问候。";
  return "打开当前文档，把今天要做的第一件事写成一行。";
}

export function getSqueezeDensityLabel(value) {
  if (value >= 10) return "高";
  if (value >= 7) return "中";
  return "低";
}
