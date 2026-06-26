const Hero = () => (
  <section className="hero">
    <div className="hero-badge"><span></span> Now with GPT-4o integration</div>
    <h1>Your data,<br/>on <span className="accent">auto</span><span className="accent-u">pilot</span></h1>
    <p>AI-powered workflows that eliminate manual data entry, reduce errors by 90%, and free your team to do their best work.</p>
    <div className="hero-ctas">
      <button className="btn-hero btn-hero-primary">
        Start free — no card needed
        <img src="/chevron-right.svg" alt="" width="14" height="14" aria-hidden="true"
          style={{ filter: "brightness(0)", opacity: 0.6 }} />
      </button>
      <button className="btn-hero btn-hero-secondary">▶ Watch 2-min demo</button>
    </div>
    <div className="hero-trust">
      <div className="hero-trust-avatars">
        {["SC","MR","ET","JK"].map(i => <div key={i} className="avatar-mini">{i}</div>)}
      </div>
      <span>Trusted by 12,000+ teams worldwide</span>
    </div>
    <div className="dashboard-wrap" role="img" aria-label="DataFlow dashboard preview">
      <div className="dash-toolbar">
        <div className="dash-dots">
          <div className="dot dot-red"/><div className="dot dot-yellow"/><div className="dot dot-green"/>
        </div>
        <div className="dash-url">🔒 app.dataflow.io/dashboard</div>
      </div>
      <div className="dash-body">
        <div className="dash-sidebar">
          {[{l:"Overview",a:true},{l:"Workflows"},{l:"Analytics"},{l:"Integrations"},{l:"Team"},{l:"Settings"}].map(({l,a})=>(
            <div key={l} className={`dash-nav-item${a?" active":""}`}><div className="dash-nav-icon"/>{l}</div>
          ))}
        </div>
        <div>
          <div className="dash-metrics">
            {[
              {label:"Records processed",value:"1.4M",change:"↑ +12% this week"},
              {label:"Active workflows",value:"47",change:"↑ +3 today"},
              {label:"Time saved",value:"312h",change:"↑ this month"},
            ].map(m=>(
              <div key={m.label} className="metric-card">
                <div className="metric-label">{m.label}</div>
                <div className="metric-value">{m.value}</div>
                <div className="metric-change">{m.change}</div>
              </div>
            ))}
          </div>
          <div className="dash-chart-area">
            <div className="chart-title">Records processed — last 7 days</div>
            <div className="bars">
              {[{h:45,c:""},{h:62,c:"med"},{h:38,c:""},{h:71,c:"hi"},{h:55,c:""},{h:88,c:"hi"},{h:74,c:"med"}].map(({h,c},i)=>(
                <div key={i} className={`bar${c?" "+c:""}`} style={{height:`${h}%`}}/>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default Hero;