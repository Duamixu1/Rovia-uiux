import { useState } from "react";
import { motion } from "framer-motion";
import { BellRing } from "lucide-react";
import {
  eventFeelingOptions,
  feelingOptions,
  followUpOptions,
  stateMix,
  toneLabel,
} from "../lib/appModel.js";
import {
  Card,
  ChartRing,
  ChipButton,
  MetricCard,
  MiniListRow,
  MiniTrendChart,
  PrimaryButton,
  ScreenScaffold,
  SecondaryButton,
  SectionTitle,
  StateBar,
  Tag,
  TextInput,
  TimelineList,
  ToggleRow,
  TonePill,
} from "../components/ui.jsx";

export function HomeScreen({
  navigate,
  currentFeeling,
  recommendedTraining,
  setCurrentFeeling,
  appData,
  reminderCopy,
  reviewReminder,
  startTraining,
}) {
  const [showFeelingPicker, setShowFeelingPicker] = useState(false);

  return (
    <ScreenScaffold
      eyebrow="今日"
      title="你好，今天先把状态拉稳"
      subtitle="手环已连接，你可以随时用主观感受修正系统理解。"
      hasTab
    >
      <motion.div className="card-stack" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.24 }}>
        <Card variant="hero">
          <div className="card-top">
            <TonePill tone={currentFeeling.tone}>当前状态 · {toneLabel(currentFeeling.tone)}</TonePill>
            <Tag>{appData.feelingLoggedAt} 更新</Tag>
          </div>
          <h2>{currentFeeling.heroTitle}</h2>
          <p>{currentFeeling.heroBody}</p>
          <div className="btn-row">
            <PrimaryButton onClick={() => startTraining(recommendedTraining.id)}>去做一个练习</PrimaryButton>
            <SecondaryButton onClick={() => navigate("today")}>查看今日轨迹</SecondaryButton>
          </div>

          <div className="feeling-marker">
            <button className="text-link" onClick={() => setShowFeelingPicker((value) => !value)} type="button">
              标记当前感受
            </button>
            {showFeelingPicker && (
              <div className="chip-grid">
                {feelingOptions.map((option) => (
                  <ChipButton
                    key={option.id}
                    onClick={() => {
                      setCurrentFeeling(option.id);
                      setShowFeelingPicker(false);
                    }}
                    selected={currentFeeling.id === option.id}
                    tone={option.tone}
                  >
                    {option.label}
                  </ChipButton>
                ))}
              </div>
            )}
            <p className="support-note">{currentFeeling.confirmation}</p>
          </div>
        </Card>

        <div className="metric-grid">
          <MetricCard label="稳定时长" value="4.8h" hint="比昨天多 38 分钟" />
          <MetricCard label="提醒响应" value="78%" hint="今天已响应 3 次" />
          <MetricCard label="最稳时段" value="09:00" hint="上午进入任务更顺" />
        </div>

        <Card>
          <SectionTitle eyebrow="下一步" title="下一步建议" />
          <div className="suggestion-card">
            <div>
              <strong>{recommendedTraining.title}</strong>
              <p>{recommendedTraining.note}</p>
            </div>
            <button className="mini-action" onClick={() => startTraining(recommendedTraining.id)} type="button">开始</button>
          </div>
        </Card>

        <Card>
          <SectionTitle eyebrow="概览" title="今日状态分布" action="查看详情" />
          <div className="state-bar-list">
            {stateMix.map((item) => <StateBar item={item} key={item.label} />)}
          </div>
        </Card>

        <Card>
          <SectionTitle eyebrow="提醒" title={reminderCopy.title} action={reminderCopy.levelLabel} />
          <div className="notice-card">
            <BellRing size={18} />
            <p>{reminderCopy.body}</p>
            <button className="text-link" onClick={() => navigate("alert")} type="button">查看详情</button>
          </div>
        </Card>

        {reviewReminder && (
          <Card className="review-card">
            <SectionTitle eyebrow="复盘提醒" title={reviewReminder.title} />
            <p>{reviewReminder.body}</p>
            <PrimaryButton onClick={() => navigate(reviewReminder.target)}>{reviewReminder.cta}</PrimaryButton>
          </Card>
        )}
      </motion.div>
    </ScreenScaffold>
  );
}

export function StateDetailScreen({ navigate, goBack, recommendedTraining }) {
  return (
    <ScreenScaffold
      eyebrow="状态详情"
      title="当前状态详情"
      subtitle="最近一段时间的波动趋势和建议动作。"
      hasTab
      onBack={goBack}
    >
      <div className="card-stack">
        <Card variant="hero warm">
          <div className="card-top">
            <TonePill tone="steady">稳定中</TonePill>
            <Tag>过去 60 分钟</Tag>
          </div>
          <h2>你目前更适合继续维持，而不是切到更刺激的任务。</h2>
          <p>心率波动平稳，捏压节奏自然，注意力保持在较可用的区间。</p>
        </Card>

        <Card>
          <SectionTitle eyebrow="趋势" title="最近 60 分钟趋势" />
          <MiniTrendChart />
        </Card>

        <Card>
          <SectionTitle eyebrow="分析" title="系统这样判断的原因" />
          <div className="why-list">
            <MiniListRow title="HRV 保持平缓" note="没有出现明显压力型波峰，也没有持续低活跃下沉。" />
            <MiniListRow title="捏压节奏自然" note="最近 25 分钟的触觉调节行为没有明显中断或失控。" />
            <MiniListRow title="恢复速度变快" note="从 14:20 过载提醒到 16:05 回稳的时间较上周缩短。" />
          </div>
        </Card>

        <Card>
          <SectionTitle eyebrow="建议" title="适合现在做的事" />
          <div className="btn-row">
            <PrimaryButton onClick={() => navigate("training")}>查看训练库</PrimaryButton>
            <SecondaryButton onClick={() => navigate("today")}>回到今日时间轴</SecondaryButton>
          </div>
          <p className="support-note">当前推荐：{recommendedTraining.title}</p>
        </Card>
      </div>
    </ScreenScaffold>
  );
}

export function TodayScreen({ openEvent, appData }) {
  return (
    <ScreenScaffold
      eyebrow="今日回顾"
      title="今天的状态轨迹"
      subtitle="看清偏离从什么时候开始，找到你的节奏规律。"
      hasTab
    >
      <div className="card-stack">
        <Card>
          <SectionTitle eyebrow="概览" title="状态占比" />
          <ChartRing />
        </Card>

        <Card>
          <SectionTitle eyebrow="时间轴" title="时间轴变化" action="09:00 - 18:30" />
          <TimelineList eventNotes={appData.eventNotes} onSelect={openEvent} />
        </Card>
      </div>
    </ScreenScaffold>
  );
}

export function EventSheetScreen({ activeEvent, appData, updateEventNote, goBack, startTraining }) {
  const note = appData.eventNotes[activeEvent.id] || {
    activity: "",
    feeling: "",
    interrupted: false,
    outcome: "未响应",
  };

  const defaultTrainingId = activeEvent.tone === "high" ? "breath-reset" : "movement-start";

  return (
    <div className="overlay-screen">
      <TodayScreen appData={appData} openEvent={() => {}} />
      <div className="overlay-scrim" />
      <div className="bottom-sheet long-sheet">
        <div className="sheet-handle" />
        <span className="eyebrow">{activeEvent.time} 事件</span>
        <h2>{activeEvent.title}</h2>
        <p>{activeEvent.summary}</p>

        <div className="tag-row">
          <Tag>{toneLabel(activeEvent.tone)}</Tag>
          <Tag>{note.outcome}</Tag>
          <Tag>{note.interrupted ? "有外部打断" : "无明显打断"}</Tag>
        </div>

        <Card className="sheet-card">
          <SectionTitle eyebrow="捏压行为" title="行为变化摘要" />
          <p className="body-copy">{activeEvent.squeeze.summary}</p>
        </Card>

        <Card className="sheet-card">
          <SectionTitle eyebrow="补充记录" title="补记当时发生了什么" />
          <div className="form-field">
            <label>当时在做什么</label>
            <TextInput
              onChange={(value) => updateEventNote(activeEvent.id, "activity", value)}
              placeholder="例如：连续项目同步会议"
              value={note.activity}
            />
          </div>

          <div className="form-field">
            <label>主观感受</label>
            <div className="chip-grid">
              {eventFeelingOptions.map((option) => (
                <ChipButton
                  key={option}
                  onClick={() => updateEventNote(activeEvent.id, "feeling", option)}
                  selected={note.feeling === option}
                  tone={activeEvent.tone}
                >
                  {option}
                </ChipButton>
              ))}
            </div>
          </div>

          <ToggleRow
            enabled={note.interrupted}
            hint="比如消息弹窗、有人打断、突然切换场景。"
            icon={<BellRing size={16} />}
            label="是否有外部打断"
            onToggle={() => updateEventNote(activeEvent.id, "interrupted", !note.interrupted)}
          />

          <div className="form-field">
            <label>提醒后有没有改善</label>
            <div className="chip-grid">
              {followUpOptions.map((option) => (
                <ChipButton
                  key={option}
                  onClick={() => updateEventNote(activeEvent.id, "outcome", option)}
                  selected={note.outcome === option}
                  tone="steady"
                >
                  {option}
                </ChipButton>
              ))}
            </div>
          </div>
        </Card>

        <p className="support-note">补记会出现在时间轴节点旁，帮助系统慢慢学会更贴近你的解释方式。</p>

        <div className="btn-row">
          <PrimaryButton onClick={() => startTraining(defaultTrainingId)}>做一个对应训练</PrimaryButton>
          <SecondaryButton onClick={goBack}>关闭</SecondaryButton>
        </div>
      </div>
    </div>
  );
}

export function AlertScreen({ goBack, startTraining, reminderCopy, markReminderIgnored, appData }) {
  return (
    <div className="overlay-screen">
      <ScreenScaffold eyebrow="提醒" title="系统检测到你可能需要一点支持" subtitle="这不是命令，只是想帮你先把状态稳住。" hasTab>
        <div className="card-stack">
          <Card>
            <SectionTitle eyebrow="触发原因" title="触发原因" />
            <p className="body-copy">{reminderCopy.body}</p>
          </Card>
          <Card>
            <SectionTitle eyebrow="提醒机制" title="今天的提醒节奏" />
            <div className="chip-grid">
              <Tag>当前等级：{reminderCopy.levelLabel}</Tag>
              <Tag>已忽略：{appData.reminderState.ignoredCount} 次</Tag>
              <Tag>{appData.reminderState.mutedToday ? "今日已降频" : "最多升级一次"}</Tag>
            </div>
          </Card>
        </div>
      </ScreenScaffold>
      <div className="overlay-scrim warm" />
      <div className="center-modal">
        <div className="modal-icon"><BellRing size={20} /></div>
        <h2>先做 30 秒呼吸回落，好吗？</h2>
        <p>只需要半分钟，不需要立刻恢复高效。先让身体知道你已经在照顾自己。</p>
        <div className="btn-stack">
          <PrimaryButton onClick={() => startTraining("breath-reset")}>现在开始</PrimaryButton>
          <SecondaryButton
            onClick={() => {
              markReminderIgnored();
              goBack();
            }}
          >
            稍后提醒我
          </SecondaryButton>
        </div>
      </div>
    </div>
  );
}
