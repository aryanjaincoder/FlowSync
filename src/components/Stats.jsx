const Stats = () => (
  <div className="stats-inner">
    {[
      { num: "12K", suffix: "+", label: "Teams using FlowSync" },
      { num: "99.9", suffix: "%", label: "Uptime SLA" },
      { num: "80",  suffix: "%", label: "Less manual work" },
      { num: "200", suffix: "+", label: "Native integrations" },
    ].map(s => (
      <div key={s.label} className="stat-item">
        <img
          src="/arrow-trending-up.svg"
          style={{ width: 20, filter: "brightness(0) invert(1) opacity(0.5)", marginBottom: 4 }}
          alt=""
          aria-hidden="true"
        />
        <div className="stat-num">
          {s.num}<span>{s.suffix}</span>
        </div>
        <div className="stat-label">{s.label}</div>
      </div>
    ))}
  </div>
);

export default Stats;