const fs = require('fs');
const path = require('path');
const { spawnSync } = require('child_process');

const htmlContent = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Quantum Pay & Fraud Shield</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      width: 1600px;
      height: 1200px;
      background: radial-gradient(circle at 50% 20%, #0d1527 0%, #060913 70%, #020408 100%);
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
      color: #f8fafc;
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      overflow: hidden;
      position: relative;
    }

    /* Ambient background glows */
    .glow-cyan {
      position: absolute;
      top: 15%;
      left: 10%;
      width: 600px;
      height: 600px;
      background: radial-gradient(circle, rgba(6, 182, 212, 0.12) 0%, rgba(6, 182, 212, 0) 70%);
      filter: blur(80px);
      pointer-events: none;
    }
    .glow-indigo {
      position: absolute;
      bottom: 10%;
      right: 10%;
      width: 650px;
      height: 650px;
      background: radial-gradient(circle, rgba(99, 102, 241, 0.14) 0%, rgba(99, 102, 241, 0) 70%);
      filter: blur(90px);
      pointer-events: none;
    }

    /* Grid overlay */
    .grid-bg {
      position: absolute;
      inset: 0;
      background-size: 40px 40px;
      background-image: 
        linear-gradient(to right, rgba(255, 255, 255, 0.02) 1px, transparent 1px),
        linear-gradient(to bottom, rgba(255, 255, 255, 0.02) 1px, transparent 1px);
      pointer-events: none;
    }

    /* Outer Presentation Container */
    .showcase-wrapper {
      position: relative;
      z-index: 10;
      width: 1440px;
      display: flex;
      flex-direction: column;
      gap: 28px;
    }

    /* Header Bar */
    .showcase-header {
      display: flex;
      justify-content: space-between;
      align-items: flex-end;
      padding: 0 8px;
    }
    .badge-wrap {
      display: flex;
      align-items: center;
      gap: 12px;
      margin-bottom: 8px;
    }
    .badge {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 6px 14px;
      border-radius: 9999px;
      font-size: 13px;
      font-weight: 700;
      letter-spacing: 0.05em;
      text-transform: uppercase;
      font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
    }
    .badge-cyan {
      background: rgba(8, 145, 178, 0.2);
      border: 1px solid rgba(6, 182, 212, 0.4);
      color: #38bdf8;
    }
    .badge-edge {
      background: rgba(30, 41, 59, 0.8);
      border: 1px solid rgba(71, 85, 105, 0.4);
      color: #94a3b8;
    }
    .title {
      font-size: 44px;
      font-weight: 800;
      letter-spacing: -0.03em;
      background: linear-gradient(135deg, #ffffff 30%, #94a3b8 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      line-height: 1.1;
    }
    .subtitle {
      font-size: 18px;
      color: #94a3b8;
      margin-top: 6px;
      font-weight: 400;
    }

    /* Top telemetry cards */
    .kpi-row {
      display: flex;
      gap: 16px;
    }
    .kpi-pill {
      background: rgba(15, 23, 42, 0.7);
      backdrop-filter: blur(12px);
      border: 1px solid rgba(51, 65, 85, 0.6);
      border-radius: 16px;
      padding: 12px 22px;
      display: flex;
      flex-direction: column;
      align-items: flex-start;
    }
    .kpi-num {
      font-size: 26px;
      font-weight: 800;
      font-family: ui-monospace, SFMono-Regular, monospace;
      color: #34d399;
      line-height: 1;
    }
    .kpi-lbl {
      font-size: 12px;
      color: #64748b;
      margin-top: 4px;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.04em;
    }

    /* Main App Interface Mockup */
    .app-frame {
      background: rgba(11, 17, 32, 0.85);
      backdrop-filter: blur(20px);
      border: 1px solid rgba(56, 189, 248, 0.25);
      border-radius: 24px;
      box-shadow: 
        0 25px 60px -15px rgba(0, 0, 0, 0.7),
        0 0 40px 0 rgba(6, 182, 212, 0.15),
        inset 0 1px 1px 0 rgba(255, 255, 255, 0.1);
      overflow: hidden;
      display: flex;
      flex-direction: column;
    }

    /* Frame Window Titlebar */
    .frame-bar {
      background: #090e1a;
      padding: 16px 24px;
      border-bottom: 1px solid rgba(51, 65, 85, 0.6);
      display: flex;
      align-items: center;
      justify-content: space-between;
    }
    .dots {
      display: flex;
      gap: 8px;
    }
    .dot {
      width: 12px;
      height: 12px;
      border-radius: 50%;
    }
    .dot-red { background: #ef4444; }
    .dot-yellow { background: #f59e0b; }
    .dot-green { background: #10b981; }

    .url-pill {
      background: rgba(15, 23, 42, 0.9);
      border: 1px solid rgba(51, 65, 85, 0.8);
      border-radius: 9999px;
      padding: 6px 28px;
      font-size: 13px;
      color: #38bdf8;
      font-family: ui-monospace, SFMono-Regular, monospace;
      display: flex;
      align-items: center;
      gap: 8px;
    }
    .currency-capsules {
      display: flex;
      gap: 6px;
      background: rgba(15, 23, 42, 0.8);
      padding: 4px;
      border-radius: 10px;
      border: 1px solid rgba(51, 65, 85, 0.6);
    }
    .cur-btn {
      padding: 5px 14px;
      border-radius: 7px;
      font-size: 12px;
      font-weight: 700;
      font-family: ui-monospace, monospace;
      color: #94a3b8;
    }
    .cur-btn.active {
      background: rgba(6, 182, 212, 0.2);
      color: #38bdf8;
      border: 1px solid rgba(6, 182, 212, 0.4);
    }

    /* Inside Dashboard Layout */
    .dashboard-body {
      padding: 32px;
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 32px;
    }

    /* Checkout Card (Left) */
    .card-panel {
      background: #080d19;
      border: 1px solid rgba(51, 65, 85, 0.7);
      border-radius: 18px;
      padding: 28px;
      display: flex;
      flex-direction: column;
      gap: 20px;
    }
    .card-head {
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    .card-title {
      font-size: 16px;
      font-weight: 700;
      color: #f1f5f9;
      display: flex;
      align-items: center;
      gap: 10px;
    }
    .shield-icon {
      color: #38bdf8;
      width: 20px;
      height: 20px;
    }
    .pci-tag {
      font-size: 11px;
      background: rgba(16, 185, 129, 0.15);
      border: 1px solid rgba(16, 185, 129, 0.3);
      color: #34d399;
      padding: 3px 10px;
      border-radius: 6px;
      font-family: ui-monospace, monospace;
      font-weight: 700;
    }

    .input-box {
      background: #050811;
      border: 1px solid rgba(71, 85, 105, 0.7);
      border-radius: 12px;
      padding: 16px 20px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-family: ui-monospace, monospace;
      font-size: 15px;
      color: #cbd5e1;
    }
    .input-row {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 16px;
    }

    .total-box {
      margin-top: 8px;
      padding-top: 18px;
      border-top: 1px solid rgba(51, 65, 85, 0.6);
      display: flex;
      justify-content: space-between;
      align-items: flex-end;
    }
    .total-amount {
      font-size: 34px;
      font-weight: 800;
      font-family: ui-monospace, monospace;
      color: #ffffff;
      line-height: 1;
    }
    .fx-info {
      font-size: 12px;
      color: #64748b;
      margin-top: 4px;
      font-family: ui-monospace, monospace;
    }

    .pay-btn {
      background: linear-gradient(135deg, #06b6d4 0%, #0284c7 100%);
      color: #020617;
      font-size: 16px;
      font-weight: 800;
      padding: 18px;
      border-radius: 12px;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 10px;
      box-shadow: 0 10px 25px -5px rgba(6, 182, 212, 0.4);
    }

    /* Telemetry & Radar (Right) */
    .radar-panel {
      display: flex;
      flex-direction: column;
      gap: 20px;
    }
    .radar-box {
      background: #080d19;
      border: 1px solid rgba(51, 65, 85, 0.7);
      border-radius: 18px;
      padding: 24px;
      display: flex;
      flex-direction: column;
      gap: 16px;
    }

    .radar-head {
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    .radar-title {
      font-size: 15px;
      font-weight: 700;
      color: #e2e8f0;
      display: flex;
      align-items: center;
      gap: 8px;
    }
    .status-clean {
      font-size: 12px;
      color: #34d399;
      font-family: ui-monospace, monospace;
      font-weight: 700;
      background: rgba(16, 185, 129, 0.15);
      border: 1px solid rgba(16, 185, 129, 0.3);
      padding: 3px 10px;
      border-radius: 6px;
    }

    /* Risk Score Visual Bar */
    .score-container {
      display: flex;
      align-items: center;
      gap: 18px;
      background: rgba(15, 23, 42, 0.6);
      border-radius: 12px;
      padding: 16px;
      border: 1px solid rgba(51, 65, 85, 0.5);
    }
    .score-circle {
      width: 64px;
      height: 64px;
      border-radius: 50%;
      border: 4px solid #10b981;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      background: rgba(16, 185, 129, 0.08);
    }
    .score-circle .num {
      font-size: 20px;
      font-weight: 800;
      font-family: ui-monospace, monospace;
      color: #34d399;
      line-height: 1;
    }
    .score-circle .sub {
      font-size: 9px;
      color: #64748b;
      font-weight: 700;
    }

    .signal-list {
      display: flex;
      flex-direction: column;
      gap: 8px;
      flex: 1;
    }
    .signal-item {
      display: flex;
      justify-content: space-between;
      font-size: 13px;
    }
    .signal-label { color: #94a3b8; }
    .signal-val { color: #34d399; font-weight: 700; font-family: ui-monospace, monospace; }

    /* Edge Telemetry Logs */
    .telemetry-log {
      background: #050811;
      border: 1px solid rgba(51, 65, 85, 0.6);
      border-radius: 14px;
      padding: 18px;
      font-family: ui-monospace, SFMono-Regular, monospace;
      font-size: 12px;
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    .log-line {
      display: flex;
      align-items: center;
      gap: 10px;
      color: #94a3b8;
    }
    .log-time { color: #475569; }
    .log-tag {
      padding: 2px 8px;
      border-radius: 4px;
      font-size: 10px;
      font-weight: 700;
    }
    .tag-edge { background: #1e293b; color: #38bdf8; }
    .tag-radar { background: #064e3b; color: #34d399; }
    .tag-3ds { background: #312e81; color: #a5b4fc; }

    /* Bottom Architecture Pills */
    .bottom-tags {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 0 10px;
    }
    .tech-stack-row {
      display: flex;
      gap: 10px;
    }
    .tech-item {
      font-size: 13px;
      font-family: ui-monospace, monospace;
      color: #64748b;
      background: rgba(15, 23, 42, 0.6);
      border: 1px solid rgba(51, 65, 85, 0.5);
      padding: 6px 14px;
      border-radius: 8px;
    }
    .author-sign {
      font-size: 13px;
      font-family: ui-monospace, monospace;
      color: #06b6d4;
      font-weight: 700;
    }
  </style>
</head>
<body>
  <div class="glow-cyan"></div>
  <div class="glow-indigo"></div>
  <div class="grid-bg"></div>

  <div class="showcase-wrapper">
    <!-- Showcase Header -->
    <div class="showcase-header">
      <div>
        <div class="badge-wrap">
          <span class="badge badge-cyan">Custom Global Checkout</span>
          <span class="badge badge-edge">Cloudflare Workers Edge KV</span>
        </div>
        <h1 class="title">Quantum Pay &amp; Fraud Shield</h1>
        <p class="subtitle">Real-time edge checkout routing engine with custom Stripe Radar defense &amp; dynamic 3DS 2.0</p>
      </div>

      <div class="kpi-row">
        <div class="kpi-pill">
          <span class="kpi-num">99.98%</span>
          <span class="kpi-lbl">Clean Transactions</span>
        </div>
        <div class="kpi-pill">
          <span class="kpi-num">-65%</span>
          <span class="kpi-lbl">False Declines</span>
        </div>
        <div class="kpi-pill">
          <span class="kpi-num">&lt; 95ms</span>
          <span class="kpi-lbl">Edge Latency</span>
        </div>
      </div>
    </div>

    <!-- Main UI Frame -->
    <div class="app-frame">
      <!-- Title Bar -->
      <div class="frame-bar">
        <div class="dots">
          <div class="dot dot-red"></div>
          <div class="dot dot-yellow"></div>
          <div class="dot dot-green"></div>
        </div>

        <div class="url-pill">
          🔒 https://checkout.quantumpay.io/v2/secure-session?token=tk_edge_98a7c
        </div>

        <div class="currency-capsules">
          <div class="cur-btn active">USD $</div>
          <div class="cur-btn">EUR €</div>
          <div class="cur-btn">GBP £</div>
          <div class="cur-btn">JPY ¥</div>
          <div class="cur-btn">CAD $</div>
        </div>
      </div>

      <!-- Dashboard Body -->
      <div class="dashboard-body">
        <!-- Left Column: Checkout Vault -->
        <div class="card-panel">
          <div class="card-head">
            <div class="card-title">
              <svg class="shield-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/></svg>
              Encrypted Checkout Vault
            </div>
            <span class="pci-tag">PCI DSS Level 1</span>
          </div>

          <div class="input-box">
            <div style="display:flex;align-items:center;gap:12px;">
              <span style="background:#2563eb;color:white;font-weight:bold;font-size:11px;padding:3px 7px;border-radius:4px;">VISA</span>
              <span>•••• •••• •••• 4242</span>
            </div>
            <span style="color:#64748b;">12 / 28</span>
          </div>

          <div class="input-row">
            <div class="input-box">
              <span style="color:#64748b;">CVC</span>
              <span>•••</span>
            </div>
            <div class="input-box">
              <span style="color:#64748b;">POSTAL</span>
              <span>EC1A 1BB</span>
            </div>
          </div>

          <div class="total-box">
            <div>
              <div style="font-size:13px;color:#94a3b8;font-weight:600;">Authorized Settlement</div>
              <div class="fx-info">FX Guaranteed Margin • Rate 1.000</div>
            </div>
            <div style="text-align:right;">
              <div class="total-amount">$1,240.00</div>
              <div style="font-size:11px;color:#34d399;margin-top:2px;">Instant Edge Settlement</div>
            </div>
          </div>

          <div class="pay-btn">
            <svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/></svg>
            Authorize &amp; Dispatch via Edge Rails
          </div>
        </div>

        <!-- Right Column: Stripe Radar & Edge Telemetry -->
        <div class="radar-panel">
          <div class="radar-box">
            <div class="radar-head">
              <div class="radar-title">
                <svg width="18" height="18" fill="none" stroke="#10b981" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
                Edge Radar Pre-Scoring
              </div>
              <span class="status-clean">0.02% Chargeback Threshold</span>
            </div>

            <div class="score-container">
              <div class="score-circle">
                <span class="num">12</span>
                <span class="sub">/ 100</span>
              </div>
              <div class="signal-list">
                <div class="signal-item">
                  <span class="signal-label">Device Entropy &amp; Canvas Hash</span>
                  <span class="signal-val">Verified High-Trust</span>
                </div>
                <div class="signal-item">
                  <span class="signal-label">IP Geolocation &amp; ASN Velocity</span>
                  <span class="signal-val">Residential Clean (UK)</span>
                </div>
                <div class="signal-item">
                  <span class="signal-label">Dynamic 3DS 2.0 Route</span>
                  <span class="signal-val" style="color:#38bdf8;">Frictionless Bypass</span>
                </div>
              </div>
            </div>
          </div>

          <!-- Real-time Telemetry Stream -->
          <div class="telemetry-log">
            <div class="log-line">
              <span class="log-time">[02:35:10.142]</span>
              <span class="log-tag tag-edge">CF-WORKER</span>
              <span>Sub-100ms edge request routed via London LHR-1 edge pop</span>
            </div>
            <div class="log-line">
              <span class="log-time">[02:35:10.198]</span>
              <span class="log-tag tag-radar">STRIPE-RADAR</span>
              <span>Calculated risk score: 12 (Threshold &lt;65, challenge skipped)</span>
            </div>
            <div class="log-line">
              <span class="log-time">[02:35:10.231]</span>
              <span class="log-tag tag-3ds">3DS-2.0</span>
              <span>Automated frictionless flow approved with zero customer friction</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Footer Meta -->
    <div class="bottom-tags">
      <div class="tech-stack-row">
        <span class="tech-item">Next.js 14 App Router</span>
        <span class="tech-item">Stripe Radar API</span>
        <span class="tech-item">Cloudflare Edge Workers</span>
        <span class="tech-item">Redis Edge KV</span>
        <span class="tech-item">Tailwind CSS</span>
      </div>
      <span class="author-sign">Architected by Niall.M • Contra Portfolio Deliverable</span>
    </div>
  </div>
</body>
</html>
`;

const htmlPath = path.join(__dirname, '../public/contra-assets/quantum_pay_render.html');
const outPng = path.join(__dirname, '../public/contra-assets/4_quantum_pay_fraud_shield_1600x1200.png');
const outJpg = path.join(__dirname, '../public/contra-assets/4_quantum_pay_fraud_shield_1600x1200.jpg');

fs.writeFileSync(htmlPath, htmlContent, 'utf8');

const edgePath = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';

console.log('Rendering 1600x1200 PNG...');
const res = spawnSync(edgePath, [
  '--headless',
  '--disable-gpu',
  '--hide-scrollbars',
  '--window-size=1600,1200',
  `--screenshot=${outPng}`,
  `file:///${htmlPath.replace(/\\\\/g, '/')}`
]);

if (fs.existsSync(outPng)) {
  console.log('Success! Created PNG:', outPng, fs.statSync(outPng).size, 'bytes');
  
  // Convert to JPG via PowerShell
  const psScript = path.join(__dirname, 'resize-image.ps1');
  spawnSync('powershell', [
    '-ExecutionPolicy', 'Bypass',
    '-File', psScript,
    '-sourcePath', outPng,
    '-targetPath', outJpg,
    '-width', '1600',
    '-height', '1200'
  ]);
  console.log('Success! Created JPG:', outJpg);
} else {
  console.error('Failed to generate screenshot. Stderr:', res.stderr?.toString());
}
