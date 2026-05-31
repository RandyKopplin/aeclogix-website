import type { Metadata } from "next";
import Script from "next/script";

export const metadata: Metadata = {
  title: "RFP Radar - Free Tool for AEC Firms | AECLOGIX",
  description:
    "Turn any 80-page RFP into a priority-ranked checklist in 60 seconds. Free tool for small-firm architects and engineers. Built by AECLOGIX.",
  openGraph: {
    title: "RFP Radar - Free Tool for AEC Firms | AECLOGIX",
    description:
      "Turn any 80-page RFP into a priority-ranked checklist in 60 seconds. Free.",
    url: "https://aeclogix.com/rfp-radar",
    type: "website",
    images: ["https://aeclogix.com/og-rfp-radar.png"],
  },
  twitter: { card: "summary_large_image" },
};

export default function RFPRadarLanding() {
  const css = `
        :root {
          --orange: #f79546;
          --black: #0e0e0e;
          --white: #ffffff;
          --gray: #6b6b6b;
          --light: #f4f4f2;
          --navy: #2a3550;
          --dark-gray: #1a1a1a;
          --font-display: 'Rajdhani', sans-serif;
          --font-body: 'DM Sans', sans-serif;
          --font-mono: 'DM Mono', monospace;
        }
        * { margin: 0; padding: 0; box-sizing: border-box; }
        html { scroll-behavior: smooth; }
        body { background: var(--light); color: var(--black); font-family: var(--font-body); font-size: 15px; line-height: 1.6; -webkit-font-smoothing: antialiased; }
        a { color: inherit; text-decoration: none; }
        button { font-family: inherit; cursor: pointer; border: none; background: none; }
        .wordmark { font-family: var(--font-display); font-weight: 700; letter-spacing: 0.04em; line-height: 1; display: inline-flex; align-items: baseline; }
        .wordmark .aec { color: var(--orange); }
        .wordmark .logix-white { color: var(--white); }
        .wordmark .logix-black { color: var(--black); }
        .nav { position: sticky; top: 0; z-index: 100; background: var(--black); height: 64px; padding: 0 40px; display: flex; align-items: center; justify-content: space-between; border-bottom: 1px solid rgba(247,149,70,0.15); overflow: hidden; }
        .nav::before { content: ''; position: absolute; inset: 0; background-image: linear-gradient(rgba(247,149,70,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(247,149,70,0.04) 1px, transparent 1px); background-size: 48px 48px; }
        .nav-left, .nav-right { position: relative; z-index: 1; display: flex; align-items: center; gap: 16px; }
        .nav-context { font-family: var(--font-mono); font-size: 10px; letter-spacing: 0.22em; text-transform: uppercase; color: var(--gray); }
        .nav-cta { background: var(--orange); color: var(--black); padding: 10px 22px; font-family: var(--font-body); font-weight: 600; font-size: 12px; letter-spacing: 0.08em; text-transform: uppercase; border: 2px solid var(--orange); transition: background 0.15s; }
        .nav-cta:hover { background: #ffb26b; border-color: #ffb26b; }
        .dark { background: var(--black); color: var(--white); position: relative; overflow: hidden; }
        .dark::before { content: ''; position: absolute; inset: 0; background-image: linear-gradient(rgba(247,149,70,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(247,149,70,0.05) 1px, transparent 1px); background-size: 48px 48px; pointer-events: none; }
        .glow-tr::after { content: ''; position: absolute; top: -15%; right: -10%; width: 520px; height: 520px; background: radial-gradient(circle, rgba(247,149,70,0.13) 0%, transparent 70%); pointer-events: none; }
        .glow-tl::after { content: ''; position: absolute; top: -15%; left: -10%; width: 520px; height: 520px; background: radial-gradient(circle, rgba(247,149,70,0.13) 0%, transparent 70%); pointer-events: none; }
        .glow-center::after { content: ''; position: absolute; top: -20%; left: 50%; transform: translateX(-50%); width: 700px; height: 700px; background: radial-gradient(circle, rgba(247,149,70,0.12) 0%, transparent 70%); pointer-events: none; }
        .container { max-width: 1180px; margin: 0 auto; padding: 0 40px; position: relative; z-index: 1; }
        .section-label { font-family: var(--font-mono); font-size: 10px; font-weight: 500; letter-spacing: 0.28em; text-transform: uppercase; color: var(--orange); margin-bottom: 14px; display: flex; align-items: center; gap: 14px; }
        .section-label::after { content: ''; flex: 1; height: 1px; background: var(--orange); opacity: 0.2; }
        .section-title { font-family: var(--font-display); font-weight: 700; font-size: clamp(32px, 5vw, 46px); line-height: 1.0; letter-spacing: 0.02em; margin-bottom: 18px; text-transform: uppercase; }
        .dark .section-title { color: var(--white); }
        .section-body { font-size: 16px; font-weight: 300; color: var(--gray); max-width: 640px; margin-bottom: 40px; line-height: 1.75; }
        .dark .section-body { color: #9a9a9a; }
        .hero { padding: 100px 0 120px; }
        .hero-grid { display: grid; grid-template-columns: 1.15fr 1fr; gap: 72px; align-items: center; }
        .hero-eyebrow { font-family: var(--font-mono); font-size: 11px; letter-spacing: 0.24em; text-transform: uppercase; color: var(--orange); margin-bottom: 28px; }
        .hero-title { font-family: var(--font-display); font-weight: 700; font-size: clamp(40px, 6vw, 68px); line-height: 0.98; letter-spacing: 0.01em; color: var(--white); text-transform: uppercase; margin-bottom: 28px; }
        .hero-sub { font-size: 18px; font-weight: 300; color: #a8a8a8; line-height: 1.65; margin-bottom: 40px; max-width: 560px; }
        .btn-primary { background: var(--orange); color: var(--black); padding: 16px 36px; font-family: var(--font-body); font-size: 13px; font-weight: 600; letter-spacing: 0.08em; text-transform: uppercase; border: 2px solid var(--orange); display: inline-block; transition: background 0.15s; }
        .btn-primary:hover { background: #ffb26b; border-color: #ffb26b; }
        .hero-disclaimer { margin-top: 24px; font-family: var(--font-mono); font-size: 10px; letter-spacing: 0.22em; text-transform: uppercase; color: var(--orange); }
        .sample-card { background: var(--dark-gray); border: 1px solid rgba(247,149,70,0.2); padding: 28px; }
        .sample-label { font-family: var(--font-mono); font-size: 10px; letter-spacing: 0.22em; text-transform: uppercase; color: var(--orange); margin-bottom: 20px; padding-bottom: 14px; border-bottom: 1px solid rgba(247,149,70,0.15); }
        .sample-item { display: grid; grid-template-columns: auto 1fr auto; gap: 14px; align-items: center; padding: 12px 0; border-bottom: 1px solid rgba(255,255,255,0.05); }
        .sample-item:last-child { border-bottom: none; }
        .sample-check { width: 16px; height: 16px; border: 1.5px solid var(--orange); display: inline-block; }
        .sample-text { color: var(--white); font-size: 13px; line-height: 1.5; }
        .sample-tag { font-family: var(--font-mono); font-size: 9px; letter-spacing: 0.18em; text-transform: uppercase; padding: 4px 10px; border: 1px solid; }
        .tag-high { color: var(--orange); border-color: var(--orange); background: rgba(247,149,70,0.08); }
        .tag-med { color: #9a9a9a; border-color: rgba(154,154,154,0.3); }
        .tag-low { color: var(--gray); border-color: rgba(107,107,107,0.25); }
        .light { background: var(--light); padding: 100px 0; }
        .light .section-title { color: var(--black); }
        .three-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 2px; background: rgba(14,14,14,0.08); margin-top: 24px; }
        .grid-card { background: var(--white); padding: 36px 32px; }
        .card-tag { font-family: var(--font-mono); font-size: 11px; letter-spacing: 0.22em; color: var(--orange); margin-bottom: 14px; }
        .card-title { font-family: var(--font-display); font-weight: 700; font-size: 22px; text-transform: uppercase; letter-spacing: 0.02em; margin-bottom: 12px; }
        .card-body { font-size: 14px; color: var(--gray); line-height: 1.7; font-weight: 300; }
        .steps-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 2px; background: rgba(14,14,14,0.08); margin-top: 24px; }
        .step { background: var(--white); padding: 44px 32px; }
        .step-num { font-family: var(--font-display); font-weight: 700; font-size: 56px; color: var(--orange); line-height: 1; margin-bottom: 18px; }
        .step-title { font-family: var(--font-display); font-weight: 700; font-size: 22px; text-transform: uppercase; letter-spacing: 0.02em; margin-bottom: 12px; }
        .step-body { font-size: 14px; color: var(--gray); line-height: 1.7; font-weight: 300; }
        .value-stack { padding: 100px 0; }
        .value-list { display: grid; gap: 24px; margin-top: 40px; max-width: 860px; }
        .value-row { display: grid; grid-template-columns: 44px 1fr; gap: 24px; padding-bottom: 24px; border-bottom: 1px solid rgba(247,149,70,0.15); }
        .value-row:last-child { border-bottom: none; padding-bottom: 0; }
        .value-check { width: 32px; height: 32px; border: 2px solid var(--orange); display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
        .value-check svg { width: 16px; height: 16px; stroke: var(--orange); stroke-width: 3; fill: none; }
        .value-head { font-family: var(--font-display); font-weight: 700; font-size: 20px; color: var(--white); text-transform: uppercase; letter-spacing: 0.02em; margin-bottom: 6px; }
        .value-body { font-size: 15px; color: #9a9a9a; line-height: 1.65; font-weight: 300; }
        .proof { background: var(--white); padding: 100px 0; }
        .proof .section-title { color: var(--black); }
        .logos-row { display: grid; grid-template-columns: repeat(4, 1fr); gap: 2px; background: rgba(14,14,14,0.08); margin: 40px 0 48px; }
        .logo-box { background: var(--light); padding: 48px 32px; display: flex; align-items: center; justify-content: center; border: 1px dashed rgba(247,149,70,0.3); font-family: var(--font-mono); font-size: 10px; letter-spacing: 0.22em; text-transform: uppercase; color: var(--gray); }
        .testimonial { background: var(--white); border-left: 3px solid var(--orange); padding: 36px 40px; max-width: 760px; }
        .testimonial-quote { font-family: var(--font-display); font-weight: 500; font-size: 22px; line-height: 1.45; color: var(--black); margin-bottom: 20px; }
        .testimonial-quote::before { content: '"'; color: var(--orange); margin-right: 4px; }
        .testimonial-attr { font-family: var(--font-mono); font-size: 11px; letter-spacing: 0.2em; text-transform: uppercase; color: var(--orange); }
        .form-section { padding: 100px 0; }
        .form-wrap { max-width: 560px; margin: 0 auto; text-align: center; }
        .form-wrap .section-label { justify-content: center; }
        .form-wrap .section-label::before { content: ''; flex: 1; height: 1px; background: var(--orange); opacity: 0.2; }
        .form-title { font-family: var(--font-display); font-weight: 700; font-size: clamp(34px, 4.5vw, 52px); color: var(--white); text-transform: uppercase; letter-spacing: 0.01em; line-height: 1.02; margin-bottom: 20px; }
        .form-sub { font-size: 16px; color: #9a9a9a; font-weight: 300; margin-bottom: 40px; line-height: 1.65; }
        form { display: grid; gap: 14px; text-align: left; }
        .field label { display: block; font-family: var(--font-mono); font-size: 10px; letter-spacing: 0.22em; text-transform: uppercase; color: var(--orange); margin-bottom: 8px; }
        .field input, .field select { width: 100%; background: var(--black); border: 1px solid rgba(247,149,70,0.3); color: var(--white); padding: 14px 16px; font-family: var(--font-body); font-size: 15px; font-weight: 400; outline: none; transition: border-color 0.15s; }
        .field input:focus, .field select:focus { border-color: var(--orange); }
        .field input::placeholder { color: #666; }
        .honeypot { position: absolute; left: -10000px; width: 1px; height: 1px; opacity: 0; }
        .submit-btn { margin-top: 18px; width: 100%; background: var(--orange); color: var(--black); padding: 18px 32px; font-family: var(--font-body); font-weight: 600; font-size: 14px; letter-spacing: 0.08em; text-transform: uppercase; border: 2px solid var(--orange); transition: background 0.15s; }
        .submit-btn:hover:not(:disabled) { background: #ffb26b; border-color: #ffb26b; }
        .submit-btn:disabled { opacity: 0.6; cursor: wait; }
        .form-privacy { margin-top: 20px; text-align: center; font-family: var(--font-mono); font-size: 10px; letter-spacing: 0.18em; text-transform: uppercase; color: var(--gray); }
        .form-alert { margin-top: 16px; padding: 14px 18px; border-left: 3px solid var(--orange); background: rgba(247,149,70,0.08); color: var(--orange); font-size: 14px; display: none; }
        .form-alert.visible { display: block; }
        .faq-list { display: grid; gap: 12px; margin-top: 40px; max-width: 860px; }
        .faq-item { background: var(--white); border: 1px solid rgba(14,14,14,0.08); }
        .faq-q { width: 100%; text-align: left; padding: 24px 28px; font-family: var(--font-display); font-weight: 600; font-size: 18px; text-transform: uppercase; letter-spacing: 0.02em; display: flex; justify-content: space-between; align-items: center; color: var(--black); }
        .faq-item.open { border-left: 3px solid var(--orange); }
        .faq-plus { font-family: var(--font-mono); color: var(--orange); font-size: 20px; transition: transform 0.2s; }
        .faq-item.open .faq-plus { transform: rotate(45deg); }
        .faq-a { max-height: 0; overflow: hidden; transition: max-height 0.3s ease, padding 0.3s ease; padding: 0 28px; font-size: 15px; color: var(--gray); font-weight: 300; line-height: 1.7; }
        .faq-item.open .faq-a { max-height: 400px; padding: 0 28px 24px; }
        .final-cta { padding: 100px 0; text-align: center; }
        .final-cta .section-label { justify-content: center; }
        .final-cta .section-label::before { content: ''; flex: 1; height: 1px; background: var(--orange); opacity: 0.2; }
        .final-title { font-family: var(--font-display); font-weight: 700; font-size: clamp(36px, 5vw, 56px); color: var(--white); text-transform: uppercase; letter-spacing: 0.01em; line-height: 1.02; margin-bottom: 36px; max-width: 800px; margin-left: auto; margin-right: auto; }
        .footer { background: var(--black); padding: 56px 40px; position: relative; overflow: hidden; }
        .footer::before { content: ''; position: absolute; inset: 0; background-image: linear-gradient(rgba(247,149,70,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(247,149,70,0.04) 1px, transparent 1px); background-size: 48px 48px; }
        .footer-inner { position: relative; z-index: 1; max-width: 1180px; margin: 0 auto; display: flex; justify-content: space-between; align-items: flex-end; flex-wrap: wrap; gap: 24px; }
        .footer-tag { font-family: var(--font-mono); font-size: 11px; letter-spacing: 0.18em; color: var(--gray); text-transform: uppercase; margin-top: 10px; }
        .footer-meta { font-family: var(--font-mono); font-size: 10px; letter-spacing: 0.18em; color: var(--gray); text-align: right; line-height: 2; text-transform: uppercase; }
        .footer-meta a:hover { color: var(--orange); }
        @media (max-width: 1024px) { .hero-grid { grid-template-columns: 1fr; gap: 56px; } .three-grid, .steps-grid { grid-template-columns: 1fr; } .logos-row { grid-template-columns: repeat(2, 1fr); } }
        @media (max-width: 640px) { .container { padding: 0 24px; } .nav { padding: 0 20px; } .nav-context { display: none; } .hero { padding: 64px 0 80px; } .light, .value-stack, .form-section, .final-cta, .proof { padding: 72px 0; } .footer { padding: 48px 24px; } .footer-inner { flex-direction: column; align-items: flex-start; } .footer-meta { text-align: left; } .hero-grid { gap: 40px; } .logos-row { grid-template-columns: 1fr; } }
        button:focus-visible, a:focus-visible, input:focus-visible, select:focus-visible { outline: 2px solid var(--orange); outline-offset: 2px; }
      `;

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: css }} />

      <link
        href="https://fonts.googleapis.com/css2?family=Rajdhani:wght@500;600;700&family=DM+Sans:wght@300;400;500;600&family=DM+Mono:wght@300;400;500&display=swap"
        rel="stylesheet"
      />

      <nav className="nav" aria-label="Primary">
        <div className="nav-left">
          <a href="https://aeclogix.com" aria-label="AECLOGIX home">
            <span className="wordmark" style={{ fontSize: 22 }}>
              <span className="aec">AEC</span>
              <span className="logix-white">LOGIX</span>
            </span>
          </a>
          <span className="nav-context">/ RFP RADAR</span>
        </div>
        <div className="nav-right">
          <a href="#get-tool" className="nav-cta">Get the Tool</a>
        </div>
      </nav>

      <section className="dark glow-tr hero" aria-label="Hero">
        <div className="container">
          <div className="hero-grid">
            <div>
              <div className="hero-eyebrow">AECLOGIX / Free Tool</div>
              <h1 className="hero-title">Turn Any RFP Into a Priority Checklist in 60 Seconds.</h1>
              <p className="hero-sub">
                Paste an 80-page RFP. RFP Radar pulls every submittal requirement, scope item, and
                hidden compliance trap. Color-coded by priority. Export to PDF or Word. Free.
              </p>
              <a href="#get-tool" className="btn-primary" data-event="cta_click_hero">
                Get the Tool
              </a>
              <div className="hero-disclaimer">No credit card / PDF + Word / Browser-based</div>
            </div>

            <aside className="sample-card" aria-label="Sample output preview">
              <div className="sample-label">Sample Output</div>
              <div className="sample-item">
                <span className="sample-check" aria-hidden="true"></span>
                <span className="sample-text">Licensed architect in state of filing required</span>
                <span className="sample-tag tag-high">High</span>
              </div>
              <div className="sample-item">
                <span className="sample-check" aria-hidden="true"></span>
                <span className="sample-text">Healthcare facility design experience 5+ years</span>
                <span className="sample-tag tag-high">High</span>
              </div>
              <div className="sample-item">
                <span className="sample-check" aria-hidden="true"></span>
                <span className="sample-text">Submittal format: 2 hard copies + 1 USB</span>
                <span className="sample-tag tag-med">Med</span>
              </div>
              <div className="sample-item">
                <span className="sample-check" aria-hidden="true"></span>
                <span className="sample-text">MBE participation target 12 percent</span>
                <span className="sample-tag tag-med">Med</span>
              </div>
              <div className="sample-item">
                <span className="sample-check" aria-hidden="true"></span>
                <span className="sample-text">LEED Silver path preferred, not required</span>
                <span className="sample-tag tag-low">Low</span>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className="light" aria-label="The problem">
        <div className="container">
          <div className="section-label">01 / The Problem</div>
          <h2 className="section-title">You Read Every RFP Three Times. You Still Miss Things.</h2>
          <p className="section-body">
            Small firms do not have a proposal team. The principal is the estimator, the writer, and
            the proofreader. One missed submittal format kills the bid. One missed code reference
            kills the contract.
          </p>
          <div className="three-grid">
            <div className="grid-card">
              <div className="card-tag">01</div>
              <h3 className="card-title">Hidden Requirements</h3>
              <p className="card-body">
                Licensing rules, MBE participation, insurance minimums. These bury themselves in
                appendix G on page 47.
              </p>
            </div>
            <div className="grid-card">
              <div className="card-tag">02</div>
              <h3 className="card-title">Manual Checklists</h3>
              <p className="card-body">
                Four to six hours of spreadsheet work per RFP. Your Saturday. Every time.
              </p>
            </div>
            <div className="grid-card">
              <div className="card-tag">03</div>
              <h3 className="card-title">No Second Reader</h3>
              <p className="card-body">
                At a 15-person firm, the one person qualified to review the RFP is also the one who
                wrote the response.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="light" style={{ paddingTop: 0 }} aria-label="How it works">
        <div className="container">
          <div className="section-label">02 / How It Works</div>
          <h2 className="section-title">Three Steps. Under a Minute.</h2>
          <div className="steps-grid">
            <div className="step">
              <div className="step-num">01</div>
              <h3 className="step-title">Paste the RFP</h3>
              <p className="step-body">
                Upload a PDF or Word doc. Or paste the text. File parsing happens in your browser.
                The raw RFP never touches our servers.
              </p>
            </div>
            <div className="step">
              <div className="step-num">02</div>
              <h3 className="step-title">AI Extracts Requirements</h3>
              <p className="step-body">
                Claude reads every section. Tags each requirement by priority. Flags hidden
                compliance items.
              </p>
            </div>
            <div className="step">
              <div className="step-num">03</div>
              <h3 className="step-title">Download the Checklist</h3>
              <p className="step-body">
                Export to PDF or Markdown. Color-coded by priority. Ready for your proposal team.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="dark glow-tl value-stack" aria-label="What you get">
        <div className="container">
          <div className="section-label">03 / What You Get</div>
          <h2 className="section-title">Four Deliverables. Zero Cost.</h2>
          <div className="value-list">
            {[
              {
                head: "Unlimited RFP Checklists",
                body: "Extract as many as you want. Priority-ranked, exportable to PDF or Markdown.",
              },
              {
                head: "5 Requirements That Kill Small-Firm Bids",
                body: "A one-page PDF emailed the moment you subscribe. The five most-missed requirements in AEC proposals and how to catch them.",
              },
              {
                head: "Weekly AEC Proposal Tactics",
                body: "Short emails. Real practitioner playbooks. Unsubscribe in one click.",
              },
              {
                head: "Early Access to AECLOGIX Tools",
                body: "First access to operator-grade automation systems built for AEC firms.",
              },
            ].map((item) => (
              <div className="value-row" key={item.head}>
                <div className="value-check" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <polyline points="4 12 10 18 20 6" />
                  </svg>
                </div>
                <div>
                  <h3 className="value-head">{item.head}</h3>
                  <p className="value-body">{item.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="proof" aria-label="Social proof">
        <div className="container">
          <div className="section-label">04 / Trusted By</div>
          <h2 className="section-title">Small Firms Using AECLOGIX Today</h2>
          <div className="logos-row" aria-label="Client logos">
            <div className="logo-box">Logo 01</div>
            <div className="logo-box">Logo 02</div>
            <div className="logo-box">Logo 03</div>
            <div className="logo-box">Logo 04</div>
          </div>
          <figure className="testimonial">
            <blockquote className="testimonial-quote">
              Placeholder testimonial. Principal quote about time saved on the first RFP. Replace
              before launch.
            </blockquote>
            <figcaption className="testimonial-attr">
              First Last / Principal / Firm Name
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="dark glow-center form-section" id="get-tool" aria-label="Get the tool">
        <div className="container">
          <div className="form-wrap">
            <div className="section-label">05 / Get the Tool</div>
            <h2 className="form-title">Your First Checklist Is One Form Away.</h2>
            <p className="form-sub">
              Enter your details. We send the bonus PDF and open RFP Radar.
            </p>

            <form id="lead-form" noValidate>
              <div className="field">
                <label htmlFor="firstName">First Name</label>
                <input
                  id="firstName"
                  name="firstName"
                  type="text"
                  required
                  autoComplete="given-name"
                  placeholder="Jane"
                />
              </div>
              <div className="field">
                <label htmlFor="email">Email</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="you@firm.com"
                />
              </div>
              <div className="field">
                <label htmlFor="firmName">Firm Name (optional)</label>
                <input
                  id="firmName"
                  name="firmName"
                  type="text"
                  autoComplete="organization"
                  placeholder="Firm LLC"
                />
              </div>
              <div className="field">
                <label htmlFor="role">Role (optional)</label>
                <select id="role" name="role">
                  <option value="">Select one</option>
                  <option value="Principal/Owner">Principal or Owner</option>
                  <option value="Project Architect">Project Architect</option>
                  <option value="Project Engineer">Project Engineer</option>
                  <option value="Business Development">Business Development</option>
                  <option value="Other">Other</option>
                </select>
              </div>
              <div className="honeypot" aria-hidden="true">
                <label htmlFor="website">Website</label>
                <input
                  id="website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                />
              </div>
              <button type="submit" className="submit-btn" id="submitBtn">
                Open RFP Radar
              </button>
              <div className="form-alert" id="formAlert" role="alert"></div>
            </form>

            <div className="form-privacy">No spam / Unsubscribe anytime / GDPR compliant</div>
          </div>
        </div>
      </section>

      <section className="light" aria-label="Frequently asked questions">
        <div className="container">
          <div className="section-label">06 / Questions</div>
          <h2 className="section-title">What People Ask</h2>
          <div className="faq-list">
            {[
              {
                q: "Is this free?",
                a: "Yes. RFP Radar and the bonus PDF cost nothing. We built this so small-firm AEC professionals can try our work before hiring us.",
              },
              {
                q: "What happens to my RFP text?",
                a: "Your RFP is sent to Claude for analysis and then discarded. We do not store your RFP contents. We keep only your email and aggregated usage metrics.",
              },
              {
                q: "How accurate is the extraction?",
                a: "Claude catches the overwhelming majority of explicit requirements and flags common hidden ones. Always review the checklist against the source RFP before you submit. Treat this as a first pass that saves hours, not a replacement for careful review.",
              },
              {
                q: "Who runs AECLOGIX?",
                a: null,
                aHtml: true,
              },
            ].map((item) => (
              <div className="faq-item" key={item.q}>
                <button className="faq-q" aria-expanded="false">
                  {item.q} <span className="faq-plus" aria-hidden="true">+</span>
                </button>
                <div className="faq-a">
                  {item.aHtml ? (
                    <>
                      AECLOGIX builds done-for-you automation for AEC firms. Over 50 years of direct
                      AEC experience. No SaaS. No monthly fees. You own the system when we are done.{" "}
                      <a href="https://aeclogix.com" style={{ color: "var(--orange)" }}>
                        Learn more at aeclogix.com
                      </a>
                      .
                    </>
                  ) : (
                    item.a
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="dark glow-tr final-cta" aria-label="Call to action">
        <div className="container">
          <div className="section-label">07 / Next</div>
          <h2 className="final-title">Your Next RFP Hits Thursday. Get Started Now.</h2>
          <a href="#get-tool" className="btn-primary" data-event="cta_click_final">
            Get the Tool
          </a>
        </div>
      </section>

      <footer className="footer">
        <div className="footer-inner">
          <div>
            <a href="https://aeclogix.com">
              <span className="wordmark" style={{ fontSize: 32 }}>
                <span className="aec">AEC</span>
                <span className="logix-white">LOGIX</span>
              </span>
            </a>
            <div className="footer-tag">Automation as a Service for AEC Firms</div>
          </div>
          <div className="footer-meta">
            <a href="https://aeclogix.com/privacy">Privacy</a> /{" "}
            <a href="https://aeclogix.com/terms">Terms</a> /{" "}
            <a href="https://aeclogix.com/contact">Contact</a>
            <br />
            AECLOGIX.COM
            <br />
            &copy; 2026 AECLOGIX
          </div>
        </div>
      </footer>

      <Script id="rfp-landing-faq" strategy="afterInteractive">{`
        document.querySelectorAll('.faq-q').forEach(function(btn){
          btn.addEventListener('click', function(){
            var item = btn.parentElement;
            var isOpen = item.classList.toggle('open');
            btn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
          });
        });

        function fireEvent(name, detail){
          if (window.dataLayer && typeof window.dataLayer.push === 'function') {
            window.dataLayer.push({ event: name, detail: detail || {} });
          }
        }

        document.querySelectorAll('[data-event]').forEach(function(el){
          el.addEventListener('click', function(){
            fireEvent(el.getAttribute('data-event'));
          });
        });

        var form = document.getElementById('lead-form');
        var alertEl = document.getElementById('formAlert');
        var submitBtn = document.getElementById('submitBtn');

        function showAlert(msg){
          alertEl.textContent = msg;
          alertEl.classList.add('visible');
        }
        function clearAlert(){
          alertEl.classList.remove('visible');
          alertEl.textContent = '';
        }
        function validEmail(s){ return /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(s); }

        form.addEventListener('submit', function(e){
          e.preventDefault();
          clearAlert();
          var data = {
            firstName: form.firstName.value.trim(),
            email: form.email.value.trim(),
            firmName: form.firmName.value.trim(),
            role: form.role.value,
            website: form.website.value,
            magnet: 'rfp-extractor'
          };
          if (data.website) { return; }
          if (!data.firstName) { showAlert('Please enter your first name.'); form.firstName.focus(); return; }
          if (!validEmail(data.email)) { showAlert('Please enter a valid email address.'); form.email.focus(); return; }
          fireEvent('form_submit_attempt');
          submitBtn.disabled = true;
          var originalText = submitBtn.textContent;
          submitBtn.textContent = 'Sending...';
          fetch('/api/subscribe', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
          })
          .then(function(res){ return res.json().then(function(json){ return { ok: res.ok, json: json }; }); })
          .then(function(result){
            if (result.ok && result.json && result.json.success) {
              fireEvent('form_submit_success');
              window.location.href = '/rfp-radar/app?source=aeclogix&email=' + encodeURIComponent(data.email);
            } else {
              fireEvent('form_submit_error', { error: (result.json && result.json.error) || 'unknown' });
              showAlert((result.json && result.json.error) || 'Something went wrong. Please try again.');
              submitBtn.disabled = false;
              submitBtn.textContent = originalText;
            }
          })
          .catch(function(err){
            fireEvent('form_submit_error', { error: String(err) });
            showAlert('Network error. Please try again.');
            submitBtn.disabled = false;
            submitBtn.textContent = originalText;
          });
        });
      `}</Script>
    </>
  );
}
