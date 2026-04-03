import { Bluetooth, CalendarDays, CloudOff, RefreshCw, Sparkles } from "lucide-react";
import { feelingOptions } from "../lib/appModel.js";
import {
  ChipButton,
  PrimaryButton,
  ScreenScaffold,
  SecondaryButton,
} from "../components/ui.jsx";

export function BluetoothErrorScreen({ navigate }) {
  return (
    <ScreenScaffold eyebrow="连接异常" title="手环暂时断开了" subtitle="App 会尝试自动重连。" hasTab>
      <div className="empty-state">
        <div className="empty-icon warm"><Bluetooth size={28} /></div>
        <h2>蓝牙连接中断</h2>
        <p>最近一次同步停留在 09:41。请确认蓝牙已打开，手环在手机附近，并且电量充足。</p>
        <div className="btn-stack">
          <PrimaryButton onClick={() => navigate("device")} icon={<RefreshCw size={16} />}>重新连接</PrimaryButton>
          <SecondaryButton onClick={() => navigate("home")}>回到首页</SecondaryButton>
        </div>
      </div>
    </ScreenScaffold>
  );
}

export function LowDataScreen({ navigate, setCurrentFeeling }) {
  return (
    <ScreenScaffold eyebrow="数据不足" title="今天的数据还不够多" subtitle="你可以先根据自己的感觉拿到支持。" hasTab>
      <div className="empty-state">
        <div className="empty-icon"><CloudOff size={28} /></div>
        <h2>暂时无法判断完整状态趋势</h2>
        <p>可能是今天佩戴时间较短，或刚完成绑定。你可以先手动标记当前感受。</p>
        <div className="chip-grid">
          {feelingOptions.map((option) => (
            <ChipButton key={option.id} onClick={() => setCurrentFeeling(option.id)} tone={option.tone}>
              {option.label}
            </ChipButton>
          ))}
        </div>
        <div className="btn-stack">
          <PrimaryButton onClick={() => navigate("training")}>先做一个短训练</PrimaryButton>
          <SecondaryButton onClick={() => navigate("home")}>返回首页</SecondaryButton>
        </div>
      </div>
    </ScreenScaffold>
  );
}

export function EmptyWeeklyScreen({ navigate }) {
  return (
    <ScreenScaffold eyebrow="周报" title="这周还没有形成完整周报" subtitle="再多使用几次，就能看到属于你的节奏画像。" hasTab>
      <div className="empty-state">
        <div className="empty-icon soft"><CalendarDays size={28} /></div>
        <h2>周报数据不足</h2>
        <p>当前使用频率较低，还无法形成趋势总结。继续佩戴手环或完成几次训练之后，这里会变完整。</p>
        <div className="btn-stack">
          <PrimaryButton onClick={() => navigate("today")}>去看今日状态</PrimaryButton>
          <SecondaryButton onClick={() => navigate("training")}>先做一个训练</SecondaryButton>
        </div>
      </div>
    </ScreenScaffold>
  );
}

export function EmptyTrainingScreen({ startTraining, navigate }) {
  return (
    <ScreenScaffold eyebrow="训练" title="你还没有开始过训练" subtitle="第一步越小越好，只需要 30 秒的开始。" hasTab>
      <div className="empty-state">
        <div className="empty-icon warm"><Sparkles size={28} /></div>
        <h2>从第一条支持动作开始</h2>
        <p>建议先从“30 秒呼吸回落”或“轻运动启动”开始。</p>
        <div className="btn-stack">
          <PrimaryButton onClick={() => startTraining("breath-reset")}>开始第一个训练</PrimaryButton>
          <SecondaryButton onClick={() => navigate("home")}>稍后再说</SecondaryButton>
        </div>
      </div>
    </ScreenScaffold>
  );
}
