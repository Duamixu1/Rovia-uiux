import {
  BellRing,
  Bluetooth,
  BluetoothSearching,
  CalendarDays,
  Check,
  HeartPulse,
  ShieldCheck,
} from "lucide-react";
import { sensitivityOptions, taskTypeOptions } from "../lib/appModel.js";
import {
  Card,
  ChipButton,
  PrimaryButton,
  SecondaryButton,
  SectionTitle,
  TextInput,
  ToggleRow,
} from "../components/ui.jsx";

export function LoginScreen({ navigate }) {
  return (
    <div className="auth-screen">
      <div className="auth-body">
        <span className="eyebrow">欢迎</span>
        <h1>让状态被看见，也被温柔接住</h1>
        <p>通过手环和 App 联动，帮助你更早觉察状态变化，及时得到支持。</p>

        <div className="hero-orbit">
          <div className="orbit-ring" />
          <div className="orbit-core"><HeartPulse size={30} /></div>
        </div>

        <div className="btn-stack">
          <PrimaryButton onClick={() => navigate("onboarding")}>开始使用</PrimaryButton>
          <SecondaryButton onClick={() => navigate("onboarding")}>已有账号，登录</SecondaryButton>
        </div>
      </div>
    </div>
  );
}

export function OnboardingScreen({ navigate }) {
  return (
    <div className="auth-screen">
      <div className="auth-body">
        <span className="eyebrow">第一步</span>
        <h1>我们不诊断，只帮助你读懂自己的节奏</h1>
        <div className="step-cards">
          {[
            ["01", "看见状态", "把难以描述的波动转成清晰的时间轴和趋势。"],
            ["02", "及时支持", "在低唤醒或过载边缘给出温和提醒和训练。"],
            ["03", "长期理解", "每周复盘最稳定时段、触发因素和有效策略。"],
          ].map(([idx, title, note]) => (
            <Card className="step-card" key={idx}>
              <span className="step-index">{idx}</span>
              <div>
                <strong>{title}</strong>
                <p>{note}</p>
              </div>
            </Card>
          ))}
        </div>
        <div className="btn-stack">
          <PrimaryButton onClick={() => navigate("preferences")}>继续配置</PrimaryButton>
        </div>
      </div>
    </div>
  );
}

export function PreferencesScreen({ appData, updatePreferences, toggleTaskType, navigate, goBack }) {
  return (
    <div className="auth-screen">
      <div className="auth-body auth-body-top">
        <span className="eyebrow">偏好</span>
        <h1>先让支持方式更贴近你一点</h1>
        <p>这些配置会影响提醒强度、训练推荐和后续周总结。</p>

        <Card>
          <SectionTitle eyebrow="作息" title="常用作息时间" />
          <div className="time-grid">
            <div className="form-field">
              <label>起床时间</label>
              <TextInput onChange={(value) => updatePreferences("wakeTime", value)} type="time" value={appData.preferences.wakeTime} />
            </div>
            <div className="form-field">
              <label>入睡时间</label>
              <TextInput onChange={(value) => updatePreferences("sleepTime", value)} type="time" value={appData.preferences.sleepTime} />
            </div>
          </div>
        </Card>

        <Card>
          <SectionTitle eyebrow="任务" title="常见任务类型" />
          <div className="chip-grid">
            {taskTypeOptions.map((taskType) => (
              <ChipButton
                key={taskType}
                onClick={() => toggleTaskType(taskType)}
                selected={appData.preferences.taskTypes.includes(taskType)}
                tone="steady"
              >
                {taskType}
              </ChipButton>
            ))}
          </div>
        </Card>

        <Card>
          <SectionTitle eyebrow="提醒" title="提醒敏感度" />
          <div className="chip-grid">
            {sensitivityOptions.map((option) => (
              <ChipButton
                key={option}
                onClick={() => updatePreferences("sensitivity", option)}
                selected={appData.preferences.sensitivity === option}
                tone="high"
              >
                {option}
              </ChipButton>
            ))}
          </div>
        </Card>

        <Card>
          <ToggleRow
            enabled={appData.preferences.weeklySummary}
            hint="默认开启，周日会提醒你看看自己的节奏总结。"
            icon={<CalendarDays size={16} />}
            label="接收周总结"
            onToggle={() => updatePreferences("weeklySummary", !appData.preferences.weeklySummary)}
          />
        </Card>

        <div className="btn-stack">
          <PrimaryButton onClick={() => navigate("permissions")}>下一步：权限配置</PrimaryButton>
          <SecondaryButton onClick={goBack}>返回上一步</SecondaryButton>
        </div>
      </div>
    </div>
  );
}

export function PermissionsScreen({ navigate }) {
  return (
    <div className="auth-screen">
      <div className="auth-body">
        <span className="eyebrow">权限</span>
        <h1>先开启必要权限</h1>
        <p>为了同步手环、发送提醒并展示状态趋势，需要以下权限。</p>

        <div className="permission-list">
          <ToggleRow icon={<Bluetooth size={16} />} label="蓝牙权限" hint="连接手环并同步基础状态数据" />
          <ToggleRow icon={<BellRing size={16} />} label="通知权限" hint="在合适时点给你温和提醒" />
          <ToggleRow icon={<ShieldCheck size={16} />} label="健康数据权限" hint="用于展示心率 / HRV 相关趋势" enabled={false} />
        </div>

        <div className="btn-stack">
          <PrimaryButton onClick={() => navigate("pairing")}>同意并继续</PrimaryButton>
          <SecondaryButton onClick={() => navigate("home")}>稍后再说</SecondaryButton>
        </div>
      </div>
    </div>
  );
}

export function PairingScreen({ navigate }) {
  return (
    <div className="auth-screen">
      <div className="auth-body">
        <span className="eyebrow">配对</span>
        <h1>正在搜索附近手环</h1>
        <p>请将手环靠近手机，保持 30cm 内，等待 3 - 5 秒。</p>

        <div className="scanner-wrap">
          <div className="scanner-circle">
            <div className="scanner-dot" />
            <BluetoothSearching size={30} />
          </div>
          <span>Scanning...</span>
        </div>

        <Card className="device-found">
          <div className="device-info">
            <strong>Anchor Band 01</strong>
            <p>电量 78% · 信号稳定</p>
          </div>
          <button className="mini-action" onClick={() => navigate("pair-success")} type="button">绑定</button>
        </Card>
      </div>
    </div>
  );
}

export function PairSuccessScreen({ navigate }) {
  return (
    <div className="auth-screen">
      <div className="auth-body center">
        <div className="success-badge"><Check size={32} /></div>
        <span className="eyebrow">已配对</span>
        <h1>手环已连接成功</h1>
        <p>数据同步已开始，你现在可以查看实时状态、接收提醒并开始训练。</p>
        <PrimaryButton onClick={() => navigate("home")}>进入首页</PrimaryButton>
      </div>
    </div>
  );
}
