import { weeklyTrend } from "../lib/appModel.js";
import {
  Card,
  MetricCard,
  MiniListRow,
  PrimaryButton,
  ScreenScaffold,
  SectionTitle,
  Tag,
  TonePill,
} from "../components/ui.jsx";

export function WeeklyScreen({ navigate }) {
  return (
    <ScreenScaffold eyebrow="周报" title="这周你更会照顾自己的节奏了" hasTab>
      <div className="card-stack">
        <Card variant="hero">
          <div className="card-top">
            <TonePill tone="steady">本周亮点</TonePill>
            <Tag>第 14 周</Tag>
          </div>
          <h2>下午的恢复速度比上周快了 18%。</h2>
          <p>尤其在完成 30 秒呼吸回落后，你从过载回到稳定的速度更可预测了。</p>
        </Card>

        <Card>
          <SectionTitle eyebrow="分布" title="一周状态分布" />
          <div className="week-bars">
            {weeklyTrend.map((item) => (
              <div className="week-row" key={item.day}>
                <span>{item.day}</span>
                <div className="week-track">
                  <span className="week-seg seg-steady" style={{ width: `${item.steady}%` }} />
                  <span className="week-seg seg-low" style={{ width: `${item.low}%` }} />
                  <span className="week-seg seg-high" style={{ width: `${item.high}%` }} />
                </div>
                <strong>{item.steady}%</strong>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <SectionTitle eyebrow="洞察" title="本周重点洞察" />
          <div className="mini-list">
            <MiniListRow title="最稳定时段" note="工作日 09:00 - 11:00 最容易进入任务。" />
            <MiniListRow title="高风险触发" note="连续会议和消息切换后更容易抬升过载。" />
            <MiniListRow title="最有效支持" note="30 秒呼吸回落的恢复率目前最高。" />
          </div>
          <button className="wide-ghost" onClick={() => navigate("weekly-insight")} type="button">
            查看更详细的周趋势
          </button>
        </Card>
      </div>
    </ScreenScaffold>
  );
}

export function WeeklyInsightScreen({ goBack }) {
  return (
    <ScreenScaffold eyebrow="趋势详情" title="更细一点地看这周" hasTab onBack={goBack} backLabel="周报">
      <div className="card-stack">
        <Card>
          <SectionTitle eyebrow="黄金窗口" title="你的黄金窗口" />
          <div className="detail-grid detail-grid-three">
            <MetricCard label="最佳启动时段" value="09:10" hint="进入专注更顺" />
            <MetricCard label="容易过载时段" value="14:00" hint="会议后波动增加" />
            <MetricCard label="最易低唤醒时段" value="15:30" hint="午后容易走神" />
          </div>
        </Card>

        <Card>
          <SectionTitle eyebrow="触发因素" title="这周常见触发因素" />
          <div className="chip-grid">
            <Tag>连续会议</Tag>
            <Tag>任务切换过多</Tag>
            <Tag>午后低唤醒</Tag>
            <Tag>环境噪音</Tag>
          </div>
        </Card>

        <Card>
          <SectionTitle eyebrow="有效策略" title="对你最有效的支持" />
          <div className="mini-list">
            <MiniListRow title="呼吸回落" note="过载后 12 分钟内回稳概率更高。" />
            <MiniListRow title="轻运动启动" note="低唤醒时更容易把身体叫回来。" />
            <MiniListRow title="目标锚点提醒" note="离开书桌 5 米后提醒更能把你拉回任务。" />
          </div>
        </Card>
      </div>
    </ScreenScaffold>
  );
}
