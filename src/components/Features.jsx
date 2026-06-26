import { useState, useEffect, useCallback, useRef } from "react";

const BoltIcon = () => (
  <img src="/arrow-trending-up.svg" alt="" width="20" height="20" aria-hidden="true"
    style={{ filter: "brightness(0) saturate(100%) invert(86%) sepia(60%) saturate(800%) hue-rotate(5deg)" }} />
);

const ShieldIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"
    aria-hidden="true">
    <path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/>
  </svg>
);

const WorkflowIcon = () => (
  <img src="/arrow-path.svg" alt="" width="20" height="20" aria-hidden="true"
    style={{ filter: "brightness(0) saturate(100%) invert(86%) sepia(60%) saturate(800%) hue-rotate(5deg)" }} />
);

const ChartIcon = () => (
  <img src="/chart-pie.svg" alt="" width="20" height="20" aria-hidden="true"
    style={{ filter: "brightness(0) saturate(100%) invert(86%) sepia(60%) saturate(800%) hue-rotate(5deg)" }} />
);

const ApiIcon = () => (
  <img src="/link-solid.svg" alt="" width="20" height="20" aria-hidden="true"
    style={{ filter: "brightness(0) saturate(100%) invert(86%) sepia(60%) saturate(800%) hue-rotate(5deg)" }} />
);

const TeamIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"
    aria-hidden="true">
    <path d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"/>
  </svg>
);

const ChevronDown = () => (
  <img src="/chevron-down.svg" alt="" className="acc-chevron" aria-hidden="true"
    style={{ width: 20, height: 20, filter: "brightness(0) saturate(100%) invert(40%)" }} />
);

const featuresData = [
  {
    icon: <BoltIcon />,
    title: "Lightning-fast processing",
    desc: "Handle millions of records in seconds with our vectorised AI engine — no queue, no lag.",
    tag: "Core engine",
  },
  {
    icon: <ShieldIcon />,
    title: "Enterprise-grade security",
    desc: "AES-256 encryption at rest and in transit. SOC 2 Type II, GDPR, and HIPAA certified.",
    tag: "Compliance",
  },
  {
    icon: <WorkflowIcon />,
    title: "Visual workflow builder",
    desc: "Drag, connect, and deploy automations in minutes — no engineering ticket required.",
    tag: "No-code",
  },
  {
    icon: <ChartIcon />,
    title: "Real-time analytics",
    desc: "Live dashboards surface bottlenecks and anomalies before they become incidents.",
    tag: "Insights",
  },
  {
    icon: <ApiIcon />,
    title: "200+ integrations",
    desc: "Native connectors for Salesforce, HubSpot, Snowflake, and everything in between.",
    tag: "Ecosystem",
  },
  {
    icon: <TeamIcon />,
    title: "Built for collaboration",
    desc: "Shared workspaces, inline comments, and role-based access — across your whole org.",
    tag: "Teamwork",
  },
];

const MOBILE_BP = 900;

const Features = () => {
  const [hoveredIdx, setHoveredIdx] = useState(null);
  const [openIdx, setOpenIdx]       = useState(0);

  const isMobile    = useRef(window.innerWidth <= MOBILE_BP);

  const hoveredIdxRef = useRef(null);

  useEffect(() => {
    hoveredIdxRef.current = hoveredIdx;
  }, [hoveredIdx]);

  useEffect(() => {
    const onResize = () => {
      const nowMobile = window.innerWidth <= MOBILE_BP;
      const wasMobile = isMobile.current;

      if (nowMobile && !wasMobile) {
        const active = hoveredIdxRef.current;
        if (active !== null) {
          setOpenIdx(active);
        }
      }

      isMobile.current = nowMobile;
    };

    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const toggleAcc = useCallback((i) => {
    setOpenIdx(prev => prev === i ? null : i);
  }, []);

  return (
    <section id="features" className="section" aria-labelledby="features-heading">
      <div className="section-inner">
        <div className="section-head">
          <span className="section-eyebrow">Features</span>
          <h2 id="features-heading">Everything your data team needs</h2>
          <p>One platform to automate, analyse, and act — without switching tabs.</p>
        </div>

        <div className="bento-grid" role="list">
          {featuresData.map((f, i) => (
            <div
              key={i}
              role="listitem"
              className={`bento-card${hoveredIdx === i ? " active-card" : ""}`}
              onMouseEnter={() => setHoveredIdx(i)}
              onMouseLeave={() => setHoveredIdx(null)}
            >
              <div className="bento-icon">{f.icon}</div>
              <h3>{f.title}</h3>
              <p>{f.desc}</p>
              <span className="bento-tag">{f.tag}</span>

              {i === 3 && (
                <div style={{
                  marginTop: 16, background: "var(--arctic)", borderRadius: 10,
                  padding: "12px 16px", border: "1px solid var(--mint)"
                }}>
                  <div style={{ display: "flex", gap: 8, marginBottom: 8 }}>
                    {["Mon","Tue","Wed","Thu","Fri","Sat","Sun"].map((d, j) => (
                      <div key={d} style={{
                        flex: 1, display: "flex", flexDirection: "column",
                        alignItems: "center", gap: 4
                      }}>
                        <div style={{
                          width: "100%", borderRadius: 3,
                          background: j===5||j===1
                            ? "var(--forsythia)"
                            : j===3
                              ? "var(--saffron)"
                              : "var(--mint)",
                          height: [28,40,22,55,35,68,44][j]
                        }}/>
                        <span style={{ fontSize: 9, color: "var(--teal-mid)", fontWeight: 600 }}>{d}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="accordion" role="list">
          {featuresData.map((f, i) => {
            const isOpen = openIdx === i;
            return (
              <div
                key={i}
                className={`acc-item${isOpen ? " acc-open" : ""}`}
                role="listitem"
              >
                <button
                  className="acc-header"
                  onClick={() => toggleAcc(i)}
                  aria-expanded={isOpen}
                  aria-controls={`acc-body-${i}`}
                  id={`acc-btn-${i}`}
                >
                  <div className="acc-icon-wrap">{f.icon}</div>
                  <span className="acc-title">{f.title}</span>
                  <ChevronDown />
                </button>
                <div
                  id={`acc-body-${i}`}
                  className="acc-body"
                  role="region"
                  aria-labelledby={`acc-btn-${i}`}
                  style={{ maxHeight: isOpen ? "200px" : "0" }}
                  aria-hidden={!isOpen}
                >
                  <div className="acc-body-inner">
                    {f.desc}
                    <span className="bento-tag" style={{ display: "inline-block", marginTop: 12 }}>
                      {f.tag}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Features;