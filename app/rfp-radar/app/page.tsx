import type { Metadata } from "next";
import Script from "next/script";

export const metadata: Metadata = {
  title: "RFP Radar - Extract Your Checklist | AECLOGIX",
  description: "Paste an RFP. Get a priority-ranked checklist in 60 seconds.",
  robots: { index: false },
};

export default function RFPRadarApp() {
  return (
    <>
      <style>{`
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
        body { background: var(--light); color: var(--black); font-family: var(--font-body); font-size: 15px; line-height: 1.6; -webkit-font-smoothing: antialiased; min-height: 100vh; }
        a { color: inherit; text-decoration: none; }
        button { font-family: inherit; cursor: pointer; border: none; background: none; }
        .wordmark { font-family: var(--font-display); font-weight: 700; letter-spacing: 0.04em; line-height: 1; display: inline-flex; align-items: baseline; }
        .wordmark .aec { color: var(--orange); }
        .wordmark .logix-white { color: var(--white); }
        .nav { background: var(--black); height: 64px; padding: 0 40px; display: flex; align-items: center; justify-content: space-between; position: relative; overflow: hidden; border-bottom: 1px solid rgba(247,149,70,0.15); }
        .nav::before { content: ''; position: absolute; inset: 0; background-image: linear-gradient(rgba(247,149,70,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(247,149,70,0.04) 1px, transparent 1px); background-size: 48px 48px; }
        .nav-left, .nav-right { position: relative; z-index: 1; display: flex; align-items: center; gap: 16px; }
        .nav-context { font-family: var(--font-mono); font-size: 10px; letter-spacing: 0.22em; text-transform: uppercase; color: var(--gray); }
        .nav-email { font-family: var(--font-mono); font-size: 10px; letter-spacing: 0.14em; text-transform: uppercase; color: var(--orange); }
        main { max-width: 1180px; margin: 0 auto; padding: 48px 40px 96px; }
        .page-label { font-family: var(--font-mono); font-size: 10px; font-weight: 500; letter-spacing: 0.28em; text-transform: uppercase; color: var(--orange); margin-bottom: 14px; display: flex; align-items: center; gap: 14px; }
        .page-label::after { content: ''; flex: 1; height: 1px; background: var(--orange); opacity: 0.2; }
        .page-title { font-family: var(--font-display); font-weight: 700; font-size: clamp(32px, 4.5vw, 44px); line-height: 1.0; letter-spacing: 0.02em; margin-bottom: 14px; text-transform: uppercase; }
        .page-sub { font-size: 16px; color: var(--gray); font-weight: 300; max-width: 640px; margin-bottom: 40px; line-height: 1.65; }
        .view { display: none; }
        .view.active { display: block; }
        .upload-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 2px; background: rgba(14,14,14,0.08); margin-bottom: 32px; }
        .upload-card { background: var(--white); padding: 36px; display: flex; flex-direction: column; }
        .upload-label { font-family: var(--font-mono); font-size: 10px; letter-spacing: 0.22em; text-transform: uppercase; color: var(--orange); margin-bottom: 14px; }
        .upload-title { font-family: var(--font-display); font-weight: 700; font-size: 22px; text-transform: uppercase; letter-spacing: 0.02em; margin-bottom: 18px; }
        .dropzone { border: 2px dashed rgba(14,14,14,0.2); padding: 40px 24px; text-align: center; color: var(--gray); font-size: 14px; flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 12px; cursor: pointer; transition: border-color 0.15s, background 0.15s; }
        .dropzone:hover, .dropzone.drag-over { border-color: var(--orange); background: rgba(247,149,70,0.04); }
        .dropzone strong { color: var(--black); font-weight: 500; }
        .dropzone-hint { font-family: var(--font-mono); font-size: 10px; letter-spacing: 0.18em; text-transform: uppercase; color: var(--gray); }
        .file-selected { margin-top: 16px; padding: 14px 16px; background: rgba(247,149,70,0.08); border-left: 3px solid var(--orange); font-family: var(--font-mono); font-size: 12px; color: var(--black); display: none; justify-content: space-between; align-items: center; }
        .file-selected.visible { display: flex; }
        .file-remove { font-family: var(--font-mono); font-size: 10px; letter-spacing: 0.18em; color: var(--orange); text-transform: uppercase; cursor: pointer; }
        textarea { width: 100%; min-height: 240px; background: var(--light); border: 1px solid rgba(14,14,14,0.12); padding: 16px; font-family: var(--font-mono); font-size: 13px; line-height: 1.6; color: var(--black); resize: vertical; outline: none; flex: 1; }
        textarea:focus { border-color: var(--orange); }
        .controls { display: flex; gap: 16px; align-items: center; flex-wrap: wrap; }
        .btn-primary { background: var(--orange); color: var(--black); padding: 16px 36px; font-family: var(--font-body); font-size: 13px; font-weight: 600; letter-spacing: 0.08em; text-transform: uppercase; border: 2px solid var(--orange); transition: background 0.15s; }
        .btn-primary:hover:not(:disabled) { background: #ffb26b; border-color: #ffb26b; }
        .btn-primary:disabled { opacity: 0.4; cursor: not-allowed; }
        .btn-outline { background: transparent; color: var(--black); padding: 12px 24px; font-family: var(--font-body); font-size: 12px; font-weight: 600; letter-spacing: 0.08em; text-transform: uppercase; border: 2px solid var(--black); transition: background 0.15s, color 0.15s; }
        .btn-outline:hover { background: var(--black); color: var(--white); }
        .btn-dark { background: var(--black); color: var(--white); padding: 12px 24px; font-family: var(--font-body); font-size: 12px; font-weight: 600; letter-spacing: 0.08em; text-transform: uppercase; border: 2px solid var(--black); }
        .char-count { font-family: var(--font-mono); font-size: 11px; letter-spacing: 0.14em; text-transform: uppercase; color: var(--gray); }
        .alert { padding: 14px 18px; border-left: 3px solid var(--orange); background: rgba(247,149,70,0.08); color: var(--orange); font-size: 14px; margin-top: 16px; display: none; }
        .alert.visible { display: block; }
        .alert.error { border-color: #dc2626; background: rgba(220,38,38,0.08); color: #dc2626; }
        .processing-card { background: var(--black); color: var(--white); padding: 48px 40px; position: relative; overflow: hidden; min-height: 320px; }
        .processing-card::before { content: ''; position: absolute; inset: 0; background-image: linear-gradient(rgba(247,149,70,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(247,149,70,0.05) 1px, transparent 1px); background-size: 48px 48px; }
        .processing-inner { position: relative; z-index: 1; }
        .processing-label { font-family: var(--font-mono); font-size: 10px; letter-spacing: 0.24em; text-transform: uppercase; color: var(--orange); margin-bottom: 14px; }
        .processing-title { font-family: var(--font-display); font-weight: 700; font-size: 32px; text-transform: uppercase; color: var(--white); margin-bottom: 24px; }
        .progress-bar { height: 3px; background: rgba(247,149,70,0.2); margin-bottom: 32px; position: relative; overflow: hidden; }
        .progress-bar::after { content: ''; position: absolute; left: 0; top: 0; height: 100%; width: 30%; background: var(--orange); animation: progress-slide 1.6s ease-in-out infinite; }
        @keyframes progress-slide { 0% { left: -30%; } 100% { left: 100%; } }
        .status-line { font-family: var(--font-mono); font-size: 12px; letter-spacing: 0.1em; color: #9a9a9a; margin-bottom: 8px; }
        .status-line .check { color: var(--orange); margin-right: 8px; }
        .status-line.active { color: var(--white); }
        .status-line.active .dot { color: var(--orange); animation: pulse 1s infinite; margin-right: 8px; }
        @keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.3; } }
        .gate-card { background: var(--white); border: 1px solid rgba(14,14,14,0.08); padding: 48px 40px; max-width: 560px; margin: 0 auto; }
        .gate-label { font-family: var(--font-mono); font-size: 10px; letter-spacing: 0.22em; text-transform: uppercase; color: var(--orange); margin-bottom: 12px; }
        .gate-title { font-family: var(--font-display); font-weight: 700; font-size: 28px; text-transform: uppercase; margin-bottom: 12px; }
        .gate-sub { font-size: 15px; color: var(--gray); font-weight: 300; margin-bottom: 28px; line-height: 1.65; }
        .gate-preview { background: var(--light); padding: 20px 24px; margin-bottom: 28px; border-left: 3px solid var(--orange); }
        .gate-preview-row { font-family: var(--font-mono); font-size: 12px; color: var(--black); letter-spacing: 0.08em; margin-bottom: 6px; }
        .gate-preview-row:last-child { margin-bottom: 0; }
        .gate-preview-label { color: var(--orange); margin-right: 8px; }
        .gate-field { margin-bottom: 14px; }
        .gate-field label { display: block; font-family: var(--font-mono); font-size: 10px; letter-spacing: 0.22em; text-transform: uppercase; color: var(--orange); margin-bottom: 8px; }
        .gate-field input { width: 100%; background: var(--light); border: 1px solid rgba(14,14,14,0.15); color: var(--black); padding: 14px 16px; font-family: var(--font-body); font-size: 15px; outline: none; transition: border-color 0.15s; }
        .gate-field input:focus { border-color: var(--orange); }
        .gate-field input::placeholder { color: #aaa; }
        .gate-submit { width: 100%; background: var(--orange); color: var(--black); padding: 18px 32px; font-family: var(--font-body); font-weight: 600; font-size: 14px; letter-spacing: 0.08em; text-transform: uppercase; border: 2px solid var(--orange); margin-top: 4px; transition: background 0.15s; }
        .gate-submit:hover:not(:disabled) { background: #ffb26b; border-color: #ffb26b; }
        .gate-submit:disabled { opacity: 0.6; cursor: wait; }
        .gate-alert { margin-top: 14px; padding: 12px 16px; border-left: 3px solid #dc2626; background: rgba(220,38,38,0.08); color: #dc2626; font-size: 13px; display: none; }
        .gate-alert.visible { display: block; }
        .results-header { display: flex; justify-content: space-between; align-items: flex-end; flex-wrap: wrap; gap: 16px; margin-bottom: 32px; padding-bottom: 20px; border-bottom: 1px solid rgba(14,14,14,0.1); }
        .export-row { display: flex; gap: 12px; flex-wrap: wrap; }
        .email-status { margin-top: 10px; font-family: var(--font-mono); font-size: 11px; letter-spacing: 0.14em; text-transform: uppercase; color: var(--gray); min-height: 16px; }
        .email-status.pending { color: var(--gray); }
        .email-status.pending::before { content: '[...] '; color: var(--orange); }
        .email-status.sent { color: var(--black); }
        .email-status.sent::before { content: '[+] '; color: var(--orange); }
        .email-status.error { color: #c56a20; }
        .email-status.error::before { content: '[!] '; color: #c56a20; }
        .project-info { background: var(--black); color: var(--white); padding: 32px 36px; margin-bottom: 40px; position: relative; overflow: hidden; }
        .project-info::before { content: ''; position: absolute; inset: 0; background-image: linear-gradient(rgba(247,149,70,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(247,149,70,0.05) 1px, transparent 1px); background-size: 48px 48px; }
        .project-info-inner { position: relative; z-index: 1; display: grid; grid-template-columns: repeat(4, 1fr); gap: 24px; }
        .info-cell .info-label { font-family: var(--font-mono); font-size: 10px; letter-spacing: 0.22em; text-transform: uppercase; color: var(--orange); margin-bottom: 8px; }
        .info-cell .info-value { font-family: var(--font-display); font-weight: 600; font-size: 16px; color: var(--white); line-height: 1.4; }
        .info-cell .info-value.empty { font-family: var(--font-mono); font-size: 11px; color: var(--gray); font-weight: 400; letter-spacing: 0.14em; }
        .checklist-section { margin-bottom: 40px; }
        .checklist-heading { font-family: var(--font-display); font-weight: 700; font-size: 20px; text-transform: uppercase; letter-spacing: 0.02em; margin-bottom: 16px; display: flex; align-items: center; gap: 14px; }
        .checklist-heading .count { font-family: var(--font-mono); font-size: 11px; color: var(--gray); font-weight: 400; letter-spacing: 0.18em; }
        .checklist-item { background: var(--white); border: 1px solid rgba(14,14,14,0.08); border-left: 4px solid var(--gray); padding: 18px 22px; margin-bottom: 6px; display: grid; grid-template-columns: auto 1fr auto; gap: 16px; align-items: start; }
        .checklist-item.high { border-left-color: var(--orange); }
        .checklist-item.medium { border-left-color: var(--navy); }
        .checklist-item.low { border-left-color: var(--gray); }
        .checklist-item.checked .item-text { opacity: 0.4; text-decoration: line-through; }
        .item-box { width: 20px; height: 20px; border: 2px solid var(--black); cursor: pointer; flex-shrink: 0; margin-top: 2px; position: relative; }
        .item-box.checked { background: var(--orange); border-color: var(--orange); }
        .item-box.checked::after { content: ''; position: absolute; left: 4px; top: 0; width: 6px; height: 12px; border: solid var(--black); border-width: 0 2.5px 2.5px 0; transform: rotate(45deg); }
        .item-content { min-width: 0; }
        .item-text { font-size: 14px; color: var(--black); line-height: 1.55; margin-bottom: 4px; }
        .item-reason { font-family: var(--font-mono); font-size: 11px; color: var(--gray); letter-spacing: 0.06em; line-height: 1.5; margin-top: 6px; }
        .priority-tag { font-family: var(--font-mono); font-size: 9px; letter-spacing: 0.18em; text-transform: uppercase; padding: 4px 10px; border: 1px solid; flex-shrink: 0; }
        .tag-high { color: var(--orange); border-color: var(--orange); background: rgba(247,149,70,0.08); }
        .tag-medium { color: var(--navy); border-color: var(--navy); background: rgba(42,53,80,0.06); }
        .tag-low { color: var(--gray); border-color: rgba(107,107,107,0.35); }
        .empty-section { padding: 24px; background: var(--white); border: 1px dashed rgba(14,14,14,0.15); text-align: center; font-family: var(--font-mono); font-size: 12px; letter-spacing: 0.14em; color: var(--gray); text-transform: uppercase; }
        .footer { background: var(--black); padding: 36px 40px; position: relative; overflow: hidden; margin-top: 80px; }
        .footer::before { content: ''; position: absolute; inset: 0; background-image: linear-gradient(rgba(247,149,70,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(247,149,70,0.04) 1px, transparent 1px); background-size: 48px 48px; }
        .footer-inner { position: relative; z-index: 1; max-width: 1180px; margin: 0 auto; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 16px; font-family: var(--font-mono); font-size: 10px; letter-spacing: 0.18em; color: var(--gray); text-transform: uppercase; }
        .footer-inner a:hover { color: var(--orange); }
        @media (max-width: 768px) { main { padding: 32px 24px 64px; } .nav { padding: 0 20px; } .nav-context { display: none; } .upload-grid { grid-template-columns: 1fr; } .project-info-inner { grid-template-columns: 1fr 1fr; } .results-header { flex-direction: column; align-items: flex-start; } }
        button:focus-visible, a:focus-visible, input:focus-visible, textarea:focus-visible { outline: 2px solid var(--orange); outline-offset: 2px; }
        @media print { .nav, .footer, .controls, .export-row, .item-box { display: none !important; } body { background: white; } .project-info { background: white; color: black; border: 1px solid #ccc; } .project-info .info-label { color: black; } .project-info .info-value { color: black; } .checklist-item { break-inside: avoid; } }
      `}</style>

      <link
        href="https://fonts.googleapis.com/css2?family=Rajdhani:wght@500;600;700&family=DM+Sans:wght@300;400;500;600&family=DM+Mono:wght@300;400;500&display=swap"
        rel="stylesheet"
      />

      <nav className="nav">
        <div className="nav-left">
          <a href="https://aeclogix.com">
            <span className="wordmark" style={{ fontSize: 22 }}>
              <span className="aec">AEC</span>
              <span className="logix-white">LOGIX</span>
            </span>
          </a>
          <span className="nav-context">/ RFP RADAR</span>
        </div>
        <div className="nav-right">
          <span className="nav-email" id="navEmail"></span>
        </div>
      </nav>

      <main>
        {/* UPLOAD VIEW */}
        <section className="view active" id="view-upload">
          <div className="page-label">Step 01 / Upload or Paste</div>
          <h1 className="page-title">Extract Your RFP Checklist</h1>
          <p className="page-sub">
            Upload a PDF or Word doc, or paste the text. Your RFP is sent to Claude for extraction
            and not stored.
          </p>
          <div className="upload-grid">
            <div className="upload-card">
              <div className="upload-label">Option A / Upload File</div>
              <h2 className="upload-title">PDF or Word</h2>
              <div
                className="dropzone"
                id="dropzone"
                tabIndex={0}
                role="button"
                aria-label="Upload RFP file"
              >
                <strong>Drop file here or click to browse</strong>
                <div className="dropzone-hint">PDF / DOCX / TXT / Max 50MB</div>
                <input
                  type="file"
                  id="fileInput"
                  accept=".pdf,.doc,.docx,.txt"
                  style={{ display: "none" }}
                />
              </div>
              <div className="file-selected" id="fileSelected">
                <span id="fileName"></span>
                <span className="file-remove" id="fileRemove">Remove</span>
              </div>
            </div>
            <div className="upload-card">
              <div className="upload-label">Option B / Paste Text</div>
              <h2 className="upload-title">Paste RFP Text</h2>
              <textarea
                id="rfpTextArea"
                placeholder="Paste the full RFP text here. Minimum 500 characters for a useful extraction."
              ></textarea>
              <div className="char-count" id="charCount" style={{ marginTop: 8 }}>
                0 chars
              </div>
            </div>
          </div>
          <div className="controls">
            <button className="btn-primary" id="extractBtn" disabled>
              Extract Checklist
            </button>
            <button className="btn-outline" id="clearBtn">
              Clear
            </button>
          </div>
          <div className="alert" id="uploadAlert" role="alert"></div>
        </section>

        {/* PROCESSING VIEW */}
        <section className="view" id="view-processing">
          <div className="processing-card">
            <div className="processing-inner">
              <div className="processing-label">Step 02 / Processing</div>
              <h2 className="processing-title">Reading your RFP</h2>
              <div className="progress-bar" aria-hidden="true"></div>
              <div className="status-line" id="status-parse">
                <span className="check">[+]</span> File parsed
              </div>
              <div className="status-line active" id="status-extract">
                <span className="dot">[*]</span> Claude extracting requirements
              </div>
              <div className="status-line" id="status-structure" style={{ color: "#555" }}>
                <span>[ ]</span> Structuring checklist
              </div>
              <div className="status-line" id="status-done" style={{ color: "#555" }}>
                <span>[ ]</span> Ready for review
              </div>
            </div>
          </div>
        </section>

        {/* EMAIL GATE VIEW */}
        <section className="view" id="view-gate">
          <div className="gate-card">
            <div className="gate-label">Step 03 / Unlock Your Checklist</div>
            <h2 className="gate-title">Your Checklist Is Ready.</h2>
            <p className="gate-sub">
              Enter your email to unlock the full checklist. We will also email you a copy.
            </p>
            <div className="gate-preview" id="gatePreview">
              <div className="gate-preview-row">
                <span className="gate-preview-label">PROJECT:</span>
                <span id="gateProjectName">Loading...</span>
              </div>
              <div className="gate-preview-row">
                <span className="gate-preview-label">ITEMS FOUND:</span>
                <span id="gateItemCount">...</span>
              </div>
            </div>
            <div className="gate-field">
              <label htmlFor="gateName">Your Name</label>
              <input id="gateName" type="text" placeholder="Jane" autoComplete="given-name" />
            </div>
            <div className="gate-field">
              <label htmlFor="gateEmail">Email</label>
              <input id="gateEmail" type="email" placeholder="you@firm.com" autoComplete="email" />
            </div>
            <div className="gate-field">
              <label htmlFor="gateCompany">Firm (optional)</label>
              <input id="gateCompany" type="text" placeholder="Firm LLC" autoComplete="organization" />
            </div>
            <button className="gate-submit" id="gateSubmit">
              Unlock Full Checklist
            </button>
            <div className="gate-alert" id="gateAlert" role="alert"></div>
          </div>
        </section>

        {/* RESULTS VIEW */}
        <section className="view" id="view-results">
          <div className="results-header">
            <div>
              <div className="page-label">Step 04 / Results</div>
              <h1 className="page-title">Your RFP Checklist</h1>
              <div id="emailStatus" className="email-status" role="status" aria-live="polite"></div>
            </div>
            <div className="export-row">
              <button className="btn-outline" id="exportMd">
                Export Markdown
              </button>
              <button className="btn-outline" id="exportPdf">
                Export PDF
              </button>
              <button className="btn-outline" id="exportDocx">
                Export DOCX
              </button>
              <button className="btn-dark" id="extractAnother">
                New RFP
              </button>
            </div>
          </div>

          <div className="project-info" id="projectInfo">
            <div className="project-info-inner">
              <div className="info-cell">
                <div className="info-label">Project</div>
                <div className="info-value" id="info-name">
                  -
                </div>
              </div>
              <div className="info-cell">
                <div className="info-label">Location</div>
                <div className="info-value" id="info-location">
                  -
                </div>
              </div>
              <div className="info-cell">
                <div className="info-label">Budget</div>
                <div className="info-value" id="info-budget">
                  -
                </div>
              </div>
              <div className="info-cell">
                <div className="info-label">Deadline</div>
                <div className="info-value" id="info-deadline">
                  -
                </div>
              </div>
            </div>
          </div>

          <div className="checklist-section">
            <h2 className="checklist-heading">
              Submission Requirements{" "}
              <span className="count" id="count-submission">
                0 items
              </span>
            </h2>
            <div id="list-submission"></div>
          </div>

          <div className="checklist-section">
            <h2 className="checklist-heading">
              Scope Requirements{" "}
              <span className="count" id="count-scope">
                0 items
              </span>
            </h2>
            <div id="list-scope"></div>
          </div>

          <div className="checklist-section">
            <h2 className="checklist-heading">
              Hidden Requirements{" "}
              <span className="count" id="count-hidden">
                0 items
              </span>
            </h2>
            <div id="list-hidden"></div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="footer-inner">
          <div>AECLOGIX / RFP RADAR / &copy; 2026</div>
          <div>
            <a href="https://aeclogix.com">AECLOGIX.COM</a>
            {" / "}
            <a href="https://aeclogix.com/privacy">Privacy</a>
            {" / "}
            <a href="https://aeclogix.com/contact">Contact</a>
          </div>
        </div>
      </footer>

      {/* pdf.js and mammoth for client-side parsing */}
      <Script
        src="https://cdnjs.cloudflare.com/ajax/libs/pdf.js/4.2.67/pdf.min.mjs"
        type="module"
        strategy="beforeInteractive"
      />
      <Script
        src="https://cdnjs.cloudflare.com/ajax/libs/mammoth/1.8.0/mammoth.browser.min.js"
        strategy="beforeInteractive"
      />

      <Script id="rfp-tool-init" type="module" strategy="afterInteractive">{`
        import * as pdfjsLib from 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/4.2.67/pdf.min.mjs';
        pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/4.2.67/pdf.worker.min.mjs';
        window.__pdfjsLib = pdfjsLib;
      `}</Script>

      <Script id="rfp-tool-main" strategy="afterInteractive">{`
(function() {
  // Email gate: ?email=... from landing or sessionStorage
  var urlParams = new URLSearchParams(window.location.search);
  var emailFromUrl = urlParams.get('email');
  var emailFromStorage = null;
  try { emailFromStorage = sessionStorage.getItem('rfp_radar_email'); } catch (e) {}
  if (!emailFromUrl && !emailFromStorage) {
    window.location.replace('/rfp-radar');
    return;
  }
  var storedEmail = emailFromUrl || emailFromStorage;
  if (emailFromUrl) {
    try { sessionStorage.setItem('rfp_radar_email', emailFromUrl); } catch (e) {}
  }
  var navEmail = document.getElementById('navEmail');
  if (navEmail && storedEmail) navEmail.textContent = storedEmail;

  function showView(name) {
    document.querySelectorAll('.view').forEach(function(v){ v.classList.remove('active'); });
    var el = document.getElementById('view-' + name);
    if (el) el.classList.add('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  var rfpText = '';
  var sessionToken = null;
  var previewData = null;
  var extractedChecklist = null;

  var dropzone = document.getElementById('dropzone');
  var fileInput = document.getElementById('fileInput');
  var fileSelected = document.getElementById('fileSelected');
  var fileName = document.getElementById('fileName');
  var fileRemove = document.getElementById('fileRemove');
  var rfpTextArea = document.getElementById('rfpTextArea');
  var charCount = document.getElementById('charCount');
  var extractBtn = document.getElementById('extractBtn');
  var clearBtn = document.getElementById('clearBtn');
  var uploadAlert = document.getElementById('uploadAlert');

  function showAlert(el, msg, isError) {
    el.textContent = msg;
    el.classList.add('visible');
    if (isError) el.classList.add('error');
    else el.classList.remove('error');
  }
  function clearAlert(el) {
    el.classList.remove('visible', 'error');
    el.textContent = '';
  }

  function updateExtractButton() {
    extractBtn.disabled = rfpText.length < 100 && rfpTextArea.value.trim().length < 100;
  }

  rfpTextArea.addEventListener('input', function() {
    var len = rfpTextArea.value.length;
    charCount.textContent = len.toLocaleString() + ' chars';
    if (len > 0) {
      rfpText = rfpTextArea.value;
      fileSelected.classList.remove('visible');
      fileInput.value = '';
    }
    updateExtractButton();
  });

  ['dragenter','dragover'].forEach(function(ev) {
    dropzone.addEventListener(ev, function(e) { e.preventDefault(); dropzone.classList.add('drag-over'); });
  });
  ['dragleave','drop'].forEach(function(ev) {
    dropzone.addEventListener(ev, function(e) { e.preventDefault(); dropzone.classList.remove('drag-over'); });
  });
  dropzone.addEventListener('drop', function(e) {
    var files = e.dataTransfer.files;
    if (files && files[0]) handleFile(files[0]);
  });
  dropzone.addEventListener('click', function() { fileInput.click(); });
  dropzone.addEventListener('keydown', function(e) {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); fileInput.click(); }
  });
  fileInput.addEventListener('change', function(e) {
    if (e.target.files && e.target.files[0]) handleFile(e.target.files[0]);
  });
  fileRemove.addEventListener('click', function() {
    fileSelected.classList.remove('visible');
    fileInput.value = '';
    rfpText = '';
    updateExtractButton();
  });

  async function handleFile(file) {
    clearAlert(uploadAlert);
    if (file.size > 50 * 1024 * 1024) {
      showAlert(uploadAlert, 'File is over 50MB. Please split or paste the text directly.', true);
      return;
    }
    fileName.textContent = file.name + ' / ' + Math.round(file.size / 1024) + 'KB / parsing...';
    fileSelected.classList.add('visible');
    try {
      var text = '';
      var ext = file.name.toLowerCase().split('.').pop();
      if (ext === 'pdf') {
        text = await parsePdf(file);
      } else if (ext === 'docx' || ext === 'doc') {
        text = await parseDocx(file);
      } else if (ext === 'txt') {
        text = await file.text();
      } else {
        showAlert(uploadAlert, 'File type not supported. Use PDF, DOCX, or TXT.', true);
        fileSelected.classList.remove('visible');
        return;
      }
      if (!text || text.trim().length < 100) {
        showAlert(uploadAlert, 'Could not extract useful text. The file may be image-based. Try OCR or paste the text.', true);
        fileSelected.classList.remove('visible');
        return;
      }
      rfpText = text;
      rfpTextArea.value = '';
      charCount.textContent = '0 chars';
      fileName.textContent = file.name + ' / ' + text.length.toLocaleString() + ' chars extracted';
      updateExtractButton();
    } catch (err) {
      showAlert(uploadAlert, 'File parsing failed: ' + (err.message || 'unknown') + '. Try pasting the text.', true);
      fileSelected.classList.remove('visible');
    }
  }

  async function parsePdf(file) {
    var pdfjsLib = window.__pdfjsLib;
    if (!pdfjsLib) throw new Error('PDF parser not loaded. Reload the page.');
    var buffer = await file.arrayBuffer();
    var pdf = await pdfjsLib.getDocument({ data: buffer }).promise;
    var pageTexts = [];
    for (var i = 1; i <= pdf.numPages; i++) {
      var page = await pdf.getPage(i);
      var content = await page.getTextContent();
      pageTexts.push(content.items.map(function(it){ return it.str; }).join(' '));
    }
    return pageTexts.join('\\n\\n');
  }

  async function parseDocx(file) {
    if (!window.mammoth) throw new Error('Word parser not loaded. Reload the page.');
    var buffer = await file.arrayBuffer();
    var result = await window.mammoth.extractRawText({ arrayBuffer: buffer });
    return result.value;
  }

  clearBtn.addEventListener('click', function() {
    rfpText = '';
    rfpTextArea.value = '';
    charCount.textContent = '0 chars';
    fileInput.value = '';
    fileSelected.classList.remove('visible');
    clearAlert(uploadAlert);
    updateExtractButton();
  });

  extractBtn.addEventListener('click', async function() {
    var textToSend = rfpText || rfpTextArea.value.trim();
    if (textToSend.length < 100) {
      showAlert(uploadAlert, 'Need more text for a useful extraction.', true);
      return;
    }
    clearAlert(uploadAlert);
    showView('processing');
    try {
      var result = await callExtract(textToSend);
      sessionToken = result.token;
      previewData = result.preview;
      // Show gate with preview
      var pi = result.projectInfo || {};
      var gateProjectName = document.getElementById('gateProjectName');
      var gateItemCount = document.getElementById('gateItemCount');
      if (gateProjectName) gateProjectName.textContent = pi.name || 'Not specified';
      if (gateItemCount && result.preview) {
        var total = (result.preview.submissionCount || 0) + (result.preview.scopeCount || 0) + (result.preview.hiddenCount || 0);
        gateItemCount.textContent = total + ' requirements across 3 categories';
      }
      // Pre-fill email gate if we have email
      var gateEmail = document.getElementById('gateEmail');
      if (gateEmail && storedEmail) gateEmail.value = storedEmail;
      showView('gate');
    } catch (err) {
      showView('upload');
      showAlert(uploadAlert, 'Extraction failed: ' + (err.message || 'unknown') + '. Please try again.', true);
    }
  });

  async function callExtract(text) {
    document.getElementById('status-parse').classList.add('active');
    document.getElementById('status-extract').classList.add('active');

    var formData = new FormData();
    formData.append('text', text);

    var response = await fetch('/api/rfp/extract', {
      method: 'POST',
      body: formData
    });

    var json = null;
    try { json = await response.json(); } catch (e) {}

    if (!response.ok || !json) {
      throw new Error((json && json.error) || ('Server returned ' + response.status));
    }

    document.getElementById('status-structure').style.color = 'var(--white)';
    document.getElementById('status-structure').innerHTML = '<span class="check">[+]</span> Structuring checklist';
    document.getElementById('status-done').style.color = 'var(--white)';
    document.getElementById('status-done').innerHTML = '<span class="check">[+]</span> Ready for review';

    return json; // { token, projectInfo, preview }
  }

  // Email gate submission
  var gateSubmit = document.getElementById('gateSubmit');
  var gateAlert = document.getElementById('gateAlert');

  gateSubmit.addEventListener('click', async function() {
    var name = document.getElementById('gateName').value.trim();
    var email = document.getElementById('gateEmail').value.trim();
    var company = document.getElementById('gateCompany').value.trim();

    clearAlert(gateAlert);
    if (!name) { showAlert(gateAlert, 'Name is required.', true); return; }
    if (!email || !/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email)) {
      showAlert(gateAlert, 'A valid email is required.', true);
      return;
    }
    if (!sessionToken) { showAlert(gateAlert, 'Session expired. Please extract again.', true); return; }

    gateSubmit.disabled = true;
    gateSubmit.textContent = 'Unlocking...';

    try {
      var leadsRes = await fetch('/api/rfp/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email, name: name, company: company || undefined, token: sessionToken })
      });
      var leadsJson = await leadsRes.json().catch(function(){ return {}; });
      if (!leadsRes.ok) {
        showAlert(gateAlert, (leadsJson && leadsJson.error) || 'Could not unlock checklist. Please try again.', true);
        gateSubmit.disabled = false;
        gateSubmit.textContent = 'Unlock Full Checklist';
        return;
      }

      // Fetch full checklist
      var checklistRes = await fetch('/api/rfp/checklist?token=' + encodeURIComponent(sessionToken));
      var checklistJson = await checklistRes.json().catch(function(){ return {}; });
      if (!checklistRes.ok || !checklistJson.checklist) {
        showAlert(gateAlert, 'Could not load checklist. Please try again.', true);
        gateSubmit.disabled = false;
        gateSubmit.textContent = 'Unlock Full Checklist';
        return;
      }

      extractedChecklist = checklistJson.checklist;
      storedEmail = email;
      try { sessionStorage.setItem('rfp_radar_email', email); } catch (e) {}
      if (navEmail) navEmail.textContent = email;

      renderResults(extractedChecklist);
      showView('results');
      emailChecklistToSubscriber(extractedChecklist, email);
    } catch (err) {
      showAlert(gateAlert, 'Network error. Please try again.', true);
      gateSubmit.disabled = false;
      gateSubmit.textContent = 'Unlock Full Checklist';
    }
  });

  function emailChecklistToSubscriber(checklist, email) {
    var statusEl = document.getElementById('emailStatus');
    if (statusEl) {
      statusEl.textContent = 'Sending copy to ' + email + '...';
      statusEl.className = 'email-status pending';
    }
    fetch('/api/email-checklist', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: email,
        checklistData: {
          projectInfo: checklist.projectInfo,
          submissionRequirements: checklist.submissionRequirements.map(function(r){ return { text: r.item, priority: r.priority }; }),
          scopeRequirements: checklist.scopeRequirements.map(function(r){ return { text: r.item, priority: r.priority }; }),
          hiddenRequirements: checklist.hiddenRequirements.map(function(r){ return { text: r.item, priority: r.priority, reason: r.why }; })
        }
      })
    })
    .then(function(res){ return res.json().then(function(json){ return { ok: res.ok, json: json }; }); })
    .then(function(result){
      if (!statusEl) return;
      if (result.ok && result.json && result.json.success) {
        statusEl.textContent = 'Copy emailed to ' + email;
        statusEl.className = 'email-status sent';
      } else {
        statusEl.textContent = 'Email delivery failed. Your checklist is above.';
        statusEl.className = 'email-status error';
      }
    })
    .catch(function() {
      if (statusEl) {
        statusEl.textContent = 'Email delivery failed. Your checklist is above.';
        statusEl.className = 'email-status error';
      }
    });
  }

  function renderResults(checklist) {
    var pi = checklist.projectInfo || {};
    function setInfo(id, val) {
      var el = document.getElementById(id);
      if (!el) return;
      if (val && val !== 'null') { el.textContent = val; el.classList.remove('empty'); }
      else { el.textContent = 'Not specified'; el.classList.add('empty'); }
    }
    setInfo('info-name', pi.name);
    setInfo('info-location', pi.location);
    setInfo('info-budget', pi.budget);
    setInfo('info-deadline', pi.deadline);
    renderList('list-submission', 'count-submission', checklist.submissionRequirements || [], false);
    renderList('list-scope', 'count-scope', checklist.scopeRequirements || [], false);
    renderList('list-hidden', 'count-hidden', checklist.hiddenRequirements || [], true);
  }

  function renderList(containerId, countId, items, showReason) {
    var container = document.getElementById(containerId);
    var counter = document.getElementById(countId);
    counter.textContent = items.length + ' items';
    container.innerHTML = '';
    if (items.length === 0) {
      container.innerHTML = '<div class="empty-section">No requirements detected in this category.</div>';
      return;
    }
    items.forEach(function(item) {
      var priority = (item.priority || 'medium').toLowerCase();
      var div = document.createElement('div');
      div.className = 'checklist-item ' + priority;
      var text = item.item || '';
      var reason = item.why || '';
      div.innerHTML =
        '<div class="item-box" role="checkbox" aria-checked="false" tabindex="0"></div>' +
        '<div class="item-content">' +
          '<div class="item-text">' + escapeHtml(text) + '</div>' +
          (showReason && reason ? '<div class="item-reason">// ' + escapeHtml(reason) + '</div>' : '') +
        '</div>' +
        '<span class="priority-tag tag-' + priority + '">' + priority + '</span>';
      div.querySelector('.item-box').addEventListener('click', function(){ toggleCheck(div); });
      div.querySelector('.item-box').addEventListener('keydown', function(e){
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggleCheck(div); }
      });
      container.appendChild(div);
    });
  }

  function toggleCheck(itemEl) {
    var box = itemEl.querySelector('.item-box');
    var isChecked = box.classList.toggle('checked');
    itemEl.classList.toggle('checked', isChecked);
    box.setAttribute('aria-checked', isChecked ? 'true' : 'false');
  }

  function escapeHtml(s) {
    return String(s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  document.getElementById('extractAnother').addEventListener('click', function() {
    extractedChecklist = null;
    sessionToken = null;
    previewData = null;
    showView('upload');
  });

  document.getElementById('exportMd').addEventListener('click', function() {
    if (!extractedChecklist) return;
    fetch('/api/rfp/export', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ checklist: extractedChecklist, format: 'markdown' })
    })
    .then(function(res){ return res.blob(); })
    .then(function(blob){ downloadBlob(blob, 'rfp-checklist.md'); })
    .catch(function(){ window.print(); });
  });

  document.getElementById('exportPdf').addEventListener('click', function() {
    if (!extractedChecklist) return;
    fetch('/api/rfp/export', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ checklist: extractedChecklist, format: 'pdf' })
    })
    .then(function(res){ return res.blob(); })
    .then(function(blob){ downloadBlob(blob, 'rfp-checklist.pdf'); })
    .catch(function(){ window.print(); });
  });

  document.getElementById('exportDocx').addEventListener('click', function() {
    if (!extractedChecklist) return;
    fetch('/api/rfp/export', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ checklist: extractedChecklist, format: 'docx' })
    })
    .then(function(res){ return res.blob(); })
    .then(function(blob){ downloadBlob(blob, 'rfp-checklist.docx'); })
    .catch(function(err){ alert('Export failed: ' + err.message); });
  });

  function downloadBlob(blob, filename) {
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }
})();
      `}</Script>
    </>
  );
}
