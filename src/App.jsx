import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Activity,
  ArrowRight,
  BarChart3,
  BellRing,
  Bluetooth,
  BluetoothSearching,
  CalendarDays,
  Check,
  ChevronRight,
  CircleHelp,
  Clock3,
  CloudOff,
  HeartPulse,
  Home,
  Lock,
  MapPinned,
  RefreshCw,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Target,
  UserRound,
} from "lucide-react";

const screenGroups = [
  {
    label: "进入与绑定",
    items: [
      { id: "login", title: "登录 / 注册", note: "温暖欢迎与低门槛进入" },
      { id: "onboarding", title: "首次引导", note: "解释价值、边界与方法" },
      { id: "permissions", title: "权限授权", note: "蓝牙、通知与健康权限" },
      { id: "pairing", title: "设备绑定", note: "手环搜索与配对中" },
      { id: "pair-success", title: "绑定成功", note: "准备进入首页" },
    ],
  },
  {
    label: "核心体验",
    items: [
      { id: "home", title: "首页", note: "当前状态与建议动作" },
      { id: "state-detail", title: "状态详情", note: "解释状态形成与趋势" },
      { id: "today", title: "今日状态", note: "时间轴与状态占比" },
      { id: "event-sheet", title: "时间轴事件", note: "底部抽屉明细" },
      { id: "alert", title: "提醒落地页", note: "轻提醒与即时动作" },
    ],
  },
  {
    label: "训练与复盘",
    items: [
      { id: "training", title: "训练首页", note: "按状态推荐训练" },
      { id: "training-session", title: "训练进行页", note: "呼吸与感官引导" },
      { id: "training-feedback", title: "训练反馈", note: "记录有效性与感受" },
      { id: "weekly", title: "周报首页", note: "长期支持与正向反馈" },
      { id: "weekly-insight", title: "周趋势详情", note: "更深层的节奏洞察" },
    ],
  },
  {
    label: "目标与设置",
    items: [
      { id: "goals", title: "目标列表", note: "管理当周任务锚点" },
      { id: "goal-create", title: "新建目标", note: "轻量表单与模板" },
      { id: "anchor", title: "锚点设置", note: "位置与距离阈值" },
      { id: "profile", title: "我的", note: "个人摘要与入口" },
      { id: "device", title: "设备管理", note: "电量、同步与重连" },
      { id: "notifications", title: "提醒设置", note: "频率与时间窗" },
      { id: "privacy", title: "数据与隐私", note: "授权说明与导出" },
      { id: "help", title: "帮助与反馈", note: "FAQ 与联系支持" },
    ],
  },
  {
    label: "异常与空状态",
    items: [
      { id: "bluetooth-error", title: "蓝牙断开", note: "异常连接兜底" },
      { id: "low-data", title: "数据不足", note: "先让用户自我标记" },
      { id: "empty-weekly", title: "无周报数据", note: "鼓励继续使用" },
      { id: "empty-training", title: "无训练记录", note: "引导开始第一步" },
    ],
  },
];

const screenIndex = Object.fromEntries(
  screenGroups.flatMap((group) => group.items.map((item) => [item.id, item])),
);

const stateMix = [
  { label: "低唤醒", value: 28, tone: "low" },
  { label: "稳定", value: 47, tone: "steady" },
  { label: "过载", value: 25, tone: "high" },
];

const timelineEvents = [
  {
    time: "09:10",
    title: "开始进入工作位",
    summary: "状态稳定，适合启动轻量任务。",
    tone: "steady",
  },
  {
    time: "10:40",
    title: "注意力开始下滑",
    summary: "过去 20 分钟捏压变少，进入低唤醒趋势。",
    tone: "low",
  },
  {
    time: "14:20",
    title: "连续会议后过载抬升",
    summary: "HRV 波动变大，系统建议先做 30 秒呼吸练习。",
    tone: "high",
  },
  {
    time: "16:05",
    title: "恢复到稳定区间",
    summary: "完成呼吸训练后 12 分钟内状态回稳。",
    tone: "steady",
  },
];

const trainingCards = [
  {
    title: "30 秒呼吸回落",
    duration: "0:30",
    note: "适合会议后或感官过载时快速降压",
    tone: "high",
  },
  {
    title: "微启动练习",
    duration: "1:00",
    note: "适合低唤醒与难进入任务的时刻",
    tone: "low",
  },
  {
    title: "专注延长 3 分钟",
    duration: "3:00",
    note: "适合稳定状态下延长专注窗口",
    tone: "steady",
  },
];

const weeklyTrend = [
  { day: "一", steady: 62, low: 18, high: 20 },
  { day: "二", steady: 55, low: 24, high: 21 },
  { day: "三", steady: 69, low: 16, high: 15 },
  { day: "四", steady: 48, low: 22, high: 30 },
  { day: "五", steady: 64, low: 14, high: 22 },
  { day: "六", steady: 52, low: 28, high: 20 },
  { day: "日", steady: 58, low: 20, high: 22 },
];

const goals = [
  {
    name: "上午 9 点进入写作模式",
    place: "书桌左侧锚点",
    time: "工作日 09:00 - 11:00",
    status: "进行中",
  },
  {
    name: "出门前检查钥匙和耳机",
    place: "玄关提醒区",
    time: "每天 07:30 - 09:30",
    status: "稳定使用",
  },
  {
    name: "晚间 20 分钟温和收尾",
    place: "卧室床边",
    time: "每天 21:30 - 22:30",
    status: "本周新增",
  },
];

const helpItems = [
  "为什么今天没有看到完整状态图？",
  "提醒会不会太频繁？可以怎么调？",
  "手环断开之后，之前的数据会丢吗？",
  "如何理解“低唤醒”“过载”和“稳定”？",
];

const tabs = [
  { id: "home", label: "首页", icon: Home },
  { id: "today", label: "今日", icon: CalendarDays },
  { id: "training", label: "训练", icon: Sparkles },
  { id: "weekly", label: "周报", icon: BarChart3 },
  { id: "profile", label: "我的", icon: UserRound },
];

function normalizeScreen(nextScreen) {
  return screenIndex[nextScreen] ? nextScreen : "home";
}

function toneLabel(tone) {
  if (tone === "low") return "低唤醒";
  if (tone === "high") return "过载";
  return "稳定";
}

function App() {
  const [activeScreen, setActiveScreen] = useState(() =>
    normalizeScreen(window.location.hash.replace("#", "")),
  );
  const shouldReduceMotion = useReducedMotion();
  const currentScreen = screenIndex[activeScreen] ?? screenIndex.home;

  useEffect(() => {
    const handleHashChange = () => {
      setActiveScreen(normalizeScreen(window.location.hash.replace("#", "")));
    };

    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  useEffect(() => {
    const nextHash = `#${activeScreen}`;
    if (window.location.hash !== nextHash) {
      window.history.replaceState(null, "", nextHash);
    }
  }, [activeScreen]);

  return (
    <div className="prototype-root">
      <div className="ambient ambient-one" aria-hidden="true" />
      <div className="ambient ambient-two" aria-hidden="true" />
      <aside className="prototype-sidebar">
        <div className="brand-block">
          <span className="brand-chip">Editorial System Prototype</span>
          <h1>ADHD Support App</h1>
          <p>
            基于 checklist 的静态原型集合。所有页面均使用 mock 数据，重点验证
            App 的信息结构、编辑式排版与支持型交互语言。
          </p>
        </div>

        <div className="sidebar-scroll">
          {screenGroups.map((group) => (
            <section className="sidebar-group" key={group.label}>
              <div className="sidebar-group-title">
                <span>{group.label}</span>
                <small>{group.items.length} screens</small>
              </div>

              <div className="sidebar-group-items">
                {group.items.map((item) => (
                  <button
                    key={item.id}
                    className={`screen-button ${
                      activeScreen === item.id ? "active" : ""
                    }`}
                    onClick={() => setActiveScreen(item.id)}
                    type="button"
                  >
                    <span className="screen-button-title">{item.title}</span>
                    <span className="screen-button-note">{item.note}</span>
                  </button>
                ))}
              </div>
            </section>
          ))}
        </div>
      </aside>

      <main className="prototype-stage">
        <header className="stage-header">
          <div>
            <span className="eyebrow">Mock Data Only</span>
            <h2>系统感、编辑感、支持型移动端界面</h2>
            <p>
              以橄榄底色、浅色纸面卡片、深色信息块和等宽标签建立秩序感，
              用更克制的形态与更明确的信息重心承接 ADHD 支持场景。
            </p>
          </div>

          <div className="stage-actions">
            <div className="meta-badge">
              <span className="meta-label">当前页面</span>
              <strong>{currentScreen.title}</strong>
            </div>
            <div className="meta-badge">
              <span className="meta-label">覆盖范围</span>
              <strong>Checklist 全套</strong>
            </div>
          </div>
        </header>

        <section className="stage-grid">
          <div className="phone-preview">
            <div className="phone-frame">
              <div className="phone-notch" />
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeScreen}
                  className="phone-screen"
                  initial={
                    shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }
                  }
                  animate={{ opacity: 1, y: 0 }}
                  exit={
                    shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -12 }
                  }
                  transition={{
                    duration: shouldReduceMotion ? 0 : 0.28,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <ScreenRenderer
                    screenId={activeScreen}
                    navigate={setActiveScreen}
                  />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          <aside className="insight-panel">
            <SurfaceCard className="panel-card intro-card">
              <span className="panel-chip">Design System</span>
              <h3>编辑感、系统感、低压支持</h3>
              <p>
                以单色背景承托信息卡片，用标签化标题、强主信息和少量高饱和点缀建立辨识度。
              </p>
              <div className="swatch-row" aria-label="color swatches">
                <span className="swatch swatch-olive" />
                <span className="swatch swatch-paper" />
                <span className="swatch swatch-coral" />
                <span className="swatch swatch-yellow" />
              </div>
            </SurfaceCard>

            <SurfaceCard className="panel-card">
              <SectionTitle
                eyebrow="Current Screen"
                title={currentScreen.title}
                action={currentScreen.note}
              />
              <p className="panel-copy">
                这一页以静态展示为主，重点表达信息优先级、系统反馈方式以及卡片之间的阅读节奏，不涉及真实算法。
              </p>
              <div className="design-points">
                <DesignPoint
                  icon={<ShieldCheck size={16} />}
                  title="低压表达"
                  note="减少命令感与责备感，用客观、陪伴式信息替代绩效式提示。"
                />
                <DesignPoint
                  icon={<Activity size={16} />}
                  title="强主信息"
                  note="每个视图只突出一个重点，让状态、时间与建议动作被更快读到。"
                />
                <DesignPoint
                  icon={<SlidersHorizontal size={16} />}
                  title="系统标签"
                  note="用等宽标签、数字和色块建立秩序感，同时保留移动端的可用性。"
                />
              </div>
            </SurfaceCard>

            <SurfaceCard className="panel-card">
              <SectionTitle
                eyebrow="Prototype Notes"
                title="本轮实现内容"
                action="静态页面 + mock 数据"
              />
              <ul className="note-list">
                <li>28 个页面状态全部可通过左侧目录切换。</li>
                <li>重点页面支持内部 CTA 跳转，模拟主要用户链路。</li>
                <li>图表、时间轴、设置项和训练内容均为前端 mock。</li>
              </ul>
            </SurfaceCard>
          </aside>
        </section>
      </main>
    </div>
  );
}

function ScreenRenderer({ screenId, navigate }) {
  switch (screenId) {
    case "login":
      return <LoginScreen navigate={navigate} />;
    case "onboarding":
      return <OnboardingScreen navigate={navigate} />;
    case "permissions":
      return <PermissionsScreen navigate={navigate} />;
    case "pairing":
      return <PairingScreen navigate={navigate} />;
    case "pair-success":
      return <PairSuccessScreen navigate={navigate} />;
    case "state-detail":
      return <StateDetailScreen navigate={navigate} />;
    case "today":
      return <TodayScreen navigate={navigate} />;
    case "event-sheet":
      return <EventSheetScreen navigate={navigate} />;
    case "alert":
      return <AlertScreen navigate={navigate} />;
    case "training":
      return <TrainingScreen navigate={navigate} />;
    case "training-session":
      return <TrainingSessionScreen navigate={navigate} />;
    case "training-feedback":
      return <TrainingFeedbackScreen navigate={navigate} />;
    case "weekly":
      return <WeeklyScreen navigate={navigate} />;
    case "weekly-insight":
      return <WeeklyInsightScreen navigate={navigate} />;
    case "goals":
      return <GoalsScreen navigate={navigate} />;
    case "goal-create":
      return <GoalCreateScreen navigate={navigate} />;
    case "anchor":
      return <AnchorScreen navigate={navigate} />;
    case "profile":
      return <ProfileScreen navigate={navigate} />;
    case "device":
      return <DeviceScreen navigate={navigate} />;
    case "notifications":
      return <NotificationScreen navigate={navigate} />;
    case "privacy":
      return <PrivacyScreen navigate={navigate} />;
    case "help":
      return <HelpScreen navigate={navigate} />;
    case "bluetooth-error":
      return <BluetoothErrorScreen navigate={navigate} />;
    case "low-data":
      return <LowDataScreen navigate={navigate} />;
    case "empty-weekly":
      return <EmptyWeeklyScreen navigate={navigate} />;
    case "empty-training":
      return <EmptyTrainingScreen navigate={navigate} />;
    case "home":
    default:
      return <HomeScreen navigate={navigate} />;
  }
}

function StatusBar() {
  return (
    <div className="status-bar" aria-hidden="true">
      <span className="status-time">9:41</span>
      <div className="status-bar-icons">
        <span className="status-network">5G</span>
        <div className="signal-bars">
          <span />
          <span />
          <span />
        </div>
        <div className="battery-pill">
          <span className="battery-level" />
        </div>
      </div>
    </div>
  );
}

function ScreenScaffold({
  eyebrow,
  title,
  subtitle,
  children,
  tab,
  onBack,
  backLabel = "返回",
}) {
  return (
    <div className="screen-shell">
      <StatusBar />
      <div className={`screen-scroll ${tab ? "with-nav" : ""}`}>
        <header className="screen-header">
          {onBack ? (
            <button className="ghost-icon-button" onClick={onBack} type="button">
              <ChevronRight className="rotate-180" size={18} />
              <span>{backLabel}</span>
            </button>
          ) : null}
          <span className="eyebrow">{eyebrow}</span>
          <h3>{title}</h3>
          <p>{subtitle}</p>
        </header>
        <div className="screen-content">{children}</div>
      </div>
      {tab ? <BottomNav active={tab} /> : null}
    </div>
  );
}

function BottomNav({ active }) {
  return (
    <nav className="bottom-nav" aria-label="bottom navigation">
      {tabs.map((tab) => {
        return (
          <button
            className={`bottom-nav-item nav-tone-${tab.id} ${
              active === tab.id ? "active" : ""
            }`}
            aria-label={tab.label}
            key={tab.id}
            type="button"
          >
            <span className="bottom-nav-dot" aria-hidden="true" />
          </button>
        );
      })}
    </nav>
  );
}

function SectionTitle({ eyebrow, title, action }) {
  return (
    <div className="section-title">
      <div>
        {eyebrow ? <span className="eyebrow subtle">{eyebrow}</span> : null}
        <h4>{title}</h4>
      </div>
      {action ? <span className="section-action">{action}</span> : null}
    </div>
  );
}

function SurfaceCard({ children, className = "" }) {
  return <section className={`surface-card ${className}`}>{children}</section>;
}

function PrimaryButton({ children, onClick, icon }) {
  return (
    <button className="button-primary" onClick={onClick} type="button">
      <span>{children}</span>
      {icon ? icon : <ArrowRight size={16} />}
    </button>
  );
}

function SecondaryButton({ children, onClick }) {
  return (
    <button className="button-secondary" onClick={onClick} type="button">
      {children}
    </button>
  );
}

function TonePill({ tone, children }) {
  return <span className={`tone-pill tone-pill-${tone}`}>{children}</span>;
}

function MetricCard({ label, value, hint }) {
  return (
    <div className="metric-card">
      <span className="metric-label">{label}</span>
      <strong className="metric-value">{value}</strong>
      <small className="metric-hint">{hint}</small>
    </div>
  );
}

function ChartRing() {
  const gradient = `conic-gradient(
    var(--steady) 0deg ${stateMix[1].value * 3.6}deg,
    var(--low) ${stateMix[1].value * 3.6}deg ${
      (stateMix[1].value + stateMix[0].value) * 3.6
    }deg,
    var(--high) ${(stateMix[1].value + stateMix[0].value) * 3.6}deg 360deg
  )`;

  return (
    <div className="chart-ring-wrap">
      <div className="chart-ring" style={{ background: gradient }}>
        <div className="chart-ring-hole">
          <strong>47%</strong>
          <span>稳定时长</span>
        </div>
      </div>
      <div className="legend-list">
        {stateMix.map((item) => (
          <div className="legend-item" key={item.label}>
            <span className={`legend-dot tone-${item.tone}`} />
            <span>{item.label}</span>
            <strong>{item.value}%</strong>
          </div>
        ))}
      </div>
    </div>
  );
}

function MiniTrendChart() {
  return (
    <svg
      className="trend-chart"
      viewBox="0 0 320 110"
      role="img"
      aria-label="状态趋势图"
    >
      <defs>
        <linearGradient id="trendFill" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="rgba(201,109,78,0.42)" />
          <stop offset="100%" stopColor="rgba(201,109,78,0)" />
        </linearGradient>
      </defs>
      <path
        d="M0 88 C30 74 40 70 60 72 C80 74 96 84 118 68 C142 51 155 36 181 42 C205 48 220 74 244 70 C269 66 286 38 320 44 L320 110 L0 110 Z"
        fill="url(#trendFill)"
      />
      <path
        d="M0 88 C30 74 40 70 60 72 C80 74 96 84 118 68 C142 51 155 36 181 42 C205 48 220 74 244 70 C269 66 286 38 320 44"
        fill="none"
        stroke="var(--accent)"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="4"
      />
      {[20, 40, 60, 80].map((y) => (
        <line
          key={y}
          x1="0"
          x2="320"
          y1={y}
          y2={y}
          stroke="rgba(120, 90, 70, 0.14)"
          strokeDasharray="6 10"
        />
      ))}
    </svg>
  );
}

function StateBar({ item }) {
  return (
    <div className="state-bar-row">
      <div className="state-bar-label">
        <span className={`legend-dot tone-${item.tone}`} />
        <span>{item.label}</span>
      </div>
      <div className="state-bar-track">
        <span
          className={`state-bar-fill tone-fill-${item.tone}`}
          style={{ width: `${item.value}%` }}
        />
      </div>
      <strong>{item.value}%</strong>
    </div>
  );
}

function TimelineList() {
  return (
    <div className="timeline-list">
      {timelineEvents.map((event) => (
        <div className="timeline-item" key={`${event.time}-${event.title}`}>
          <div className={`timeline-marker tone-${event.tone}`} />
          <div className="timeline-copy">
            <div className="timeline-head">
              <strong>{event.title}</strong>
              <span>{event.time}</span>
            </div>
            <p>{event.summary}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

function ToggleRow({ icon, label, hint, enabled = true }) {
  return (
    <div className="toggle-row">
      <div className="toggle-copy">
        <div className="toggle-icon">{icon}</div>
        <div>
          <strong>{label}</strong>
          <p>{hint}</p>
        </div>
      </div>
      <span className={`toggle-switch ${enabled ? "enabled" : ""}`}>
        <span />
      </span>
    </div>
  );
}

function Tag({ children }) {
  return <span className="soft-tag">{children}</span>;
}

function DesignPoint({ icon, title, note }) {
  return (
    <div className="design-point">
      <span className="design-point-icon">{icon}</span>
      <div>
        <strong>{title}</strong>
        <p>{note}</p>
      </div>
    </div>
  );
}

function LoginScreen({ navigate }) {
  return (
    <div className="auth-screen">
      <StatusBar />
      <div className="auth-body">
        <span className="eyebrow">Welcome Back</span>
        <h2>让状态被看见，也被温柔接住</h2>
        <p>
          通过手环和 App 联动，帮助你更早觉察状态变化，及时得到支持。
        </p>

        <div className="hero-orbit">
          <div className="hero-orbit-ring" />
          <div className="hero-orbit-core">
            <HeartPulse size={30} />
          </div>
        </div>

        <div className="button-stack">
          <PrimaryButton onClick={() => navigate("onboarding")}>
            继续体验原型
          </PrimaryButton>
          <SecondaryButton onClick={() => navigate("home")}>
            直接进入首页
          </SecondaryButton>
        </div>

        <SurfaceCard className="auth-card">
          <div className="mini-list">
            <MiniListRow title="状态可视化" note="低唤醒 / 稳定 / 过载趋势" />
            <MiniListRow title="即时提醒" note="不过度打扰，只给最小动作" />
            <MiniListRow title="训练支持" note="呼吸、启动、回落与周报" />
          </div>
        </SurfaceCard>
      </div>
    </div>
  );
}

function OnboardingScreen({ navigate }) {
  return (
    <div className="auth-screen">
      <StatusBar />
      <div className="auth-body">
        <span className="eyebrow">Onboarding</span>
        <h2>我们不诊断，只帮助你读懂自己的节奏</h2>
        <div className="stacked-cards">
          {[
            ["01", "看见状态", "把难以描述的波动转成清晰的时间轴和趋势。"],
            ["02", "及时支持", "在低唤醒或过载边缘给出温和提醒和训练。"],
            ["03", "长期理解", "每周复盘最稳定时段、触发因素和有效策略。"],
          ].map(([index, title, note]) => (
            <SurfaceCard className="step-card" key={index}>
              <span className="step-index">{index}</span>
              <div>
                <strong>{title}</strong>
                <p>{note}</p>
              </div>
            </SurfaceCard>
          ))}
        </div>
        <div className="button-stack">
          <PrimaryButton onClick={() => navigate("permissions")}>
            继续配置
          </PrimaryButton>
        </div>
      </div>
    </div>
  );
}

function PermissionsScreen({ navigate }) {
  return (
    <div className="auth-screen">
      <StatusBar />
      <div className="auth-body">
        <span className="eyebrow">Permissions</span>
        <h2>先开启必要权限</h2>
        <p>为了同步手环、发送提醒并展示状态趋势，需要以下权限。</p>

        <div className="stacked-cards">
          <ToggleRow
            icon={<Bluetooth size={16} />}
            label="蓝牙权限"
            hint="连接手环并同步基础状态数据"
          />
          <ToggleRow
            icon={<BellRing size={16} />}
            label="通知权限"
            hint="在合适时点给你温和提醒"
          />
          <ToggleRow
            icon={<ShieldCheck size={16} />}
            label="健康数据权限"
            hint="用于展示心率 / HRV 相关趋势"
            enabled={false}
          />
        </div>

        <div className="button-stack">
          <PrimaryButton onClick={() => navigate("pairing")}>
            同意并继续
          </PrimaryButton>
          <SecondaryButton onClick={() => navigate("home")}>
            稍后再说
          </SecondaryButton>
        </div>
      </div>
    </div>
  );
}

function PairingScreen({ navigate }) {
  return (
    <div className="auth-screen">
      <StatusBar />
      <div className="auth-body">
        <span className="eyebrow">Pair Device</span>
        <h2>正在搜索附近手环</h2>
        <p>请将手环靠近手机，保持 30cm 内，等待 3 - 5 秒。</p>

        <div className="scanner-card">
          <div className="scanner-circle">
            <div className="scanner-dot" />
            <BluetoothSearching size={30} />
          </div>
          <span>Scanning...</span>
        </div>

        <SurfaceCard className="device-found-card">
          <div className="device-copy">
            <strong>Anchor Band 01</strong>
            <p>电量 78% · 信号稳定</p>
          </div>
          <button
            className="mini-action"
            onClick={() => navigate("pair-success")}
            type="button"
          >
            绑定
          </button>
        </SurfaceCard>
      </div>
    </div>
  );
}

function PairSuccessScreen({ navigate }) {
  return (
    <div className="auth-screen">
      <StatusBar />
      <div className="auth-body">
        <div className="success-badge">
          <Check size={32} />
        </div>
        <span className="eyebrow">Paired</span>
        <h2>手环已连接成功</h2>
        <p>
          现在可以开始接收状态提醒、查看趋势图，并用 mock 数据预览整套体验。
        </p>
        <SurfaceCard className="auth-card">
          <div className="mini-list">
            <MiniListRow title="今日状态页" note="查看时间轴和占比图" />
            <MiniListRow title="训练页" note="体验呼吸和微启动训练" />
            <MiniListRow title="周报" note="看见一周节奏与有效策略" />
          </div>
        </SurfaceCard>
        <PrimaryButton onClick={() => navigate("home")}>进入首页</PrimaryButton>
      </div>
    </div>
  );
}

function HomeScreen({ navigate }) {
  return (
    <ScreenScaffold
      eyebrow="Today"
      title="你好，今天先把状态拉稳"
      subtitle="你的手环已连接，系统根据 mock 数据判断你现在处于相对稳定区间。"
      tab="home"
    >
      <motion.div
        className="stacked-cards"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.24 }}
      >
        <SurfaceCard className="hero-card">
          <div className="hero-card-top">
            <TonePill tone="steady">当前状态 · 稳定</TonePill>
            <Tag>Mock · 09:41 更新</Tag>
          </div>
          <h4>你已经连续 43 分钟维持在稳定区间。</h4>
          <p>
            如果现在准备开始更费脑力的任务，可以先用一个 3 分钟专注延长练习，帮助自己进入更清晰的节奏。
          </p>
          <div className="button-row">
            <PrimaryButton onClick={() => navigate("training")}>
              去做一个练习
            </PrimaryButton>
            <SecondaryButton onClick={() => navigate("today")}>
              查看今日轨迹
            </SecondaryButton>
          </div>
        </SurfaceCard>

        <div className="metric-grid">
          <MetricCard label="稳定时长" value="4.8h" hint="比昨天多 38 分钟" />
          <MetricCard label="提醒响应" value="78%" hint="今天已响应 3 次" />
          <MetricCard label="最稳时段" value="09:00" hint="上午进入任务更顺" />
        </div>

        <SurfaceCard>
          <SectionTitle eyebrow="Next Best Action" title="下一步建议" />
          <div className="suggestion-card">
            <div>
              <strong>开始当前任务前，先做 1 分钟微启动</strong>
              <p>适合避免拖延，帮你更平稳地进入工作。</p>
            </div>
            <button
              className="mini-action"
              onClick={() => navigate("training-session")}
              type="button"
            >
              开始
            </button>
          </div>
        </SurfaceCard>

        <SurfaceCard>
          <SectionTitle
            eyebrow="Quick View"
            title="今日状态分布"
            action="查看详情"
          />
          <div className="state-bar-list">
            {stateMix.map((item) => (
              <StateBar item={item} key={item.label} />
            ))}
          </div>
        </SurfaceCard>

        <SurfaceCard>
          <SectionTitle eyebrow="Reminder" title="刚才的一次温和提醒" />
          <div className="notice-card">
            <BellRing size={18} />
            <p>
              14:20 的会议结束后系统检测到过载趋势抬升，并建议你做一个
              30 秒呼吸回落练习。
            </p>
            <button
              className="text-link"
              onClick={() => navigate("alert")}
              type="button"
            >
              查看落地页
            </button>
          </div>
        </SurfaceCard>
      </motion.div>
    </ScreenScaffold>
  );
}

function StateDetailScreen({ navigate }) {
  return (
    <ScreenScaffold
      eyebrow="State Detail"
      title="当前状态详情"
      subtitle="系统不会下诊断结论，只展示最近一段时间的波动趋势和建议动作。"
      tab="home"
      onBack={() => navigate("home")}
    >
      <div className="stacked-cards">
        <SurfaceCard className="hero-card warm">
          <div className="hero-card-top">
            <TonePill tone="steady">稳定中</TonePill>
            <Tag>过去 60 分钟</Tag>
          </div>
          <h4>你目前更适合继续维持，而不是切到更刺激的任务。</h4>
          <p>心率波动平稳，捏压节奏自然，注意力保持在较可用的区间。</p>
        </SurfaceCard>

        <SurfaceCard>
          <SectionTitle eyebrow="Trend" title="最近 60 分钟趋势" />
          <MiniTrendChart />
        </SurfaceCard>

        <SurfaceCard>
          <SectionTitle eyebrow="Why" title="系统这样判断的原因" />
          <div className="why-list">
            <MiniListRow
              title="HRV 保持平缓"
              note="没有出现明显压力型波峰，也没有持续低活跃下沉。"
            />
            <MiniListRow
              title="捏压节奏自然"
              note="最近 25 分钟的触觉调节行为没有明显中断或失控。"
            />
            <MiniListRow
              title="恢复速度变快"
              note="从 14:20 过载提醒到 16:05 回稳的时间较上周缩短。"
            />
          </div>
        </SurfaceCard>

        <SurfaceCard>
          <SectionTitle eyebrow="Suggestion" title="适合现在做的事" />
          <div className="button-row">
            <PrimaryButton onClick={() => navigate("training")}>
              做一个维持训练
            </PrimaryButton>
            <SecondaryButton onClick={() => navigate("today")}>
              回到今日时间轴
            </SecondaryButton>
          </div>
        </SurfaceCard>
      </div>
    </ScreenScaffold>
  );
}

function TodayScreen({ navigate }) {
  return (
    <ScreenScaffold
      eyebrow="Today Review"
      title="今天的状态轨迹"
      subtitle="重点帮助你看到偏离从什么时候开始，而不是只留下一个好坏评价。"
      tab="today"
    >
      <div className="stacked-cards">
        <SurfaceCard>
          <SectionTitle eyebrow="Overview" title="状态占比" />
          <ChartRing />
        </SurfaceCard>
        <SurfaceCard>
          <SectionTitle eyebrow="Timeline" title="时间轴变化" action="09:00 - 18:30" />
          <TimelineList />
          <button
            className="wide-ghost"
            onClick={() => navigate("event-sheet")}
            type="button"
          >
            打开 14:20 事件明细
          </button>
        </SurfaceCard>
      </div>
    </ScreenScaffold>
  );
}

function EventSheetScreen({ navigate }) {
  return (
    <div className="overlay-screen">
      <TodayScreen navigate={navigate} />
      <div className="overlay-scrim" />
      <div className="bottom-sheet">
        <div className="sheet-handle" />
        <span className="eyebrow">14:20 Event</span>
        <h3>连续会议后过载趋势抬升</h3>
        <p>
          系统检测到 HRV 波动放大，同时你在过去 15 分钟没有出现缓冲性捏压行为，因此触发一次温和提醒。
        </p>
        <div className="sheet-tags">
          <Tag>过载风险</Tag>
          <Tag>提醒已响应</Tag>
          <Tag>12 分钟后回稳</Tag>
        </div>
        <div className="button-row">
          <PrimaryButton onClick={() => navigate("alert")}>看提醒落地页</PrimaryButton>
          <SecondaryButton onClick={() => navigate("today")}>
            关闭
          </SecondaryButton>
        </div>
      </div>
    </div>
  );
}

function AlertScreen({ navigate }) {
  return (
    <div className="overlay-screen">
      <ScreenScaffold
        eyebrow="Smart Reminder"
        title="系统检测到你有点绷紧了"
        subtitle="这不是命令，只是想帮你先把状态稳住。"
        tab="home"
      >
        <div className="stacked-cards">
          <SurfaceCard>
            <SectionTitle eyebrow="Context" title="触发原因" />
            <p className="body-copy">
              过去 15 分钟你的 HRV 波动抬高，同时会议结束后没有出现惯常的缓冲行为。系统判断你可能正处在过载边缘。
            </p>
          </SurfaceCard>
        </div>
      </ScreenScaffold>
      <div className="overlay-scrim warm" />
      <div className="center-modal">
        <div className="modal-icon">
          <BellRing size={20} />
        </div>
        <h3>先做 30 秒呼吸回落，好吗？</h3>
        <p>
          只需要半分钟，不需要立刻恢复高效。先让身体知道你已经在照顾自己。
        </p>
        <div className="button-stack">
          <PrimaryButton onClick={() => navigate("training-session")}>
            现在开始
          </PrimaryButton>
          <SecondaryButton onClick={() => navigate("home")}>
            稍后提醒我
          </SecondaryButton>
        </div>
      </div>
    </div>
  );
}

function TrainingScreen({ navigate }) {
  return (
    <ScreenScaffold
      eyebrow="Training Hub"
      title="为当下状态选一个最小动作"
      subtitle="训练内容以 30 秒到 3 分钟为主，适合在状态波动时即时使用。"
      tab="training"
    >
      <div className="stacked-cards">
        <SurfaceCard className="hero-card">
          <div className="hero-card-top">
            <TonePill tone="high">推荐训练</TonePill>
            <Tag>适合现在</Tag>
          </div>
          <h4>30 秒呼吸回落</h4>
          <p>适合连续会议、社交刺激或噪声环境后，让身体先从绷紧里退一步。</p>
          <PrimaryButton onClick={() => navigate("training-session")}>
            开始训练
          </PrimaryButton>
        </SurfaceCard>

        <SurfaceCard>
          <SectionTitle eyebrow="Library" title="按状态推荐" />
          <div className="training-list">
            {trainingCards.map((card) => (
              <button
                className="training-card"
                key={card.title}
                onClick={() => navigate("training-session")}
                type="button"
              >
                <div className="training-card-top">
                  <TonePill tone={card.tone}>{toneLabel(card.tone)}</TonePill>
                  <span>{card.duration}</span>
                </div>
                <strong>{card.title}</strong>
                <p>{card.note}</p>
              </button>
            ))}
          </div>
        </SurfaceCard>
      </div>
    </ScreenScaffold>
  );
}

function TrainingSessionScreen({ navigate }) {
  return (
    <ScreenScaffold
      eyebrow="Breathing Session"
      title="30 秒呼吸回落"
      subtitle="跟着节奏吸气、停顿、呼气。动画可根据系统减少动态效果设置自动减弱。"
      tab="training"
      onBack={() => navigate("training")}
      backLabel="训练"
    >
      <div className="stacked-cards center-stack">
        <div className="breathing-orb-wrap">
          <motion.div
            className="breathing-orb"
            animate={{ scale: [1, 1.08, 1] }}
            transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
          />
          <div className="breathing-copy">
            <strong>吸气 4 秒</strong>
            <span>还剩 0:28</span>
          </div>
        </div>

        <SurfaceCard className="instruction-card">
          <MiniListRow title="吸气" note="慢慢把肩膀放下，不需要把胸口撑得很满。" />
          <MiniListRow title="停顿" note="轻轻停一拍，让注意力回到身体边界。" />
          <MiniListRow title="呼气" note="想象把绷紧感向下放掉，慢一点也没关系。" />
        </SurfaceCard>

        <PrimaryButton onClick={() => navigate("training-feedback")}>
          结束并反馈
        </PrimaryButton>
      </div>
    </ScreenScaffold>
  );
}

function TrainingFeedbackScreen({ navigate }) {
  return (
    <ScreenScaffold
      eyebrow="Training Feedback"
      title="训练完成了"
      subtitle="记录一下现在的感受，系统会慢慢学习对你更有效的支持方式。"
      tab="training"
      onBack={() => navigate("training-session")}
      backLabel="训练中"
    >
      <div className="stacked-cards">
        <SurfaceCard className="hero-card warm">
          <div className="hero-card-top">
            <TonePill tone="steady">完成</TonePill>
            <Tag>0:30</Tag>
          </div>
          <h4>做得很好，你已经完成了一次调节行为。</h4>
          <p>不需要马上变得“高效”，只要比刚才更稳一点，就已经是有效支持。</p>
        </SurfaceCard>

        <SurfaceCard>
          <SectionTitle eyebrow="How do you feel" title="现在更像哪一种状态？" />
          <div className="chip-grid">
            <Tag>平稳一点了</Tag>
            <Tag>还是有些绷</Tag>
            <Tag>想再做一次</Tag>
            <Tag>准备回到任务</Tag>
          </div>
        </SurfaceCard>

        <div className="button-row">
          <PrimaryButton onClick={() => navigate("home")}>回到首页</PrimaryButton>
          <SecondaryButton onClick={() => navigate("today")}>
            查看今日变化
          </SecondaryButton>
        </div>
      </div>
    </ScreenScaffold>
  );
}

function WeeklyScreen({ navigate }) {
  return (
    <ScreenScaffold
      eyebrow="Weekly Summary"
      title="这周你更会照顾自己的节奏了"
      subtitle="用趋势和变化说话，不做带羞耻感的评分。"
      tab="weekly"
    >
      <div className="stacked-cards">
        <SurfaceCard className="hero-card">
          <div className="hero-card-top">
            <TonePill tone="steady">本周亮点</TonePill>
            <Tag>Mock Week 14</Tag>
          </div>
          <h4>下午的恢复速度比上周快了 18%。</h4>
          <p>尤其在完成 30 秒呼吸回落后，你从过载回到稳定的速度更可预测了。</p>
        </SurfaceCard>

        <SurfaceCard>
          <SectionTitle eyebrow="Week Bars" title="一周状态分布" />
          <div className="week-bars">
            {weeklyTrend.map((item) => (
              <div className="week-row" key={item.day}>
                <span>{item.day}</span>
                <div className="week-track">
                  <span
                    className="week-segment steady"
                    style={{ width: `${item.steady}%` }}
                  />
                  <span
                    className="week-segment low"
                    style={{ width: `${item.low}%` }}
                  />
                  <span
                    className="week-segment high"
                    style={{ width: `${item.high}%` }}
                  />
                </div>
                <strong>{item.steady}%</strong>
              </div>
            ))}
          </div>
        </SurfaceCard>

        <SurfaceCard>
          <SectionTitle eyebrow="Insights" title="本周重点洞察" />
          <div className="mini-list">
            <MiniListRow title="最稳定时段" note="工作日 09:00 - 11:00 最容易进入任务。" />
            <MiniListRow title="高风险触发" note="连续会议和消息切换后更容易抬升过载。" />
            <MiniListRow title="最有效支持" note="30 秒呼吸回落的恢复率目前最高。" />
          </div>
          <button
            className="wide-ghost"
            onClick={() => navigate("weekly-insight")}
            type="button"
          >
            查看更详细的周趋势
          </button>
        </SurfaceCard>
      </div>
    </ScreenScaffold>
  );
}

function WeeklyInsightScreen({ navigate }) {
  return (
    <ScreenScaffold
      eyebrow="Weekly Insight"
      title="更细一点地看这周"
      subtitle="帮助用户理解自己的节奏，不只是看到结果。"
      tab="weekly"
      onBack={() => navigate("weekly")}
      backLabel="周报"
    >
      <div className="stacked-cards">
        <SurfaceCard>
          <SectionTitle eyebrow="Best Window" title="你的黄金窗口" />
          <div className="detail-grid">
            <MetricCard label="最佳启动时段" value="09:10" hint="进入专注更顺" />
            <MetricCard label="容易过载时段" value="14:00" hint="会议后波动增加" />
          </div>
        </SurfaceCard>
        <SurfaceCard>
          <SectionTitle eyebrow="Trigger Map" title="这周常见触发因素" />
          <div className="chip-grid">
            <Tag>连续会议</Tag>
            <Tag>任务切换过多</Tag>
            <Tag>午后低唤醒</Tag>
            <Tag>环境噪音</Tag>
          </div>
        </SurfaceCard>
        <SurfaceCard>
          <SectionTitle eyebrow="Effective Strategy" title="对你最有效的支持" />
          <div className="mini-list">
            <MiniListRow title="呼吸回落" note="过载后 12 分钟内回稳概率更高。" />
            <MiniListRow title="微启动练习" note="低唤醒时开始第一步的成功率提升。" />
            <MiniListRow title="目标锚点提醒" note="离开书桌 5 米后提醒更能把你拉回任务。" />
          </div>
        </SurfaceCard>
      </div>
    </ScreenScaffold>
  );
}

function GoalsScreen({ navigate }) {
  return (
    <ScreenScaffold
      eyebrow="Goals"
      title="目标与场景锚点"
      subtitle="把任务和场景绑在一起，减少反复离开和忘记。"
      tab="profile"
    >
      <div className="stacked-cards">
        <SurfaceCard>
          <SectionTitle eyebrow="Active Goals" title="本周正在使用" action="3 个" />
          <div className="goal-list">
            {goals.map((goal) => (
              <button
                className="goal-card"
                key={goal.name}
                onClick={() => navigate("anchor")}
                type="button"
              >
                <div className="goal-card-top">
                  <strong>{goal.name}</strong>
                  <ChevronRight size={16} />
                </div>
                <p>{goal.place}</p>
                <div className="goal-meta">
                  <span>{goal.time}</span>
                  <Tag>{goal.status}</Tag>
                </div>
              </button>
            ))}
          </div>
        </SurfaceCard>

        <PrimaryButton onClick={() => navigate("goal-create")}>
          新建一个目标
        </PrimaryButton>
      </div>
    </ScreenScaffold>
  );
}

function GoalCreateScreen({ navigate }) {
  return (
    <ScreenScaffold
      eyebrow="Create Goal"
      title="新建目标"
      subtitle="尽量少填，只保留建立支持所需的最小信息。"
      tab="profile"
      onBack={() => navigate("goals")}
      backLabel="目标"
    >
      <div className="stacked-cards">
        <SurfaceCard>
          <SectionTitle eyebrow="Template" title="先选一个模板" />
          <div className="chip-grid">
            <Tag>开始工作</Tag>
            <Tag>出门检查</Tag>
            <Tag>晚间收尾</Tag>
            <Tag>学习启动</Tag>
          </div>
        </SurfaceCard>

        <SurfaceCard>
          <div className="form-field">
            <label>目标名称</label>
            <div className="field-box">例如：上午 9 点开始写报告</div>
          </div>
          <div className="form-field">
            <label>适用时间</label>
            <div className="field-box">工作日 · 09:00 - 11:00</div>
          </div>
          <div className="form-field">
            <label>提醒风格</label>
            <div className="field-box">轻提醒 · 最多升级一次</div>
          </div>
        </SurfaceCard>

        <PrimaryButton onClick={() => navigate("anchor")}>
          下一步：设置锚点
        </PrimaryButton>
      </div>
    </ScreenScaffold>
  );
}

function AnchorScreen({ navigate }) {
  return (
    <ScreenScaffold
      eyebrow="Anchor Settings"
      title="锚点设置"
      subtitle="绑定一个空间点位，让提醒更贴近真实场景。"
      tab="profile"
      onBack={() => navigate("goal-create")}
      backLabel="目标"
    >
      <div className="stacked-cards">
        <SurfaceCard className="map-card">
          <div className="mock-map">
            <div className="mock-map-grid" />
            <div className="anchor-point">
              <MapPinned size={18} />
            </div>
            <div className="range-ring one" />
            <div className="range-ring two" />
          </div>
          <div className="map-caption">书桌左侧 · 半径 5 米内视为在场</div>
        </SurfaceCard>

        <SurfaceCard>
          <SectionTitle eyebrow="Distance" title="提醒阈值" />
          <div className="range-control">
            <span>2m</span>
            <div className="range-track">
              <span className="range-fill" />
            </div>
            <span>8m</span>
          </div>
          <div className="chip-grid">
            <Tag>离开 5 米提醒</Tag>
            <Tag>轻振 + App 推送</Tag>
          </div>
        </SurfaceCard>

        <PrimaryButton onClick={() => navigate("goals")}>保存锚点</PrimaryButton>
      </div>
    </ScreenScaffold>
  );
}

function ProfileScreen({ navigate }) {
  return (
    <ScreenScaffold
      eyebrow="Profile"
      title="我的支持中心"
      subtitle="在这里管理设备、提醒、隐私和长期设置。"
      tab="profile"
    >
      <div className="stacked-cards">
        <SurfaceCard className="profile-card">
          <div className="profile-avatar">JY</div>
          <div>
            <h4>张同学</h4>
            <p>连续使用 11 天 · 本周已完成 8 次训练</p>
          </div>
        </SurfaceCard>

        <SurfaceCard>
          <div className="settings-list">
            <SettingsRow
              icon={<Bluetooth size={16} />}
              title="设备管理"
              note="电量 78% · 刚刚同步"
              onClick={() => navigate("device")}
            />
            <SettingsRow
              icon={<BellRing size={16} />}
              title="提醒设置"
              note="轻提醒 · 工作日优先"
              onClick={() => navigate("notifications")}
            />
            <SettingsRow
              icon={<Lock size={16} />}
              title="数据与隐私"
              note="已开启导出与删除入口"
              onClick={() => navigate("privacy")}
            />
            <SettingsRow
              icon={<CircleHelp size={16} />}
              title="帮助与反馈"
              note="FAQ、联系支持与产品说明"
              onClick={() => navigate("help")}
            />
          </div>
        </SurfaceCard>
      </div>
    </ScreenScaffold>
  );
}

function DeviceScreen({ navigate }) {
  return (
    <ScreenScaffold
      eyebrow="Device"
      title="设备管理"
      subtitle="查看手环状态、同步时间和异常重连。"
      tab="profile"
      onBack={() => navigate("profile")}
      backLabel="我的"
    >
      <div className="stacked-cards">
        <SurfaceCard className="device-status-card">
          <div className="device-visual">
            <div className="band-shape" />
          </div>
          <div className="mini-list">
            <MiniListRow title="设备名称" note="Anchor Band 01" />
            <MiniListRow title="当前状态" note="已连接 · 信号稳定" />
            <MiniListRow title="最近同步" note="今天 09:41" />
          </div>
        </SurfaceCard>
        <div className="detail-grid">
          <MetricCard label="电量" value="78%" hint="预计还能使用 2 天" />
          <MetricCard label="连接质量" value="优秀" hint="过去 24h 无掉线" />
        </div>
        <div className="button-row">
          <PrimaryButton onClick={() => navigate("bluetooth-error")}>
            查看异常页
          </PrimaryButton>
          <SecondaryButton onClick={() => navigate("profile")}>
            返回
          </SecondaryButton>
        </div>
      </div>
    </ScreenScaffold>
  );
}

function NotificationScreen({ navigate }) {
  return (
    <ScreenScaffold
      eyebrow="Reminders"
      title="提醒设置"
      subtitle="可以调低频率，但不建议完全失去关键兜底提醒。"
      tab="profile"
      onBack={() => navigate("profile")}
      backLabel="我的"
    >
      <div className="stacked-cards">
        <SurfaceCard>
          <ToggleRow
            icon={<BellRing size={16} />}
            label="状态提醒"
            hint="低唤醒或过载趋势出现时给轻提醒"
          />
          <ToggleRow
            icon={<Target size={16} />}
            label="目标提醒"
            hint="离开锚点范围或迟迟未启动任务时提醒"
          />
          <ToggleRow
            icon={<Clock3 size={16} />}
            label="节奏预警"
            hint="在你常见高风险时段前提前提醒"
            enabled={false}
          />
        </SurfaceCard>
        <SurfaceCard>
          <SectionTitle eyebrow="Timing" title="提醒冷却时间" />
          <div className="chip-grid">
            <Tag>20 分钟</Tag>
            <Tag>30 分钟</Tag>
            <Tag>45 分钟</Tag>
          </div>
        </SurfaceCard>
      </div>
    </ScreenScaffold>
  );
}

function PrivacyScreen({ navigate }) {
  return (
    <ScreenScaffold
      eyebrow="Privacy"
      title="数据与隐私"
      subtitle="清楚知道 App 用了哪些数据，也能随时导出或删除。"
      tab="profile"
      onBack={() => navigate("profile")}
      backLabel="我的"
    >
      <div className="stacked-cards">
        <SurfaceCard>
          <MiniListRow title="行为数据" note="捏压频率、持续时长、使用时间点" />
          <MiniListRow title="生理趋势" note="心率、HRV 的趋势性展示，不做医疗结论" />
          <MiniListRow title="提醒记录" note="何时提醒、是否响应、后续是否回稳" />
        </SurfaceCard>
        <SurfaceCard>
          <div className="button-row">
            <SecondaryButton onClick={() => navigate("profile")}>
              导出我的数据
            </SecondaryButton>
            <button className="button-danger" type="button">
              删除账户
            </button>
          </div>
        </SurfaceCard>
      </div>
    </ScreenScaffold>
  );
}

function HelpScreen({ navigate }) {
  return (
    <ScreenScaffold
      eyebrow="Help"
      title="帮助与反馈"
      subtitle="把用户最常见的问题前置，让求助路径简单明确。"
      tab="profile"
      onBack={() => navigate("profile")}
      backLabel="我的"
    >
      <div className="stacked-cards">
        <SurfaceCard>
          <SectionTitle eyebrow="FAQ" title="常见问题" />
          <div className="faq-list">
            {helpItems.map((item) => (
              <div className="faq-item" key={item}>
                <span>{item}</span>
                <ChevronRight size={16} />
              </div>
            ))}
          </div>
        </SurfaceCard>
        <SurfaceCard>
          <SectionTitle eyebrow="Feedback" title="需要人工支持？" />
          <div className="mini-list">
            <MiniListRow title="邮件反馈" note="support@anchor-app.mock" />
            <MiniListRow title="产品建议" note="48 小时内回复你的使用问题" />
          </div>
        </SurfaceCard>
      </div>
    </ScreenScaffold>
  );
}

function BluetoothErrorScreen({ navigate }) {
  return (
    <ScreenScaffold
      eyebrow="Connection Lost"
      title="手环暂时断开了"
      subtitle="先别着急，App 会尝试自动重连，也给你一个手动重试入口。"
      tab="home"
    >
      <div className="empty-state-wrap">
        <div className="empty-visual warm">
          <Bluetooth size={28} />
        </div>
        <h4>蓝牙连接中断</h4>
        <p>
          最近一次同步停留在 09:41。请确认蓝牙已打开，手环在手机附近，并且电量充足。
        </p>
        <div className="button-stack">
          <PrimaryButton onClick={() => navigate("device")} icon={<RefreshCw size={16} />}>
            重新连接
          </PrimaryButton>
          <SecondaryButton onClick={() => navigate("home")}>
            回到首页
          </SecondaryButton>
        </div>
      </div>
    </ScreenScaffold>
  );
}

function LowDataScreen({ navigate }) {
  return (
    <ScreenScaffold
      eyebrow="Data Fallback"
      title="今天的数据还不够多"
      subtitle="没关系，你也可以先根据自己的感觉拿到支持。"
      tab="today"
    >
      <div className="empty-state-wrap">
        <div className="empty-visual">
          <CloudOff size={28} />
        </div>
        <h4>暂时无法判断完整状态趋势</h4>
        <p>
          可能是今天佩戴时间较短，或刚完成绑定。你可以先手动标记当前感受，我们会继续积累数据。
        </p>
        <div className="chip-grid">
          <Tag>有点散</Tag>
          <Tag>比较稳</Tag>
          <Tag>有些绷</Tag>
          <Tag>不太确定</Tag>
        </div>
        <div className="button-stack">
          <PrimaryButton onClick={() => navigate("training")}>
            先做一个短训练
          </PrimaryButton>
          <SecondaryButton onClick={() => navigate("home")}>
            返回首页
          </SecondaryButton>
        </div>
      </div>
    </ScreenScaffold>
  );
}

function EmptyWeeklyScreen({ navigate }) {
  return (
    <ScreenScaffold
      eyebrow="Weekly Empty"
      title="这周还没有形成完整周报"
      subtitle="只要再多使用几次，你就能看到属于自己的节奏画像。"
      tab="weekly"
    >
      <div className="empty-state-wrap">
        <div className="empty-visual soft">
          <CalendarDays size={28} />
        </div>
        <h4>周报数据不足</h4>
        <p>
          当前使用频率较低，还无法形成趋势总结。继续佩戴手环、查看今日页或完成几次训练之后，这里会慢慢变完整。
        </p>
        <div className="button-stack">
          <PrimaryButton onClick={() => navigate("today")}>
            去看今日状态
          </PrimaryButton>
          <SecondaryButton onClick={() => navigate("training")}>
            先做一个训练
          </SecondaryButton>
        </div>
      </div>
    </ScreenScaffold>
  );
}

function EmptyTrainingScreen({ navigate }) {
  return (
    <ScreenScaffold
      eyebrow="Training Empty"
      title="你还没有开始过训练"
      subtitle="第一步越小越好，我们只需要一个 30 秒的开始。"
      tab="training"
    >
      <div className="empty-state-wrap">
        <div className="empty-visual warm">
          <Sparkles size={28} />
        </div>
        <h4>从第一条支持动作开始</h4>
        <p>
          建议先从“30 秒呼吸回落”或“1 分钟微启动练习”开始，帮助你和系统一起建立更适合自己的节奏。
        </p>
        <div className="button-stack">
          <PrimaryButton onClick={() => navigate("training-session")}>
            开始第一个训练
          </PrimaryButton>
          <SecondaryButton onClick={() => navigate("home")}>
            稍后再说
          </SecondaryButton>
        </div>
      </div>
    </ScreenScaffold>
  );
}

function MiniListRow({ title, note }) {
  return (
    <div className="mini-list-row">
      <div>
        <strong>{title}</strong>
        <p>{note}</p>
      </div>
      <ChevronRight size={16} />
    </div>
  );
}

function SettingsRow({ icon, title, note, onClick }) {
  return (
    <button className="settings-row" onClick={onClick} type="button">
      <div className="settings-row-main">
        <span className="settings-row-icon">{icon}</span>
        <div>
          <strong>{title}</strong>
          <p>{note}</p>
        </div>
      </div>
      <ChevronRight size={16} />
    </button>
  );
}

export default App;
