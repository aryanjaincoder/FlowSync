const CTABanner = () => (
  <section className="cta-banner">
    <h2>Ready to reclaim your team's <span>time?</span></h2>
    <p>Join 12,000+ teams automating their data workflows with FlowSync.</p>
    <div className="cta-row">
      <button className="btn-cta-y">
        Start free — no card needed
        <img src="/chevron-right.svg" alt="" width="14" height="14" aria-hidden="true"
          style={{ filter: "brightness(0)", opacity: 0.6 }} />
      </button>
      <button className="btn-cta-ghost">Talk to sales</button>
    </div>
  </section>
);

export default CTABanner;