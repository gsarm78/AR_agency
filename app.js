/* ==========================================================================
   AlphaRigel Search — High-Conversion Interactive Engine
   ========================================================================== */

(() => {
  'use strict';

  // Optional: Paste Theodora's live Cal.com or Calendly URL here to redirect directly
  const CALENDAR_URL = '';

  /* ------------------------------------------------------------------------
     1. Data: Confidential Mandates & Anonymized Top Talent (MPCs)
     ------------------------------------------------------------------------ */
  const MANDATES = [
    {
      id: 'AR-PQC-201',
      title: 'VP of Post-Quantum Cryptography & Crypto-Agility',
      domain: 'pqc',
      domainLabel: 'PQC',
      tagClass: 'tag--teal',
      location: 'Zurich / London (Hybrid)',
      comp: '€260k – €340k + Bonus',
      client: 'Tier-1 European Investment Bank',
      summary: 'Lead enterprise cryptographic inventory, NIST ML-KEM / ML-DSA migration, and HSM modernization across global payment rails.',
      highlights: [
        'Direct line to Group CISO with board-level visibility',
        'Own multi-year €18M quantum-readiness transformation budget',
        'Proven PKI / applied cryptography leadership in finance or defense'
      ]
    },
    {
      id: 'AR-QNT-104',
      title: 'Principal Quantum Error Correction (QEC) Architect',
      domain: 'quantum',
      domainLabel: 'Quantum',
      tagClass: '',
      location: 'Munich (Hybrid / Relocation)',
      comp: '€195k – €240k + Equity',
      client: 'Series C Fault-Tolerant Quantum Hardware Leader',
      summary: 'Design real-time surface-code and qLDPC decoders bridging cryogenic control electronics and logical qubit compiler layers.',
      highlights: [
        'Partner directly with experimental superconducting & control teams',
        'Meaningful Series C equity + full international relocation',
        'PhD in Physics/CS or 6+ years applied QEC architecture'
      ]
    },
    {
      id: 'AR-CYB-309',
      title: 'Chief Information Security Officer (AI-Native Platform)',
      domain: 'cyber',
      domainLabel: 'Cybersecurity',
      tagClass: 'tag--orange',
      location: 'New York / US Remote',
      comp: '$380k – $450k TC + Equity',
      client: 'High-Growth AI Infrastructure & FinTech Scale-Up',
      summary: 'Architect zero-trust cloud security, LLM adversarial defense, and SEC/SOC2 governance ahead of an anticipated 2028 IPO.',
      highlights: [
        'Scale a 25-person Product Security, Red Team & GRC organization',
        'Audit committee & Fortune 100 enterprise customer briefings',
        'Prior CISO or Deputy CISO tenure in regulated tech or finance'
      ]
    },
    {
      id: 'AR-QNT-112',
      title: 'Staff Cryogenic & RF Control Systems Engineer',
      domain: 'quantum',
      domainLabel: 'Quantum',
      tagClass: '',
      location: 'Boston, MA (On-Site Lab)',
      comp: '$210k – $265k + Equity',
      client: 'DARPA-Backed Quantum Hardware Pioneer',
      summary: 'Scale ultra-low-noise microwave control pipelines and dilution refrigerator integration for 1,000+ physical qubit processors.',
      highlights: [
        'State-of-the-art cleanroom & foundry lab in Greater Boston',
        'Patent incentives and peer-reviewed publication support',
        'FPGA control, RF/microwave design, and cryogenics track record'
      ]
    },
    {
      id: 'AR-CYB-315',
      title: 'Principal Offensive Security & AI Red Team Lead',
      domain: 'cyber',
      domainLabel: 'Cybersecurity',
      tagClass: 'tag--orange',
      location: 'London, UK (Hybrid)',
      comp: '£175k – £220k + Bonus',
      client: 'Critical Infrastructure & Sovereign Defense Firm',
      summary: 'Lead adversarial simulation, zero-day vulnerability research, and autonomous model-exploitation exercises.',
      highlights: [
        'Dedicated research budget for Black Hat / DEF CON disclosures',
        'Lead an autonomous 8-person elite offensive engineering unit',
        'Exploit development, kernel/cloud internals, or AI adversarial security'
      ]
    },
    {
      id: 'AR-PQC-208',
      title: 'Principal PQC Migration & PKI Integration Architect',
      domain: 'pqc',
      domainLabel: 'PQC',
      tagClass: 'tag--teal',
      location: 'Washington, D.C. / US Remote',
      comp: '$225k – $275k (or Interim)',
      client: 'Federal & Defense Cloud Integrator',
      summary: 'Execute NSA CNSA 2.0 hybrid classical/post-quantum TLS and certificate lifecycle migrations for mission-critical federal networks.',
      highlights: [
        'Available as permanent principal hire or 12-month senior contract',
        'Hands-on C/C++/Rust cryptographic libraries & OpenSSL/BoringSSL',
        'US work authorization required; clearance-eligible preferred'
      ]
    }
  ];

  // Anonymized "Most Placeable Candidate" Snapshots (High-Conversion B2B Lever)
  const TALENT_PROFILES = [
    {
      id: 'AR-TAL-084',
      title: 'Principal PQC & Enterprise PKI Architect',
      domain: 'pqc',
      domainLabel: 'PQC',
      tagClass: 'tag--teal',
      location: 'Zurich / EU Remote',
      availability: 'Available Q1 2027 • Perm or Interim',
      pedigree: 'Ex-Tier-1 Swiss Bank • 11 yrs Cryptography & HSM',
      summary: 'Led global cryptographic inventory across 140+ banking applications and authored hybrid ML-KEM/TLS migration playbooks. AlphaRigel Calibrated™.'
    },
    {
      id: 'AR-TAL-112',
      title: 'PhD Quantum Error Correction & Decoder Lead',
      domain: 'quantum',
      domainLabel: 'Quantum',
      tagClass: '',
      location: 'Munich / Open to US & EU',
      availability: 'Selectively Open • Series B–D',
      pedigree: 'ETH Zurich PhD • 14 Peer-Reviewed Papers (Surface & qLDPC)',
      summary: 'Built FPGA-accelerated real-time QEC decoders reducing logical error latency by 38%. Seeking Principal Architect or Head of QEC scope.'
    },
    {
      id: 'AR-TAL-205',
      title: 'Global CISO & AI Security Executive',
      domain: 'cyber',
      domainLabel: 'Cybersecurity',
      tagClass: 'tag--orange',
      location: 'London / New York (Hybrid)',
      availability: '30-Day Notice • Board-Ready',
      pedigree: '2x FinTech & Regulated AI Scale-Up CISO • SEC & DORA Veteran',
      summary: 'Scaled security engineering from 4 to 45 engineers, led zero-finding SOC2/ISO27001 audits, and built adversarial LLM guardrails.'
    },
    {
      id: 'AR-TAL-149',
      title: 'Staff Cryogenic & Microwave Control Systems Architect',
      domain: 'quantum',
      domainLabel: 'Quantum',
      tagClass: '',
      location: 'Boston, MA / US Relocation',
      availability: 'Open to Confidential Intros',
      pedigree: 'MIT Lincoln Lab Alumni • 9 yrs Superconducting Control',
      summary: 'Architected multiplexed RF control stacks scaling past 500 physical qubits with sub-millikelvin thermal budgets.'
    }
  ];

  /* ------------------------------------------------------------------------
     2. Sticky Navbar, Mobile Menu & Floating Quick-Book Pill
     ------------------------------------------------------------------------ */
  const navbar = document.getElementById('navbar');
  const navToggle = document.getElementById('nav-toggle');
  const floatingBookBtn = document.getElementById('floating-book-btn');

  const onScroll = () => {
    const y = window.scrollY;
    navbar.classList.toggle('scrolled', y > 20);
    if (floatingBookBtn) {
      floatingBookBtn.classList.toggle('visible', y > 520);
    }
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if (navToggle) {
    navToggle.addEventListener('click', () => navbar.classList.toggle('mobile-open'));
  }
  document.querySelectorAll('.nav-links a').forEach((a) => {
    a.addEventListener('click', () => navbar.classList.remove('mobile-open'));
  });

  /* ------------------------------------------------------------------------
     3. Dual-Audience Hero Switcher
     ------------------------------------------------------------------------ */
  const HERO_COPY = {
    client: {
      eyebrow: 'Boutique Technical & Executive Search • Europe & US',
      title: 'Elite talent for <span class="accent-orange">Cybersecurity</span> &amp; <span class="accent-cyan">Quantum.</span>',
      lead: 'Stop wasting engineering hours on unvetted CVs. We quietly headhunt the passive top 1% of CISOs, Quantum Architects, and PQC Engineers, delivering 3 to 5 hire-ready finalists in 21 days.',
      ctaText: 'Brief a Confidential Search →',
      ctaTarget: 'client',
      secondaryText: 'View Active Mandates',
      metrics: [
        { val: '~10 Years Hiring-Side', lbl: 'Placing technical teams across Europe, US & Asia' },
        { val: 'Deep-Tech & Frontier Teams', lbl: 'Built mission-critical technical teams from scratch' },
        { val: '#1 Tech Consultant in Europe', lbl: 'Awarded across SThree’s 23-country network' }
      ]
    },
    candidate: {
      eyebrow: 'For Top-1% Cyber, Quantum & PQC Talent',
      title: 'The best roles aren’t posted. <span class="accent-orange">Get in the room. Walk out with the offer.</span>',
      lead: 'No clueless recruiters. No ATS black holes. Direct confidential intros to CTOs, CISOs & Quantum VPs, backed by free AlphaRigel interview coaching and hard-nosed equity negotiation.',
      ctaText: 'Unlock Confidential Roles →',
      ctaTarget: 'candidate',
      secondaryText: 'See Live Mandates',
      metrics: [
        { val: 'Unadvertised Mandates', lbl: 'Direct to CTOs, CISOs & Quantum VPs' },
        { val: 'Free AlphaRigel Prep', lbl: 'Walk into final panels sharper than anyone else' },
        { val: 'You Own Your Privacy', lbl: 'Zero CV sharing without written sign-off' }
      ]
    }
  };

  const heroEyebrow = document.getElementById('hero-eyebrow');
  const heroTitle = document.getElementById('hero-title');
  const heroLead = document.getElementById('hero-lead');
  const heroCtaPrimary = document.getElementById('hero-cta-primary');
  const heroCtaSecondary = document.getElementById('hero-cta-secondary');
  const heroMetrics = document.getElementById('hero-metrics');

  document.querySelectorAll('.audience-switch__btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const mode = btn.dataset.audience;
      document.querySelectorAll('.audience-switch__btn').forEach((b) => {
        b.classList.toggle('active', b === btn);
        b.setAttribute('aria-selected', String(b === btn));
      });
      const cfg = HERO_COPY[mode];
      heroEyebrow.textContent = cfg.eyebrow;
      heroTitle.innerHTML = cfg.title;
      heroLead.textContent = cfg.lead;
      heroCtaPrimary.textContent = cfg.ctaText;
      heroCtaPrimary.dataset.intakeTrigger = cfg.ctaTarget;
      heroCtaSecondary.textContent = cfg.secondaryText;
      if (heroMetrics && cfg.metrics) {
        heroMetrics.innerHTML = cfg.metrics
          .map(
            (m) => `
          <div>
            <div class="metric__val">${m.val}</div>
            <div class="metric__lbl">${m.lbl}</div>
          </div>`
          )
          .join('');
      }
    });
  });

  /* ------------------------------------------------------------------------
     4. Live Desk: Mandates & Anonymized Top Talent (MPCs) + Modal
     ------------------------------------------------------------------------ */
  const mandatesGrid = document.getElementById('mandates-grid');
  const deskMeta = document.getElementById('desk-meta');
  const modalBackdrop = document.getElementById('mandate-modal');
  const modalBody = document.getElementById('modal-body');
  const modalClose = document.getElementById('modal-close');

  let activeDeskMode = 'mandates';
  let activeDomain = 'all';

  function renderDesk() {
    if (activeDeskMode === 'mandates') {
      deskMeta.textContent = 'Updated Q4 2026 • Permanent & Interim Mandates';
      const items = MANDATES.filter((m) => activeDomain === 'all' || m.domain === activeDomain);
      mandatesGrid.innerHTML = items
        .map(
          (m) => `
        <article class="mandate-card">
          <div class="mandate-card__top">
            <div>
              <div class="mandate-card__code">${m.id} • ${m.client}</div>
              <h3 class="mandate-card__title">${m.title}</h3>
            </div>
            <span class="tag ${m.tagClass}">${m.domainLabel}</span>
          </div>
          <div class="mandate-card__meta">📍 ${m.location}</div>
          <p style="font-size: 0.88rem; color: var(--text-secondary);">${m.summary}</p>
          <div class="mandate-card__foot">
            <span class="comp-val">${m.comp}</span>
            <button class="btn btn-secondary btn-sm" data-open-mandate="${m.id}">Inspect Brief →</button>
          </div>
        </article>`
        )
        .join('');

      mandatesGrid.querySelectorAll('[data-open-mandate]').forEach((el) => {
        el.addEventListener('click', () => openMandateModal(el.dataset.openMandate));
      });
    } else {
      deskMeta.textContent = 'Pre-Vetted via AlphaRigel Calibration™ • NDA Protected';
      const items = TALENT_PROFILES.filter((t) => activeDomain === 'all' || t.domain === activeDomain);
      mandatesGrid.innerHTML = items
        .map(
          (t) => `
        <article class="talent-card">
          <div class="mandate-card__top">
            <div>
              <div class="mandate-card__code">${t.id} • ${t.pedigree}</div>
              <h3 class="mandate-card__title">${t.title}</h3>
            </div>
            <span class="tag ${t.tagClass}">${t.domainLabel}</span>
          </div>
          <div class="mandate-card__meta">📍 ${t.location}</div>
          <p style="font-size: 0.88rem; color: var(--text-secondary);">${t.summary}</p>
          <div class="mandate-card__foot">
            <span class="avail-badge"><span class="live-dot"></span> ${t.availability}</span>
            <button class="btn btn-primary btn-sm" data-request-dossier="${t.id}">Request Blind Dossier →</button>
          </div>
        </article>`
        )
        .join('');

      mandatesGrid.querySelectorAll('[data-request-dossier]').forEach((el) => {
        el.addEventListener('click', () => requestBlindDossier(el.dataset.requestDossier));
      });
    }
  }

  function requestBlindDossier(talentId) {
    const t = TALENT_PROFILES.find((item) => item.id === talentId);
    if (!t) return;
    switchIntakeTab('client');
    const domainSel = document.getElementById('c-domain');
    const briefInput = document.getElementById('c-brief');
    if (domainSel) domainSel.value = 'Request Blind Candidate Dossier';
    if (briefInput) {
      briefInput.value = `Requesting blind dossier for ${t.id} (${t.title} — ${t.location}). Please share availability for a brief intro call.`;
    }
    document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
  }

  function openMandateModal(id) {
    const m = MANDATES.find((item) => item.id === id);
    if (!m) return;

    modalBody.innerHTML = `
      <div style="display: flex; align-items: center; gap: 10px; margin-bottom: 10px;">
        <span class="tag ${m.tagClass}">${m.domainLabel}</span>
        <span style="font-family: var(--font-mono); font-size: 0.74rem; color: var(--text-muted);">${m.id}</span>
      </div>
      <h3 id="modal-title" style="font-family: var(--font-display); font-size: 1.4rem; margin-bottom: 6px;">${m.title}</h3>
      <div style="font-size: 0.86rem; color: var(--text-secondary); margin-bottom: 14px;">
        ${m.client} &nbsp;•&nbsp; ${m.location}
      </div>
      <div style="padding: 11px 14px; border-radius: var(--radius-sm); background: var(--brand-orange-soft); border: 1px solid var(--border-accent); font-family: var(--font-mono); font-size: 0.86rem; color: var(--brand-orange); margin-bottom: 16px;">
        Target Compensation: ${m.comp}
      </div>
      <p style="font-size: 0.9rem; color: var(--text-secondary);">${m.summary}</p>
      <ul class="modal-list">
        ${m.highlights.map((h) => `<li>${h}</li>`).join('')}
      </ul>
      <div style="display: flex; gap: 10px; flex-wrap: wrap;">
        <button class="btn btn-primary btn-sm" id="modal-apply-btn">Express Confidential Interest →</button>
        <button class="btn btn-secondary btn-sm" id="modal-dismiss-btn">Close</button>
      </div>
    `;

    modalBackdrop.classList.add('open');

    document.getElementById('modal-apply-btn').addEventListener('click', () => {
      modalBackdrop.classList.remove('open');
      switchIntakeTab('candidate');
      const input = document.getElementById('cand-mandate');
      if (input) input.value = `${m.id} — ${m.title}`;
      document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
    });

    document.getElementById('modal-dismiss-btn').addEventListener('click', () => {
      modalBackdrop.classList.remove('open');
    });
  }

  /* ------------------------------------------------------------------------
     5. Direct 15-Minute Scoping Call Modal (Zero-Friction B2B Booking)
     ------------------------------------------------------------------------ */
  function openBookingModal() {
    if (CALENDAR_URL) {
      window.open(CALENDAR_URL, '_blank', 'noopener');
      return;
    }

    modalBody.innerHTML = `
      <span class="eyebrow" style="margin-bottom: 10px;">Direct Executive Access</span>
      <h3 id="modal-title" style="font-family: var(--font-display); font-size: 1.45rem; margin-bottom: 8px;">Book a 15-Min Scoping Call with Theodora</h3>
      <p style="font-size: 0.88rem; color: var(--text-secondary); margin-bottom: 18px;">
        Pick a preferred window below. We’ll confirm immediately with a calendar invite and mutual NDA.
      </p>
      <form id="quick-book-form" style="display: flex; flex-direction: column; gap: 12px;">
        <input class="form-input" name="name" type="text" placeholder="Your Name *" required />
        <input class="form-input" name="email" type="email" placeholder="Work Email *" required />
        <select class="form-select" name="slot">
          <option>Tomorrow • 10:00 CET / 09:00 GMT</option>
          <option>Tomorrow • 15:00 CET / 09:00 EST</option>
          <option>Next Business Day • 17:00 CET / 11:00 EST</option>
          <option>Flexible — Send Calendar Link</option>
        </select>
        <div style="display: flex; gap: 10px; margin-top: 4px;">
          <button type="submit" class="btn btn-primary btn-sm">Confirm 15-Min Slot →</button>
          <button type="button" class="btn btn-secondary btn-sm" id="modal-dismiss-btn">Cancel</button>
        </div>
      </form>
      <div class="form-feedback" id="quick-book-feedback" role="status" aria-live="polite"></div>
    `;

    modalBackdrop.classList.add('open');

    document.getElementById('modal-dismiss-btn').addEventListener('click', () => {
      modalBackdrop.classList.remove('open');
    });

    const quickForm = document.getElementById('quick-book-form');
    const quickFeedback = document.getElementById('quick-book-feedback');
    quickForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!quickForm.checkValidity()) {
        quickForm.reportValidity();
        return;
      }
      const fd = new FormData(quickForm);
      quickFeedback.innerHTML = `<strong>Call Requested for ${escapeHtml(fd.get('slot'))}.</strong> Calendar invite &amp; mutual NDA will be sent to <strong>${escapeHtml(fd.get('email'))}</strong> shortly.`;
      quickFeedback.classList.add('visible');
      quickForm.style.display = 'none';
    });
  }

  const bookCallBtn = document.getElementById('book-call-btn');
  if (bookCallBtn) bookCallBtn.addEventListener('click', openBookingModal);
  if (floatingBookBtn) floatingBookBtn.addEventListener('click', openBookingModal);

  // Hero priority desk rows open modal directly
  document.querySelectorAll('.desk-row[data-open-mandate]').forEach((row) => {
    row.addEventListener('click', () => openMandateModal(row.dataset.openMandate));
  });

  // Desk mode switcher (Mandates vs. Anonymized Talent)
  document.querySelectorAll('.desk-switcher__btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeDeskMode = btn.dataset.deskMode;
      document.querySelectorAll('.desk-switcher__btn').forEach((b) => {
        b.classList.toggle('active', b === btn);
        b.setAttribute('aria-selected', String(b === btn));
      });
      renderDesk();
    });
  });

  // Domain filter pills
  document.querySelectorAll('.pill-group .pill[data-domain]').forEach((pill) => {
    pill.addEventListener('click', () => {
      activeDomain = pill.dataset.domain;
      document.querySelectorAll('.pill-group .pill[data-domain]').forEach((p) => {
        p.classList.toggle('active', p === pill);
      });
      renderDesk();
    });
  });

  modalClose.addEventListener('click', () => modalBackdrop.classList.remove('open'));
  modalBackdrop.addEventListener('click', (e) => {
    if (e.target === modalBackdrop) modalBackdrop.classList.remove('open');
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') modalBackdrop.classList.remove('open');
  });

  renderDesk();

  /* ------------------------------------------------------------------------
     6. Lead Magnet: 2026 Comp & Scarcity Index Unlock (Dual-Edition Routing)
     ------------------------------------------------------------------------ */
  const leadForm = document.getElementById('lead-magnet-form');
  const leadPreview = document.getElementById('lead-preview');
  const leadPreviewTitle = document.getElementById('lead-preview-title');
  const leadReportLink = document.getElementById('lead-report-link');

  if (leadForm && leadPreview) {
    leadForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!leadForm.checkValidity()) {
        leadForm.reportValidity();
        return;
      }
      const fd = new FormData(leadForm);
      const role = fd.get('leadRole') || 'Hiring Leader';
      const isCandidate = role === 'Candidate';

      if (leadPreviewTitle && leadReportLink) {
        if (isCandidate) {
          leadPreviewTitle.textContent = '✓ Candidate & Practitioner Edition Unlocked';
          leadReportLink.href = 'reports/candidate-index-2026.html';
          leadReportLink.textContent = 'Open Candidate Playbook (PDF) →';
        } else {
          leadPreviewTitle.textContent = '✓ Hiring Leader & VC Edition Unlocked';
          leadReportLink.href = 'reports/hiring-leader-index-2026.html';
          leadReportLink.textContent = 'Open Hiring Leader Report (PDF) →';
        }
      }

      leadPreview.classList.add('visible');
      leadForm.reset();
    });
  }

  /* ------------------------------------------------------------------------
     7. Dual-Track Confidential Intake Forms (+ AlphaRigel Seminar Cross-Sell)
     ------------------------------------------------------------------------ */
  const clientForm = document.getElementById('client-form');
  const candidateForm = document.getElementById('candidate-form');
  const tabClient = document.getElementById('tab-client');
  const tabCandidate = document.getElementById('tab-candidate');

  function switchIntakeTab(mode) {
    const isClient = mode === 'client';
    tabClient.classList.toggle('active', isClient);
    tabClient.setAttribute('aria-selected', String(isClient));
    tabCandidate.classList.toggle('active', !isClient);
    tabCandidate.setAttribute('aria-selected', String(!isClient));
    clientForm.style.display = isClient ? 'block' : 'none';
    candidateForm.style.display = isClient ? 'none' : 'block';
  }

  tabClient.addEventListener('click', () => switchIntakeTab('client'));
  tabCandidate.addEventListener('click', () => switchIntakeTab('candidate'));

  document.querySelectorAll('[data-intake-trigger]').forEach((el) => {
    el.addEventListener('click', () => switchIntakeTab(el.dataset.intakeTrigger));
  });

  const escapeHtml = (s) =>
    String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  function wireForm(form, feedbackId, type) {
    const feedback = document.getElementById(feedbackId);
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }
      const name = new FormData(form).get('name') || 'there';
      feedback.innerHTML =
        type === 'client'
          ? `<strong>Brief Received.</strong> Thank you, ${escapeHtml(name)}. Theodora’s desk will respond within 1 business day with scoping call times and a mutual NDA.`
          : `<strong>Registered Confidentially.</strong> Thank you, ${escapeHtml(name)}. Your profile stays strictly private.<br/><span style="display:inline-block; margin-top:8px; font-size:0.84rem; color:var(--text-secondary);">Preparing for executive or principal-level panels soon? Explore Theodora’s <a href="https://www.alpharigel.com" target="_blank" rel="noopener" style="color:var(--brand-orange); text-decoration:underline; font-weight:600;">AlphaRigel Interview Calibration Seminars ↗</a>.</span>`;
      feedback.classList.add('visible');
      form.reset();
    });
  }

  wireForm(clientForm, 'client-feedback', 'client');
  wireForm(candidateForm, 'candidate-feedback', 'candidate');

  /* ------------------------------------------------------------------------
     8. Subtle Quantum-Cyber Mesh Canvas (AlphaRigel Orange + Quantum Cyan)
     ------------------------------------------------------------------------ */
  const canvas = document.getElementById('quantum-canvas');
  if (canvas && canvas.getContext && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const ctx = canvas.getContext('2d');
    let w = 0;
    let h = 0;
    let nodes = [];

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.offsetWidth;
      h = canvas.offsetHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.min(52, Math.max(22, Math.floor((w * h) / 26000)));
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.28,
        vy: (Math.random() - 0.5) * 0.28,
        r: Math.random() * 1.6 + 1,
        orange: Math.random() > 0.78
      }));
    }

    window.addEventListener('resize', resize, { passive: true });
    resize();

    function draw() {
      ctx.clearRect(0, 0, w, h);
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        a.x += a.vx;
        a.y += a.vy;
        if (a.x < 0 || a.x > w) a.vx *= -1;
        if (a.y < 0 || a.y > h) a.vy *= -1;

        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < 135) {
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = `rgba(56, 189, 248, ${(1 - d / 135) * 0.14})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }

        ctx.beginPath();
        ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
        ctx.fillStyle = a.orange ? 'rgba(242, 107, 39, 0.85)' : 'rgba(56, 189, 248, 0.65)';
        ctx.fill();
      }
      requestAnimationFrame(draw);
    }
    draw();
  }
})();
