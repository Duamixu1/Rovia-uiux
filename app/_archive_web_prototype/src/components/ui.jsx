import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { getSqueezeDensityLabel, stateMix, tabs, timelineEvents } from "../lib/appModel.js";

export function ScreenScaffold({
  eyebrow,
  title,
  subtitle,
  children,
  hasTab = false,
  onBack,
  backLabel = "返回",
  shellClassName = "",
}) {
  return (
    <div className={`screen-shell ${shellClassName}`}>
      <div className={`screen-scroll ${hasTab ? "with-tab" : ""}`}>
        <header className="screen-header">
          {onBack && (
            <button className="back-button" onClick={onBack} type="button">
              <ChevronLeft size={18} />
              <span>{backLabel}</span>
            </button>
          )}
          <span className="eyebrow">{eyebrow}</span>
          <h1>{title}</h1>
          {subtitle && <p>{subtitle}</p>}
        </header>
        <div className="screen-content">{children}</div>
      </div>
    </div>
  );
}

export function BottomTabBar({ activeTab, onTabPress }) {
  return (
    <nav className="tab-bar" aria-label="主导航">
      {tabs.map((tab) => {
        const isActive = activeTab === tab.id;

        return (
          <button
            key={tab.id}
            className={`tab-item ${isActive ? "active" : ""}`}
            onClick={() => onTabPress(tab.id)}
            type="button"
            aria-label={tab.label}
          >
            <span className={`tab-dot tab-dot-${tab.id}`} />
            <span className="tab-label">{tab.label}</span>
          </button>
        );
      })}
    </nav>
  );
}

export function Card({ children, className = "", variant = "" }) {
  return <section className={`card ${variant} ${className}`}>{children}</section>;
}

export function SectionTitle({ eyebrow, title, action }) {
  return (
    <div className="section-title">
      <div>
        {eyebrow && <span className="eyebrow subtle">{eyebrow}</span>}
        <h2>{title}</h2>
      </div>
      {action && <span className="section-action">{action}</span>}
    </div>
  );
}

export function PrimaryButton({ children, onClick, icon }) {
  return (
    <button className="btn-primary" onClick={onClick} type="button">
      <span>{children}</span>
      {icon || <ArrowRight size={16} />}
    </button>
  );
}

export function SecondaryButton({ children, onClick }) {
  return (
    <button className="btn-secondary" onClick={onClick} type="button">
      {children}
    </button>
  );
}

export function TonePill({ tone, children }) {
  return <span className={`tone-pill tone-${tone}`}>{children}</span>;
}

export function Tag({ children }) {
  return <span className="tag">{children}</span>;
}

export function ChipButton({ children, selected = false, onClick, tone = "neutral" }) {
  return (
    <button className={`chip-button ${selected ? "selected" : ""} chip-${tone}`} onClick={onClick} type="button">
      {children}
    </button>
  );
}

export function MetricCard({ label, value, hint }) {
  return (
    <div className="metric-card">
      <span className="metric-label">{label}</span>
      <strong className="metric-value">{value}</strong>
      <small className="metric-hint">{hint}</small>
    </div>
  );
}

export function MiniListRow({ title, note }) {
  return (
    <div className="list-row">
      <div>
        <strong>{title}</strong>
        <p>{note}</p>
      </div>
      <ChevronRight size={16} />
    </div>
  );
}

export function ToggleRow({ icon, label, hint, enabled = true, onToggle }) {
  const content = (
    <>
      <div className="toggle-info">
        <div className="toggle-icon-wrap">{icon}</div>
        <div>
          <strong>{label}</strong>
          <p>{hint}</p>
        </div>
      </div>
      <span className={`toggle-switch ${enabled ? "on" : ""}`}><span /></span>
    </>
  );

  if (onToggle) {
    return (
      <button className="toggle-row interactive" onClick={onToggle} type="button">
        {content}
      </button>
    );
  }

  return <div className="toggle-row">{content}</div>;
}

export function SettingsRow({ icon, title, note, onClick }) {
  return (
    <button className="settings-row" onClick={onClick} type="button">
      <div className="settings-row-main">
        <span className="settings-icon">{icon}</span>
        <div>
          <strong>{title}</strong>
          <p>{note}</p>
        </div>
      </div>
      <ChevronRight size={16} />
    </button>
  );
}

export function TextInput({ value, onChange, placeholder, type = "text" }) {
  return (
    <input
      className="text-input"
      onChange={(event) => onChange(event.target.value)}
      placeholder={placeholder}
      type={type}
      value={value}
    />
  );
}

export function TextArea({ value, onChange, placeholder }) {
  return (
    <textarea
      className="text-area"
      onChange={(event) => onChange(event.target.value)}
      placeholder={placeholder}
      rows={4}
      value={value}
    />
  );
}

export function ChartRing() {
  const gradient = `conic-gradient(
    var(--steady) 0deg ${stateMix[1].value * 3.6}deg,
    var(--low) ${stateMix[1].value * 3.6}deg ${(stateMix[1].value + stateMix[0].value) * 3.6}deg,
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
            <span className={`legend-dot dot-${item.tone}`} />
            <span>{item.label}</span>
            <strong>{item.value}%</strong>
          </div>
        ))}
      </div>
    </div>
  );
}

export function MiniTrendChart() {
  return (
    <svg className="trend-chart" viewBox="0 0 320 110" role="img" aria-label="状态趋势图">
      <defs>
        <linearGradient id="trendFill" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="rgba(255,102,94,0.32)" />
          <stop offset="100%" stopColor="rgba(255,102,94,0)" />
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
        strokeWidth="3"
      />
      {[20, 40, 60, 80].map((y) => (
        <line key={y} x1="0" x2="320" y1={y} y2={y} stroke="rgba(255,255,255,0.06)" strokeDasharray="6 10" />
      ))}
    </svg>
  );
}

export function StateBar({ item }) {
  return (
    <div className="state-bar-row">
      <div className="state-bar-label">
        <span className={`legend-dot dot-${item.tone}`} />
        <span>{item.label}</span>
      </div>
      <div className="state-bar-track">
        <span className={`state-bar-fill fill-${item.tone}`} style={{ width: `${item.value}%` }} />
      </div>
      <strong>{item.value}%</strong>
    </div>
  );
}

export function TimelineList({ eventNotes, onSelect }) {
  return (
    <div className="timeline-list">
      {timelineEvents.map((event) => {
        const note = eventNotes[event.id];

        return (
          <button className="timeline-item clickable" key={event.id} onClick={() => onSelect(event.id)} type="button">
            <div className={`timeline-marker dot-${event.tone}`} />
            <div className="timeline-copy">
              <div className="timeline-head">
                <strong>{event.title}</strong>
                <span>{event.time}</span>
              </div>
              <p>{event.summary}</p>

              <div className="timeline-squeeze">
                <div className="timeline-squeeze-head">
                  <span>捏压变化</span>
                  <small>{event.squeeze.summary}</small>
                </div>
                <div className="squeeze-meter" aria-hidden="true">
                  {event.squeeze.density.map((density, index) => (
                    <span
                      className={`squeeze-bar tone-${getSqueezeDensityLabel(density)}`}
                      key={`${event.id}-${index}`}
                      style={{ height: `${Math.max(0.45, density / 6)}rem` }}
                    />
                  ))}
                </div>
              </div>

              {note && (
                <div className="timeline-tags">
                  <Tag>补记已保存</Tag>
                  <Tag>{note.feeling || "待补记"}</Tag>
                  <Tag>{note.interrupted ? "有外部打断" : "无明显打断"}</Tag>
                  <Tag>{note.outcome}</Tag>
                </div>
              )}
            </div>
          </button>
        );
      })}
    </div>
  );
}
