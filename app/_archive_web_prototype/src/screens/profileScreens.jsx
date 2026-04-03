import { useState } from "react";
import {
  BarChart3,
  BellRing,
  Bluetooth,
  BookOpen,
  CircleHelp,
  Clock3,
  Lock,
  MapPinned,
  RefreshCw,
  Target,
} from "lucide-react";
import {
  fontScaleOptions,
  getReminderCopy,
  helpItems,
  rhythmHeatmap,
  supportArticles,
} from "../lib/appModel.js";
import {
  Card,
  ChipButton,
  MetricCard,
  MiniListRow,
  PrimaryButton,
  ScreenScaffold,
  SecondaryButton,
  SectionTitle,
  SettingsRow,
  Tag,
  TextArea,
  TextInput,
  ToggleRow,
} from "../components/ui.jsx";

export function GoalsScreen({ appData, navigate, goBack, completeGoal, celebrationGoalId, dismissGoalCelebration }) {
  const celebrationGoal = appData.goals.find((goal) => goal.id === celebrationGoalId);

  return (
    <ScreenScaffold eyebrow="目标" title="目标与场景锚点" subtitle="把任务和场景绑在一起，减少反复离开和忘记。" hasTab onBack={goBack}>
      <div className="card-stack">
        <Card>
          <SectionTitle eyebrow="进行中" title="本周正在使用" action={`${appData.goals.length} 个`} />
          <div className="goal-list">
            {appData.goals.map((goal) => (
              <article className={`goal-card goal-card-shell ${goal.completed ? "goal-complete" : ""}`} key={goal.id}>
                <button className="goal-main-button" onClick={() => navigate("anchor")} type="button">
                  <div className="goal-card-top">
                    <strong>{goal.name}</strong>
                  </div>
                  <p>{goal.place}</p>
                  <div className="goal-meta"><span>{goal.time}</span><Tag>{goal.status}</Tag></div>
                </button>
                <button className="mini-action" disabled={goal.completed} onClick={() => completeGoal(goal.id)} type="button">
                  {goal.completed ? "已完成" : "完成"}
                </button>
              </article>
            ))}
          </div>
        </Card>

        <PrimaryButton onClick={() => navigate("goal-create")}>新建一个目标</PrimaryButton>
      </div>

      {celebrationGoal && (
        <div className="goal-feedback-toast">
          <div>
            <strong>做到了 ✓ 这已经是有效的一步</strong>
            <p>{celebrationGoal.name} 已标记为完成，系统会记住这次成功反馈。</p>
          </div>
          <button className="mini-action" onClick={dismissGoalCelebration} type="button">收下</button>
        </div>
      )}
    </ScreenScaffold>
  );
}

export function GoalCreateScreen({ navigate, goBack }) {
  return (
    <ScreenScaffold eyebrow="新建" title="新建目标" hasTab onBack={goBack} backLabel="目标">
      <div className="card-stack">
        <Card>
          <SectionTitle eyebrow="模板" title="先选一个模板" />
          <div className="chip-grid">
            <Tag>开始工作</Tag>
            <Tag>出门检查</Tag>
            <Tag>晚间收尾</Tag>
            <Tag>学习启动</Tag>
          </div>
        </Card>

        <Card>
          <div className="form-field"><label>目标名称</label><div className="field-box">例如：上午 9 点开始写报告</div></div>
          <div className="form-field"><label>适用时间</label><div className="field-box">工作日 · 09:00 - 11:00</div></div>
          <div className="form-field"><label>提醒风格</label><div className="field-box">轻提醒 · 最多升级一次</div></div>
        </Card>

        <PrimaryButton onClick={() => navigate("anchor")}>下一步：设置锚点</PrimaryButton>
      </div>
    </ScreenScaffold>
  );
}

export function AnchorScreen({ navigate, goBack }) {
  return (
    <ScreenScaffold eyebrow="锚点" title="锚点设置" subtitle="绑定一个空间点位，让提醒更贴近真实场景。" hasTab onBack={goBack} backLabel="目标">
      <div className="card-stack">
        <Card className="map-card">
          <div className="mock-map">
            <div className="mock-grid" />
            <div className="anchor-point"><MapPinned size={18} /></div>
            <div className="range-ring one" />
            <div className="range-ring two" />
          </div>
          <div className="map-caption">书桌左侧 · 半径 5 米内视为在场</div>
        </Card>

        <Card>
          <SectionTitle eyebrow="距离" title="提醒阈值" />
          <div className="range-control"><span>2m</span><div className="range-track"><span className="range-fill" /></div><span>8m</span></div>
          <div className="chip-grid"><Tag>离开 5 米提醒</Tag><Tag>轻振 + App 推送</Tag></div>
        </Card>

        <PrimaryButton onClick={() => navigate("goals")}>保存锚点</PrimaryButton>
      </div>
    </ScreenScaffold>
  );
}

export function ProfileScreen({ navigate, appData, fontScaleLabel }) {
  return (
    <ScreenScaffold eyebrow="个人中心" title="我的支持中心" hasTab>
      <div className="card-stack">
        <Card className="profile-card">
          <div className="profile-avatar">JY</div>
          <div><h2>张同学</h2><p>连续使用 11 天 · 本周已完成 {appData.trainingHistory.filter((item) => item.completed).length} 次训练</p></div>
        </Card>

        <Card>
          <div className="settings-list">
            <SettingsRow icon={<Bluetooth size={16} />} title="设备管理" note="电量 78% · 刚刚同步" onClick={() => navigate("device")} />
            <SettingsRow icon={<BellRing size={16} />} title="提醒设置" note={`轻提醒 · 字号 ${fontScaleLabel} · ${appData.rules.length} 条规则`} onClick={() => navigate("notifications")} />
            <SettingsRow icon={<Lock size={16} />} title="数据与隐私" note="已开启导出与删除入口" onClick={() => navigate("privacy")} />
            <SettingsRow icon={<CircleHelp size={16} />} title="帮助与反馈" note="FAQ、支持型内容与产品说明" onClick={() => navigate("help")} />
            <SettingsRow icon={<Target size={16} />} title="目标与锚点" note="管理本周任务" onClick={() => navigate("goals")} />
            <SettingsRow icon={<BarChart3 size={16} />} title="我的节奏画像" note="跨周统计你的最佳窗口和恢复速度" onClick={() => navigate("rhythm-profile")} />
            <SettingsRow icon={<BookOpen size={16} />} title="匿名共鸣" note="看看和你相似的人如何温柔地重新开始" onClick={() => navigate("resonance")} />
          </div>
        </Card>
      </div>
    </ScreenScaffold>
  );
}

export function DeviceScreen({ goBack }) {
  return (
    <ScreenScaffold eyebrow="设备" title="设备管理" hasTab onBack={goBack} backLabel="我的">
      <div className="card-stack">
        <Card className="device-status">
          <div className="band-visual"><div className="band-shape" /></div>
          <div className="mini-list">
            <MiniListRow title="设备名称" note="Anchor Band 01" />
            <MiniListRow title="当前状态" note="已连接 · 信号稳定" />
            <MiniListRow title="最近同步" note="今天 09:41" />
          </div>
        </Card>
        <div className="detail-grid">
          <MetricCard label="电量" value="78%" hint="预计还能使用 2 天" />
          <MetricCard label="连接质量" value="优秀" hint="过去 24h 无掉线" />
        </div>
        <div className="btn-row">
          <PrimaryButton onClick={goBack} icon={<RefreshCw size={16} />}>重新同步</PrimaryButton>
          <SecondaryButton onClick={goBack}>解绑设备</SecondaryButton>
        </div>
      </div>
    </ScreenScaffold>
  );
}

export function NotificationScreen({ goBack, appData, setFontScale, navigate }) {
  const reminderCopy = getReminderCopy(appData.reminderState);

  return (
    <ScreenScaffold eyebrow="提醒" title="提醒设置" hasTab onBack={goBack} backLabel="我的">
      <div className="card-stack">
        <Card>
          <ToggleRow icon={<BellRing size={16} />} label="状态提醒" hint="低唤醒或过载趋势出现时给轻提醒" />
          <ToggleRow icon={<Target size={16} />} label="目标提醒" hint="离开锚点范围或迟迟未启动任务时提醒" />
          <ToggleRow icon={<Clock3 size={16} />} label="节奏预警" hint="在你常见高风险时段前提前提醒" enabled={false} />
        </Card>

        <Card>
          <SectionTitle eyebrow="提醒机制" title="升级 / 降级逻辑" />
          <div className="chip-grid">
            <Tag>当前等级：{reminderCopy.levelLabel}</Tag>
            <Tag>连续忽略：{appData.reminderState.ignoredCount} 次</Tag>
            <Tag>{appData.reminderState.mutedToday ? "当天已降频" : "最多升级一次"}</Tag>
          </div>
          <p className="support-note">{appData.reminderState.lastAction}</p>
        </Card>

        <Card>
          <SectionTitle eyebrow="显示" title="字号与可访问性" />
          <div className="chip-grid">
            {fontScaleOptions.map((option) => (
              <ChipButton key={option.id} onClick={() => setFontScale(option.id)} selected={appData.fontScale === option.id} tone="steady">
                {option.label}
              </ChipButton>
            ))}
          </div>
          <p className="support-note">字号选择会自动保存到本地，下次打开会继续沿用。</p>
        </Card>

        <Card>
          <SectionTitle eyebrow="规则" title="场景化规则引擎" action={`${appData.rules.length} 条`} />
          <div className="mini-list">
            {appData.rules.slice(0, 2).map((rule) => (
              <MiniListRow
                key={rule.id}
                note={`${rule.scope} · ${rule.window} · ${rule.condition} → ${rule.action}`}
                title="已保存规则"
              />
            ))}
          </div>
          <PrimaryButton onClick={() => navigate("rules")}>编辑规则</PrimaryButton>
        </Card>
      </div>
    </ScreenScaffold>
  );
}

export function PrivacyScreen({ goBack }) {
  return (
    <ScreenScaffold eyebrow="隐私" title="数据与隐私" hasTab onBack={goBack} backLabel="我的">
      <div className="card-stack">
        <Card>
          <MiniListRow title="行为数据" note="捏压频率、持续时长、使用时间点" />
          <MiniListRow title="生理趋势" note="心率、HRV 的趋势性展示，不做医疗结论" />
          <MiniListRow title="提醒记录" note="何时提醒、是否响应、后续是否回稳" />
        </Card>
        <Card>
          <div className="btn-row">
            <SecondaryButton onClick={goBack}>导出我的数据</SecondaryButton>
            <button className="btn-danger" type="button">删除账户</button>
          </div>
        </Card>
      </div>
    </ScreenScaffold>
  );
}

export function HelpScreen({ goBack }) {
  const [expandedId, setExpandedId] = useState(supportArticles[0].id);

  return (
    <ScreenScaffold eyebrow="帮助" title="帮助与反馈" hasTab onBack={goBack} backLabel="我的">
      <div className="card-stack">
        <Card>
          <SectionTitle eyebrow="常见问题" title="常见问题" />
          <div className="faq-list">
            {helpItems.map((item) => (
              <div className="faq-item" key={item}>
                <span>{item}</span>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <SectionTitle eyebrow="了解更多" title="支持型内容" />
          <div className="article-list">
            {supportArticles.map((article) => {
              const expanded = expandedId === article.id;

              return (
                <button
                  className={`article-card ${expanded ? "expanded" : ""}`}
                  key={article.id}
                  onClick={() => setExpandedId(expanded ? "" : article.id)}
                  type="button"
                >
                  <div className="article-head">
                    <div>
                      <strong>{article.title}</strong>
                      <p>{article.summary}</p>
                    </div>
                  </div>
                  {expanded && <div className="article-body">{article.body}</div>}
                </button>
              );
            })}
          </div>
        </Card>

        <Card>
          <SectionTitle eyebrow="联系我们" title="需要人工支持？" />
          <div className="mini-list">
            <MiniListRow title="邮件反馈" note="support@anchor-app.com" />
            <MiniListRow title="产品建议" note="48 小时内回复你的使用问题" />
          </div>
        </Card>
      </div>
    </ScreenScaffold>
  );
}

export function ResonanceScreen({ goBack, appData, addResonancePost }) {
  const [draft, setDraft] = useState("");

  return (
    <ScreenScaffold eyebrow="匿名共鸣" title="你不是一个人在这样努力" subtitle="这里没有比较、没有点赞，只有相似的人留下的片段。" hasTab onBack={goBack} backLabel="我的">
      <div className="card-stack">
        <Card variant="hero warm">
          <div className="card-top">
            <Tag>共鸣内容</Tag>
            <Tag>无比较</Tag>
          </div>
          <h2>你可以看看别人怎么重新开始，也可以留下自己的片段。</h2>
          <p>这些内容不会被排序，也不会被量化，只是轻轻证明：有人也和你一样。</p>
        </Card>

        <Card>
          <SectionTitle eyebrow="留下片段" title="写一句现在的你想说的话" />
          <TextArea onChange={setDraft} placeholder="例如：我今天卡住了两次，但第三次还是回到了桌前。" value={draft} />
          <div className="btn-row">
            <PrimaryButton
              onClick={() => {
                addResonancePost(draft);
                setDraft("");
              }}
            >
              匿名提交
            </PrimaryButton>
            <SecondaryButton onClick={() => setDraft("")}>清空</SecondaryButton>
          </div>
        </Card>

        <div className="quote-list">
          {appData.resonancePosts.map((post) => (
            <Card className="quote-card" key={post.id}>
              <p className="quote-mark">“{post.quote}”</p>
              <Tag>{post.tag}</Tag>
            </Card>
          ))}
        </div>
      </div>
    </ScreenScaffold>
  );
}

export function RhythmProfileScreen({ goBack }) {
  return (
    <ScreenScaffold eyebrow="节奏画像" title="我的节奏画像" subtitle="跨周统计会帮你慢慢看见什么时间、什么支持最适合你。" hasTab onBack={goBack} backLabel="我的">
      <div className="card-stack">
        <div className="metric-grid">
          <MetricCard label="最佳工作时段" value="09:00" hint="工作日最容易进入任务" />
          <MetricCard label="平均恢复时间" value="12 分钟" hint="比上月缩短 3 分钟" />
          <MetricCard label="最有效训练" value="呼吸回落" hint="本月恢复率最高" />
        </div>

        <Card>
          <SectionTitle eyebrow="热力图" title="常见触发因素热力图" />
          <div className="heatmap-legend">
            <Tag>高波动</Tag>
            <Tag>中等</Tag>
            <Tag>低波动</Tag>
          </div>
          <div className="heatmap-grid">
            {rhythmHeatmap.map((row, rowIndex) => (
              <div className="heatmap-row" key={`row-${rowIndex}`}>
                {row.map((cell, cellIndex) => (
                  <span className={`heatmap-cell level-${cell}`} key={`cell-${rowIndex}-${cellIndex}`} />
                ))}
              </div>
            ))}
          </div>
          <p className="support-note">最近连续会议后的午后仍是最容易抬升过载的窗口，适合提前布置呼吸回落或感官着陆。</p>
        </Card>
      </div>
    </ScreenScaffold>
  );
}

export function RuleEditorScreen({ goBack, appData, addRule }) {
  const [scope, setScope] = useState("周一到周五");
  const [startTime, setStartTime] = useState("14:00");
  const [endTime, setEndTime] = useState("15:00");
  const [condition, setCondition] = useState("HRV 波动抬升");
  const [action, setAction] = useState("提醒做呼吸训练");

  return (
    <ScreenScaffold eyebrow="规则" title="场景化规则引擎" subtitle="先用可视化条件组合做前端原型，后续再接后端触发能力。" hasTab onBack={goBack} backLabel="提醒">
      <div className="card-stack">
        <Card>
          <SectionTitle eyebrow="已有规则" title="当前保存" action={`${appData.rules.length} 条`} />
          <div className="mini-list">
            {appData.rules.map((rule) => (
              <MiniListRow
                key={rule.id}
                note={`${rule.scope} · ${rule.window} · ${rule.condition} → ${rule.action}`}
                title="自定义规则"
              />
            ))}
          </div>
        </Card>

        <Card>
          <SectionTitle eyebrow="新建规则" title="组合条件" />
          <div className="form-field">
            <label>适用范围</label>
            <div className="chip-grid">
              {["周一到周五", "每天", "周末"].map((option) => (
                <ChipButton key={option} onClick={() => setScope(option)} selected={scope === option} tone="steady">
                  {option}
                </ChipButton>
              ))}
            </div>
          </div>

          <div className="time-grid">
            <div className="form-field">
              <label>开始时间</label>
              <TextInput onChange={setStartTime} type="time" value={startTime} />
            </div>
            <div className="form-field">
              <label>结束时间</label>
              <TextInput onChange={setEndTime} type="time" value={endTime} />
            </div>
          </div>

          <div className="form-field">
            <label>触发条件</label>
            <div className="chip-grid">
              {["HRV 波动抬升", "连续低唤醒", "离开锚点范围"].map((option) => (
                <ChipButton key={option} onClick={() => setCondition(option)} selected={condition === option} tone="high">
                  {option}
                </ChipButton>
              ))}
            </div>
          </div>

          <div className="form-field">
            <label>执行动作</label>
            <div className="chip-grid">
              {["提醒做呼吸训练", "提醒微启动", "建议调整作息"].map((option) => (
                <ChipButton key={option} onClick={() => setAction(option)} selected={action === option} tone="low">
                  {option}
                </ChipButton>
              ))}
            </div>
          </div>

          <PrimaryButton onClick={() => addRule({ scope, window: `${startTime} - ${endTime}`, condition, action })}>
            保存规则
          </PrimaryButton>
        </Card>
      </div>
    </ScreenScaffold>
  );
}
