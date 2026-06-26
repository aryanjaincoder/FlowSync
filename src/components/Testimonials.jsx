const StarIcon = () => (
  <svg width="14" height="14" viewBox="0 0 20 20" fill="currentColor">
    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
  </svg>
);

const testimonials = [
  {
    name:"Sarah Chen", role:"CTO at TechFlow Inc.", initials:"SC",
    text:"DataFlow cut our manual data entry by 80%. The team now spends time on strategy, not spreadsheets.",
  },
  {
    name:"Michael Rodriguez", role:"Data Operations Manager, ScaleUp", initials:"MR",
    text:"What used to take days now takes minutes. The AI automation is genuinely impressive — and the support team is outstanding.",
  },
  {
    name:"Emily Thompson", role:"Founder, DataDriven Co.", initials:"ET",
    text:"The pricing is transparent and the platform scaled with us. We grew 3× in six months. DataFlow was the backbone.",
  },
];

const Testimonials = () => (
  <section id="testimonials" className="section">
    <div className="section-inner">
      <div className="section-head">
        <span className="section-eyebrow">Testimonials</span>
        <h2>Teams love DataFlow</h2>
        <p>Real results from real customers — not hand-picked edge cases.</p>
      </div>
      <div className="testimonials-grid">
        {testimonials.map((t,i)=>(
          <div key={i} className="testimonial-card">
            <div className="quote-mark">"</div>
            <div className="star-row" aria-label="5 out of 5 stars">{[...Array(5)].map((_,j)=><StarIcon key={j}/>)}</div>
            <p className="testimonial-text">"{t.text}"</p>
            <div className="testimonial-author">
              <div className="author-avatar">{t.initials}</div>
              <div>
                <div className="author-name">{t.name}</div>
                <div className="author-role">{t.role}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Testimonials;