import { useRef, useEffect, memo } from "react";

const pricingMatrix = {
  starter:    29,
  pro:        79,
  enterprise: 199,
};

const currencyConfig = {
  USD: { symbol: "$", rate: 1,     label: "USD ($)" },
  INR: { symbol: "₹", rate: 83,   label: "INR (₹)" },
  EUR: { symbol: "€", rate: 0.92, label: "EUR (€)" },
};

const ANNUAL_DISCOUNT = 0.80;

const calcMonthly = (base, currency, billing) => {
  const rate = currencyConfig[currency].rate;
  const monthly = billing === "annual" ? base * ANNUAL_DISCOUNT : base;
  return Math.round(monthly * rate);
};

const calcAnnualTotal = (base, currency) => {
  const rate = currencyConfig[currency].rate;
  return Math.round(base * 12 * ANNUAL_DISCOUNT * rate);
};

const plansConfig = [
  {
    key: "starter",
    name: "Starter",
    desc: "For individuals and small teams just getting started.",
    basePrice: pricingMatrix.starter,
    popular: false,
    features: [
      "Up to 10,000 records / month",
      "5 automation workflows",
      "CSV & JSON connectors",
      "Email support",
    ],
    cta: "Get started",
    ctaClass: "btn-plan-outline",
  },
  {
    key: "pro",
    name: "Professional",
    desc: "For growing teams running mission-critical operations.",
    basePrice: pricingMatrix.pro,
    popular: true,
    features: [
      "Up to 100,000 records / month",
      "Unlimited workflows",
      "200+ integrations",
      "Priority support",
      "Advanced analytics",
    ],
    cta: "Get started",
    ctaClass: "btn-plan-fill",
  },
  {
    key: "enterprise",
    name: "Enterprise",
    desc: "For large organisations with complex, custom needs.",
    basePrice: pricingMatrix.enterprise,
    popular: false,
    features: [
      "Unlimited records",
      "Custom integrations",
      "Dedicated account manager",
      "SLA guarantee",
      "SSO & audit logs",
    ],
    cta: "Talk to sales",
    ctaClass: "btn-plan-outline",
  },
];

const CheckIcon = () => (
  <svg
    width="10" height="10" viewBox="0 0 24 24"
    fill="none" stroke="currentColor"
    strokeWidth={3.5} strokeLinecap="round" strokeLinejoin="round"
  >
    <path d="M5 13l4 4L19 7" />
  </svg>
);

const PricingCard = memo(({ plan, cardRef }) => (
  <div
    ref={cardRef}
    className={`pricing-card${plan.popular ? " popular" : ""}`}
  >
    {plan.popular && <div className="popular-badge">Most popular</div>}
    <div className="plan-name">{plan.name}</div>
    <div className="plan-desc">{plan.desc}</div>

    <div className="plan-price">
      <span className="price-currency" data-price-symbol>$</span>
      <span className="price-num"     data-price-num>0</span>
      <span className="price-period"> / mo</span>
    </div>

    <div className="plan-annual-note" data-annual-note style={{ display: "none" }}>
      Billed annually — <span data-annual-total />
    </div>

    <ul className="plan-features">
      {plan.features.map(f => (
        <li key={f}>
          <div className="check-icon"><CheckIcon /></div>
          {f}
        </li>
      ))}
    </ul>

    <button className={`btn-plan ${plan.ctaClass}`}>
      {plan.cta}
      <img
        src="/chevron-right.svg" alt="" width="12" height="12" aria-hidden="true"
        style={{
          filter: plan.popular
            ? "brightness(0)"
            : "brightness(0) invert(0.3)",
          opacity: 0.7,
        }}
      />
    </button>
  </div>
));

const updatePriceNodes = (cardRefs, billing, currency) => {
  plansConfig.forEach((plan, i) => {
    const card = cardRefs[i]?.current;
    if (!card) return;

    const symbol       = currencyConfig[currency].symbol;
    const monthly      = calcMonthly(plan.basePrice, currency, billing);
    const annualTotal  = calcAnnualTotal(plan.basePrice, currency);
    const isAnnual     = billing === "annual";

    card.querySelector("[data-price-symbol]").textContent   = symbol;
    card.querySelector("[data-price-num]").textContent      = monthly.toLocaleString();
    const noteEl = card.querySelector("[data-annual-note]");
    noteEl.style.display = isAnnual ? "block" : "none";
    if (isAnnual) {
      card.querySelector("[data-annual-total]").textContent =
        `${symbol}${annualTotal.toLocaleString()} / yr`;
    }
  });
};

const Pricing = () => {
  // billing & currency are refs — changing them does NOT trigger re-render
  const billingRef  = useRef("monthly");
  const currencyRef = useRef("USD");

  // One ref per card for direct DOM access
  const cardRefs = plansConfig.map(() => useRef(null));

  // UI control refs — for toggling active class on buttons
  const toggleMonthlyRef = useRef(null);
  const toggleAnnualRef  = useRef(null);
  const saveBadgeRef     = useRef(null);
  const currencySelectRef = useRef(null);

  useEffect(() => {
    updatePriceNodes(cardRefs, billingRef.current, currencyRef.current);
  }, []);

  const handleBilling = (val) => {
    if (billingRef.current === val) return;
    billingRef.current = val;

    toggleMonthlyRef.current?.classList.toggle("active", val === "monthly");
    toggleAnnualRef.current?.classList.toggle("active",  val === "annual");
    if (saveBadgeRef.current) {
      saveBadgeRef.current.style.display = val === "annual" ? "inline-block" : "none";
    }

    updatePriceNodes(cardRefs, val, currencyRef.current);
  };

  const handleCurrency = (val) => {
    if (currencyRef.current === val) return;
    currencyRef.current = val;
    updatePriceNodes(cardRefs, billingRef.current, val);
  };

  return (
    <section id="pricing" className="section section-alt" aria-labelledby="pricing-heading">
      <div className="section-inner">
        <div className="section-head">
          <span className="section-eyebrow">Pricing</span>
          <h2 id="pricing-heading">Simple, transparent pricing</h2>
          <p>No hidden fees. No surprise overages. Cancel any time.</p>
        </div>

        <div className="pricing-controls">
          <div className="toggle-group" role="group" aria-label="Billing cycle">
            <button
              ref={toggleMonthlyRef}
              className="toggle-btn active"
              onClick={() => handleBilling("monthly")}
              aria-pressed={true}
            >
              Monthly
            </button>
            <button
              ref={toggleAnnualRef}
              className="toggle-btn"
              onClick={() => handleBilling("annual")}
              aria-pressed={false}
            >
              Annual
            </button>
          </div>

          <span
            ref={saveBadgeRef}
            className="save-badge"
            style={{ display: "none" }}
            aria-live="polite"
          >
            Save 20%
          </span>

          <select
            ref={currencySelectRef}
            className="currency-select"
            defaultValue="USD"
            onChange={e => handleCurrency(e.target.value)}
            aria-label="Select currency"
          >
            {Object.entries(currencyConfig).map(([key, val]) => (
              <option key={key} value={key}>{val.label}</option>
            ))}
          </select>
        </div>

        <div className="pricing-grid">
          {plansConfig.map((plan, i) => (
            <PricingCard key={plan.key} plan={plan} cardRef={cardRefs[i]} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;