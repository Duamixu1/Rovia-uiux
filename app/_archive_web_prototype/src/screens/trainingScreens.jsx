import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Clock3, Pause, Play, Volume2 } from "lucide-react";
import {
  formatDuration,
  getTaskFirstStep,
  toneLabel,
  trainingCategories,
  trainingLibrary,
  trainingFeedbackOptions,
} from "../lib/appModel.js";
import {
  Card,
  ChipButton,
  MiniListRow,
  PrimaryButton,
  ScreenScaffold,
  SecondaryButton,
  SectionTitle,
  Tag,
  ToggleRow,
  TonePill,
} from "../components/ui.jsx";

export function TrainingScreen({ startTraining, recommendedTraining, currentFeeling, appData }) {
  return (
    <ScreenScaffold
      eyebrow="训练"
      title="为当下状态选一个最小动作"
      subtitle="训练内容以 30 秒到 2 分钟为主，适合在状态波动时即时使用。"
      hasTab
    >
      <div className="card-stack">
        <Card variant="hero">
          <div className="card-top">
            <TonePill tone={currentFeeling.tone}>推荐训练</TonePill>
            <Tag>适合现在</Tag>
          </div>
          <h2>{recommendedTraining.title}</h2>
          <p>{recommendedTraining.note}</p>
          <PrimaryButton onClick={() => startTraining(recommendedTraining.id)}>开始训练</PrimaryButton>
        </Card>

        {trainingCategories.map((group) => {
          const cards = trainingLibrary.filter((training) => training.category === group.id);

          return (
            <Card key={group.id}>
              <SectionTitle eyebrow="训练库" title={group.label} action={`${cards.length} 个`} />
              <div className="training-list">
                {cards.map((card) => (
                  <button className="training-card" key={card.id} onClick={() => startTraining(card.id)} type="button">
                    <div className="card-top">
                      <TonePill tone={card.tone}>{toneLabel(card.tone)}</TonePill>
                      <span>{card.duration}</span>
                    </div>
                    <strong>{card.title}</strong>
                    <p>{card.note}</p>
                    <div className="training-card-meta">
                      {card.hasAudio ? <Tag>音频引导</Tag> : <Tag>图文引导</Tag>}
                      {recommendedTraining.id === card.id && <Tag>当前推荐</Tag>}
                    </div>
                  </button>
                ))}
              </div>
            </Card>
          );
        })}

        <Card>
          <SectionTitle eyebrow="训练记录" title="最近训练记录" />
          <div className="history-list">
            {appData.trainingHistory.map((item) => (
              <div className="history-row" key={item.id}>
                <div>
                  <strong>{item.title}</strong>
                  <p>{item.date}</p>
                </div>
                <div className="history-meta">
                  <Tag>{item.completed ? "已完成" : "未完成"}</Tag>
                  {item.feedback && <Tag>{item.feedback}</Tag>}
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </ScreenScaffold>
  );
}

export function TrainingSessionScreen({ activeTraining, goBack, navigate, sessionKey, appData }) {
  const [elapsed, setElapsed] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [listenOnly, setListenOnly] = useState(false);
  const progress = (elapsed / activeTraining.durationSeconds) * 100;
  const remaining = formatDuration(Math.max(0, activeTraining.durationSeconds - elapsed));
  const taskFirstStep = getTaskFirstStep(appData.preferences.taskTypes);

  useEffect(() => {
    setElapsed(0);
    setIsPlaying(true);
    setListenOnly(false);
  }, [activeTraining.id, sessionKey]);

  useEffect(() => {
    if (!isPlaying || elapsed >= activeTraining.durationSeconds) {
      return undefined;
    }

    const timer = window.setInterval(() => {
      setElapsed((current) => Math.min(current + 1, activeTraining.durationSeconds));
    }, 1000);

    return () => window.clearInterval(timer);
  }, [activeTraining.durationSeconds, elapsed, isPlaying]);

  useEffect(() => {
    if (elapsed >= activeTraining.durationSeconds) {
      setIsPlaying(false);
    }
  }, [activeTraining.durationSeconds, elapsed]);

  let featuredLabel = activeTraining.prompts?.[0] || activeTraining.title;

  if (activeTraining.type === "breathing") {
    const cycleSeconds = activeTraining.phases.reduce((sum, phase) => sum + phase.seconds, 0);
    const inCycle = elapsed % cycleSeconds;
    let cursor = 0;
    const activePhase = activeTraining.phases.find((phase) => {
      cursor += phase.seconds;
      return inCycle < cursor;
    }) || activeTraining.phases[0];
    featuredLabel = activePhase.label;
  }

  if (activeTraining.type === "movement") {
    featuredLabel = elapsed < 20 ? activeTraining.prompts[0] : elapsed < 40 ? activeTraining.prompts[1] : activeTraining.prompts[2];
  }

  if (activeTraining.type === "sensory" || activeTraining.type === "scan") {
    const promptIndex = Math.min(activeTraining.prompts.length - 1, Math.floor((elapsed / activeTraining.durationSeconds) * activeTraining.prompts.length));
    featuredLabel = activeTraining.prompts[promptIndex];
  }

  if (activeTraining.type === "micro-task") {
    featuredLabel = taskFirstStep;
  }

  if (activeTraining.type === "reflection" || activeTraining.type === "restart") {
    const promptIndex = Math.min(activeTraining.prompts.length - 1, Math.floor((elapsed / activeTraining.durationSeconds) * activeTraining.prompts.length));
    featuredLabel = activeTraining.prompts[promptIndex];
  }

  return (
    <ScreenScaffold
      eyebrow={trainingCategories.find((item) => item.id === activeTraining.category)?.label || "训练"}
      title={activeTraining.title}
      subtitle={activeTraining.subtitle}
      hasTab
      onBack={goBack}
      backLabel="训练"
      shellClassName={listenOnly ? "listen-only" : ""}
    >
      <div className="card-stack center-stack">
        <div className={`session-hero session-${activeTraining.type}`}>
          <div className="session-progress-ring">
            <motion.div
              animate={{ scale: activeTraining.type === "breathing" || activeTraining.type === "scan" ? [1, 1.08, 1] : [1, 1.03, 1] }}
              className="breathing-orb"
              transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
            />
            <div className="breathing-copy">
              <strong>{featuredLabel}</strong>
              <span>还剩 {remaining}</span>
            </div>
          </div>
        </div>

        {activeTraining.hasAudio && (
          <Card className="audio-card">
            <div className="audio-head">
              <div className="audio-title">
                <Volume2 size={16} />
                <strong>音频引导</strong>
              </div>
              <Tag>仅听模式可用</Tag>
            </div>
            <div className="audio-progress">
              <span style={{ width: `${progress}%` }} />
            </div>
            <div className="audio-controls">
              <button className="mini-action" onClick={() => setIsPlaying((value) => !value)} type="button">
                {isPlaying ? <Pause size={14} /> : <Play size={14} />}
                {isPlaying ? "暂停" : "播放"}
              </button>
              <ChipButton onClick={() => setListenOnly((value) => !value)} selected={listenOnly} tone="steady">
                {listenOnly ? "退出仅听模式" : "仅听模式"}
              </ChipButton>
            </div>
          </Card>
        )}

        <Card>
          <SectionTitle eyebrow="引导内容" title="跟着做就可以" action={activeTraining.duration} />
          <div className="guide-list">
            {activeTraining.type === "micro-task" && <div className="guide-highlight">{taskFirstStep}</div>}
            {activeTraining.type === "breathing" &&
              activeTraining.phases.map((phase) => (
                <MiniListRow key={phase.label} title={phase.label} note={phase.note} />
              ))}
            {activeTraining.type !== "breathing" &&
              activeTraining.prompts.map((prompt, index) => (
                <div className="guide-item" key={`${activeTraining.id}-${index}`}>
                  <span className="guide-index">{String(index + 1).padStart(2, "0")}</span>
                  <p>{prompt}</p>
                </div>
              ))}
          </div>
        </Card>

        <PrimaryButton onClick={() => navigate("training-feedback")}>
          {elapsed >= activeTraining.durationSeconds ? "进入反馈" : "结束并反馈"}
        </PrimaryButton>
      </div>
    </ScreenScaffold>
  );
}

export function TrainingFeedbackScreen({
  activeTraining,
  goBack,
  sessionFeedback,
  setSessionFeedback,
  followUpEnabled,
  setFollowUpEnabled,
  finishTraining,
}) {
  return (
    <ScreenScaffold
      eyebrow="反馈"
      title="训练完成了"
      subtitle="记录一下现在的感受，系统会慢慢学习对你更有效的支持方式。"
      hasTab
      onBack={goBack}
      backLabel="训练中"
    >
      <div className="card-stack">
        <Card variant="hero warm">
          <div className="card-top">
            <TonePill tone="steady">完成</TonePill>
            <Tag>{activeTraining.duration}</Tag>
          </div>
          <h2>{activeTraining.title} 已结束</h2>
          <p>不需要马上变得“高效”，只要比刚才更稳一点，就已经是有效支持。</p>
        </Card>

        <Card>
          <SectionTitle eyebrow="感受" title="现在更像哪一种状态？" />
          <div className="chip-grid">
            {trainingFeedbackOptions.map((option) => (
              <ChipButton key={option} onClick={() => setSessionFeedback(option)} selected={sessionFeedback === option} tone="steady">
                {option}
              </ChipButton>
            ))}
          </div>
        </Card>

        <Card>
          <ToggleRow
            enabled={followUpEnabled}
            hint="之后会温和地提醒你检查一下状态有没有真的回稳。"
            icon={<Clock3 size={16} />}
            label="10 分钟后提醒我检查一下状态"
            onToggle={() => setFollowUpEnabled((value) => !value)}
          />
          {followUpEnabled && <p className="support-note">好的，10 分钟后会轻轻提醒你。</p>}
        </Card>

        <div className="btn-row">
          <PrimaryButton onClick={() => finishTraining("home")}>回到首页</PrimaryButton>
          <SecondaryButton onClick={() => finishTraining("today")}>查看今日变化</SecondaryButton>
        </div>
      </div>
    </ScreenScaffold>
  );
}
