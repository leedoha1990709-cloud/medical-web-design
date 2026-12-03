document.addEventListener('DOMContentLoaded', () => {
  const isLocal = ['localhost', '127.0.0.1', ''].includes(window.location.hostname)
    || window.location.protocol === 'file:'
    || /^192\.168\.|^10\.|^172\.(1[6-9]|2\d|3[0-1])\./.test(window.location.hostname);
  if (isLocal) document.body.classList.add('is-local');

  const toastEl = document.getElementById('toast');
  let toastTimer;
  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 3200);
  }

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let isPageHidden = document.hidden;

  // 1. Full-Page Animated 3D Network & Volumetric Motion Background (HiDPI + clamped + mobile-throttled)
  const bgCanvas = document.getElementById('bgMotionCanvas');
  let bgAnimId = null;
  if (bgCanvas && !reduceMotion) {
    const bctx = bgCanvas.getContext('2d');
    let bw = 0;
    let bh = 0;
    let mouseBgX = 0;
    let mouseBgY = 0;
    const isMobileInit = window.innerWidth < 768;
    const nodeCount = isMobileInit ? 18 : 42;
    const nodes = Array.from({ length: nodeCount }, (_, idx) => ({
      x: Math.random() * (window.innerWidth || 1200),
      y: Math.random() * (window.innerHeight || 800),
      vx: (Math.random() - 0.5) * 0.45,
      vy: (Math.random() - 0.5) * 0.45,
      r: (idx % 3) + 1.5,
      depth: 0.4 + Math.random() * 0.8
    }));

    const resizeBg = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      bw = window.innerWidth;
      bh = window.innerHeight;
      bgCanvas.width = Math.floor(bw * dpr);
      bgCanvas.height = Math.floor(bh * dpr);
      bctx?.setTransform(dpr, 0, 0, dpr, 0, 0);
      nodes.forEach((n) => {
        n.x = Math.max(0, Math.min(bw, n.x));
        n.y = Math.max(0, Math.min(bh, n.y));
      });
    };
    resizeBg();
    window.addEventListener('resize', resizeBg);
    window.addEventListener('mousemove', (e) => {
      mouseBgX = (e.clientX / (bw || 1) - 0.5) * 24;
      mouseBgY = (e.clientY / (bh || 1) - 0.5) * 24;
    });

    let tWave = 0;
    const drawBg = () => {
      if (isPageHidden || !bctx) {
        bgAnimId = null;
        return;
      }
      bctx.clearRect(0, 0, bw, bh);
      tWave += 0.008;

      const g1x = bw * 0.2 + Math.sin(tWave) * 80;
      const g1y = bh * 0.25 + Math.cos(tWave * 0.8) * 55;
      const grad1 = bctx.createRadialGradient(g1x, g1y, 20, g1x, g1y, 360);
      grad1.addColorStop(0, 'rgba(56, 189, 248, 0.14)');
      grad1.addColorStop(1, 'rgba(56, 189, 248, 0)');
      bctx.fillStyle = grad1;
      bctx.fillRect(0, 0, bw, bh);

      const g2x = bw * 0.8 + Math.cos(tWave * 0.7) * 85;
      const g2y = bh * 0.7 + Math.sin(tWave * 0.9) * 65;
      const grad2 = bctx.createRadialGradient(g2x, g2y, 20, g2x, g2y, 400);
      grad2.addColorStop(0, 'rgba(20, 184, 166, 0.12)');
      grad2.addColorStop(1, 'rgba(20, 184, 166, 0)');
      bctx.fillStyle = grad2;
      bctx.fillRect(0, 0, bw, bh);

      const maxDist = bw < 768 ? 130 : 170;
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        n.x += n.vx;
        n.y += n.vy;
        if (n.x <= 0) { n.x = 0; n.vx = Math.abs(n.vx); }
        else if (n.x >= bw) { n.x = bw; n.vx = -Math.abs(n.vx); }
        if (n.y <= 0) { n.y = 0; n.vy = Math.abs(n.vy); }
        else if (n.y >= bh) { n.y = bh; n.vy = -Math.abs(n.vy); }

        const px = n.x + mouseBgX * n.depth;
        const py = n.y + mouseBgY * n.depth;

        for (let j = i + 1; j < nodes.length; j++) {
          const m = nodes[j];
          const qx = m.x + mouseBgX * m.depth;
          const qy = m.y + mouseBgY * m.depth;
          const dist = Math.hypot(px - qx, py - qy);
          if (dist < maxDist) {
            bctx.beginPath();
            bctx.moveTo(px, py);
            bctx.lineTo(qx, qy);
            bctx.strokeStyle = `rgba(14, 116, 144, ${(1 - dist / maxDist) * 0.2})`;
            bctx.lineWidth = 1;
            bctx.stroke();
          }
        }
        bctx.beginPath();
        bctx.arc(px, py, n.r, 0, Math.PI * 2);
        bctx.fillStyle = 'rgba(14, 116, 144, 0.34)';
        bctx.fill();
      }
      bgAnimId = requestAnimationFrame(drawBg);
    };
    drawBg();
    document.addEventListener('visibilitychange', () => {
      isPageHidden = document.hidden;
      if (!isPageHidden && !bgAnimId) drawBg();
    });
  }

  // 2. Interactive 3D Hero Tilt & Hologram Canvas (visibility-aware)
  const hero3dStage = document.getElementById('hero3dStage');
  const heroFrame = hero3dStage?.querySelector('.hero-image-frame');
  const hudCoords = document.getElementById('hudCoords');
  const holoCanvas = document.getElementById('holo3dCanvas');
  let tiltX = 0;
  let tiltY = 0;

  if (hero3dStage && heroFrame && !reduceMotion) {
    hero3dStage.addEventListener('mousemove', (e) => {
      const rect = hero3dStage.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      tiltX = x;
      tiltY = y;
      heroFrame.style.transform = `rotateY(${(x * 8.5).toFixed(2)}deg) rotateX(${(-y * 8.5).toFixed(2)}deg)`;
      if (hudCoords) hudCoords.textContent = `X:${(x * 10).toFixed(2)} Y:${(-y * 10).toFixed(2)} Z:3D`;
    });
    hero3dStage.addEventListener('mouseleave', () => {
      tiltX = 0;
      tiltY = 0;
      heroFrame.style.transform = 'rotateY(0deg) rotateX(0deg)';
      if (hudCoords) hudCoords.textContent = 'X:0.00 Y:0.00 Z:3D';
    });
  }

  if (holoCanvas) {
    const ctx = holoCanvas.getContext('2d');
    let hw = 560;
    let hh = 420;
    let holoVisible = true;
    let holoAnimId = null;

    const resizeHolo = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      hw = holoCanvas.offsetWidth || 560;
      hh = holoCanvas.offsetHeight || 420;
      holoCanvas.width = Math.floor(hw * dpr);
      holoCanvas.height = Math.floor(hh * dpr);
      ctx?.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resizeHolo();
    window.addEventListener('resize', resizeHolo);

    const pts = [];
    for (let i = 0; i < 40; i++) {
      const t = (i / 40) * Math.PI * 5.2;
      const r = 42 * (1 - i / 56);
      pts.push({ x: Math.cos(t) * r, y: (i - 20) * 4, z: Math.sin(t) * r, type: 'helix' });
    }
    for (let i = 0; i < 32; i++) {
      const a = (i / 32) * Math.PI * 2;
      pts.push({ x: Math.cos(a) * 98, y: Math.sin(a) * 24, z: Math.sin(a) * 98, type: 'ring' });
    }

    let angle = 0;
    const renderHolo = () => {
      if (!ctx || isPageHidden || !holoVisible) {
        holoAnimId = null;
        return;
      }
      ctx.clearRect(0, 0, hw, hh);
      angle += reduceMotion ? 0 : 0.013;
      const ry = angle + tiltX * 1.3;
      const rx = 0.35 + tiltY * 1.0;
      const cx = hw < 420 ? hw * 0.5 : hw * 0.34;
      const cy = hh * 0.44;

      const projected = pts.map((p) => {
        const x1 = p.x * Math.cos(ry) - p.z * Math.sin(ry);
        const z1 = p.x * Math.sin(ry) + p.z * Math.cos(ry);
        const y2 = p.y * Math.cos(rx) - z1 * Math.sin(rx);
        const z2 = p.y * Math.sin(rx) + z1 * Math.cos(rx);
        const scale = 340 / (340 + z2);
        return { sx: cx + x1 * scale, sy: cy + y2 * scale, scale, type: p.type };
      });

      ctx.beginPath();
      projected.filter((p) => p.type === 'helix').forEach((p, idx) => {
        if (idx === 0) ctx.moveTo(p.sx, p.sy);
        else ctx.lineTo(p.sx, p.sy);
      });
      ctx.strokeStyle = 'rgba(125, 211, 252, 0.72)';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      projected.forEach((p) => {
        ctx.beginPath();
        ctx.arc(p.sx, p.sy, p.type === 'helix' ? 2.3 * p.scale : 1.5 * p.scale, 0, Math.PI * 2);
        ctx.fillStyle = p.type === 'helix' ? 'rgba(94, 234, 212, 0.9)' : 'rgba(125, 211, 252, 0.55)';
        ctx.fill();
      });

      if (!reduceMotion) holoAnimId = requestAnimationFrame(renderHolo);
    };
    renderHolo();

    const holoObserver = new IntersectionObserver((entries) => {
      holoVisible = entries[0]?.isIntersecting ?? true;
      if (holoVisible && !reduceMotion && !isPageHidden && !holoAnimId) renderHolo();
    }, { threshold: 0.05 });
    holoObserver.observe(holoCanvas);

    document.addEventListener('visibilitychange', () => {
      isPageHidden = document.hidden;
      if (!isPageHidden && holoVisible && !reduceMotion && !holoAnimId) renderHolo();
    });
  }

  // 3. Demo Ribbon, Sticky Header & Mobile Drawer
  document.getElementById('closeRibbonBtn')?.addEventListener('click', () => {
    document.getElementById('demoRibbon')?.classList.add('hidden');
  });
  const header = document.getElementById('siteHeader');
  window.addEventListener('scroll', () => header?.classList.toggle('scrolled', window.scrollY > 24));

  const mobileDrawer = document.getElementById('mobileDrawer');
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  mobileMenuBtn?.addEventListener('click', () => {
    const isOpen = mobileDrawer?.classList.toggle('open');
    mobileMenuBtn.setAttribute('aria-expanded', String(Boolean(isOpen)));
  });
  document.querySelectorAll('.mobile-nav-link, .mobile-drawer-cta').forEach((link) => {
    link.addEventListener('click', () => {
      mobileDrawer?.classList.remove('open');
      mobileMenuBtn?.setAttribute('aria-expanded', 'false');
    });
  });

  // Scroll Reveal
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });
  document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

  // 4. Accessible Modal System (Focus Move, Tab Trap, Restore Focus)
  const centerModal = document.getElementById('centerModal');
  const feeModal = document.getElementById('feeModal');
  const privacyModal = document.getElementById('privacyModal');
  const resProgram = document.getElementById('resProgram');
  let activeModal = null;
  let lastFocusedEl = null;

  function openModal(el) {
    if (!el) return;
    lastFocusedEl = document.activeElement;
    activeModal = el;
    el.classList.add('open');
    el.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    const focusTarget = el.querySelector('.modal-close, button, input, a');
    focusTarget?.focus();
  }

  function closeAllModals() {
    [centerModal, feeModal, privacyModal].forEach((m) => {
      if (m?.classList.contains('open')) {
        m.classList.remove('open');
        m.setAttribute('aria-hidden', 'true');
      }
    });
    document.body.style.overflow = '';
    activeModal = null;
    if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
      lastFocusedEl.focus();
      lastFocusedEl = null;
    }
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && activeModal) {
      closeAllModals();
      return;
    }
    if (e.key === 'Tab' && activeModal) {
      const focusables = Array.from(activeModal.querySelectorAll('button:not([disabled]), input:not([disabled]), a[href], select, textarea'));
      if (!focusables.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });

  document.getElementById('centerModalCloseBtn')?.addEventListener('click', closeAllModals);
  document.getElementById('feeCloseBtn')?.addEventListener('click', closeAllModals);
  document.getElementById('privacyCloseBtn')?.addEventListener('click', closeAllModals);
  [centerModal, feeModal, privacyModal].forEach((m) => {
    m?.addEventListener('click', (e) => { if (e.target === m) closeAllModals(); });
  });
  ['openPrivacyModalBtn', 'openPrivacyFooterBtn'].forEach((id) => {
    document.getElementById(id)?.addEventListener('click', () => openModal(privacyModal));
  });

  // 5. Specialized Dental Centers & Medical-Law-Safe 3D Guide Simulator
  const CENTERS = [
    {
      id: 'implant',
      tag: 'CENTER 01 · IMPLANT',
      title: '3D 네비게이션 임플란트',
      desc: '3D CT 모의수술과 맞춤형 가이드를 통해 신경·혈관 손상 위험을 낮추고 정밀하게 식립합니다.',
      bullets: ['최소 절개로 출혈 및 부기 부담 완화', '정품 픽스처 및 맞춤형 지대주(어버트먼트) 사용', '뼈이식·상악동 거상술 고난도 케이스 상담'],
      programValue: '3D 네비게이션 임플란트'
    },
    {
      id: 'esthetic',
      tag: 'CENTER 02 · ESTHETIC',
      title: '심미 보철 · 최소삭제 라미네이트',
      desc: '치아 삭제를 최소화하면서 자연치아와 조화로운 투명도와 색조를 구현합니다.',
      bullets: ['구강 스캐너 기반 1:1 스마일 라인 설계', '전치부 파절·변색·벌어진 치아 개선', '올세라믹·지르코니아 정밀 보철'],
      programValue: '심미 보철 · 라미네이트'
    },
    {
      id: 'ortho',
      tag: 'CENTER 03 · ORTHODONTICS',
      title: '디지털 투명교정 · 부분교정',
      desc: '탈착이 가능한 투명 장치를 활용해 심미성과 위생을 동시에 챙기는 교정 치료입니다.',
      bullets: ['치료 전 3D 시뮬레이션으로 변화 과정 확인', '발음·식사 불편을 줄인 얇은 맞춤형 장치', '앞니 부분교정 및 재교정 클리닉'],
      programValue: '디지털 투명교정'
    },
    {
      id: 'preserve',
      tag: 'CENTER 04 · PRESERVATION',
      title: '자연치아 보존 · 미세 신경치료',
      desc: '가능한 한 발치하지 않고 본래 치아를 오래 사용할 수 있도록 보존 치료를 우선합니다.',
      bullets: ['충치 단계별 레진·인레이·크라운 맞춤 수복', '치아 뿌리 염증을 정밀 치료하는 신경치료', '잇몸 질환 예방 스케일링 및 치주 케어'],
      programValue: '자연치아 보존 · 신경치료'
    }
  ];

  const signatureCenterCard = document.getElementById('signatureCenterCard');
  const centersGrid = document.getElementById('centersGrid');

  function openCenterDetail(item) {
    if (!item) return;
    document.getElementById('centerModalEyebrow').textContent = item.tag;
    document.getElementById('centerModalTitle').textContent = item.title;
    document.getElementById('centerModalDesc').textContent = item.desc;
    document.getElementById('centerModalPoints').innerHTML = item.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join('');
    const bookBtn = document.getElementById('centerModalBookBtn');
    bookBtn.onclick = () => {
      closeAllModals();
      if (resProgram) resProgram.value = item.programValue;
      document.getElementById('reservation')?.scrollIntoView({ behavior: 'smooth' });
      showToast(`"${item.title}" 항목이 예약 폼에 선택되었습니다.`);
    };
    openModal(centerModal);
  }

  const GUIDE_PHASES = [
    { key: 'scan', tab: '01. 3D CT 스캔', core: 'CBCT 3D', title: '입체 골밀도 · 신경관 매핑', desc: '고해상도 3D CT와 구강 스캔으로 잇몸 뼈의 두께와 신경 위치를 입체적으로 분석합니다.', stat: '저선량 3D 진단 · 구강스캔 병행' },
    { key: 'plan', tab: '02. 디지털 경로 설계', core: '3D PLAN', title: '가상 모의식립 & 가이드 제작', desc: '최종 보철물의 교합 방향을 역추적해 최적의 식립 각도와 깊이를 모의수술로 설계합니다.', stat: '보철 역추적 설계 · 맞춤형 가이드' },
    { key: 'guide', tab: '03. 가이드 정밀 식립', core: 'GUIDE OP', title: '최소 절개 정밀 식립 진행', desc: '맞춤형 수술 가이드를 장착해 절개 범위를 줄이고 출혈·부기 부담을 완화합니다.', stat: '최소 절개 지향 · 정품 인증서 발급' }
  ];

  const signatureItem = CENTERS.find((c) => c.id === 'implant');
  if (signatureCenterCard && signatureItem) {
    signatureCenterCard.innerHTML = `
      <div>
        <span class="sig-badge">★ SIGNATURE FOCUS · 3D DIGITAL IMPLANT</span>
        <h3>${escapeHtml(signatureItem.title)}</h3>
        <p>3D CT 컴퓨터 모의수술과 맞춤형 수술 가이드를 결합한 디지털 식립 시스템으로, 고난도 뼈이식·상악동 거상술까지 대표원장이 직접 집도합니다.</p>
        <div class="sig-sim-tabs" id="robotPhaseTabs" role="tablist" aria-label="디지털 임플란트 3단계">
          ${GUIDE_PHASES.map((p, i) => `<button type="button" class="sig-sim-tab ${i === 0 ? 'active' : ''}" role="tab" aria-selected="${i === 0}" data-phase="${p.key}">${escapeHtml(p.tab)}</button>`).join('')}
        </div>
        <div class="sig-sim-stage" id="robotPhaseStage" role="tabpanel"></div>
      </div>
      <div class="sig-actions">
        <button type="button" class="btn btn-primary btn-sm" id="sigBookBtn">임플란트 정밀 상담 예약 →</button>
        <button type="button" class="btn btn-outline btn-sm" id="sigDetailBtn">상세 프로세스 보기</button>
      </div>
    `;

    const renderPhase = (key) => {
      const p = GUIDE_PHASES.find((x) => x.key === key) || GUIDE_PHASES[0];
      const stage = document.getElementById('robotPhaseStage');
      if (!stage) return;
      stage.innerHTML = `
        <div class="sig-sim-orbit" data-phase="${escapeHtml(p.key)}">
          <div class="orbit-ring"></div>
          <div class="orbit-ring orbit-ring-2"></div>
          <div class="orbit-core">${escapeHtml(p.core)}</div>
        </div>
        <div class="sig-sim-metrics">
          <strong>${escapeHtml(p.title)}</strong>
          <p>${escapeHtml(p.desc)}</p>
          <span class="sig-sim-stat">✓ ${escapeHtml(p.stat)}</span>
        </div>
      `;
    };
    renderPhase('scan');

    document.querySelectorAll('#robotPhaseTabs .sig-sim-tab').forEach((tab) => {
      tab.addEventListener('click', () => {
        document.querySelectorAll('#robotPhaseTabs .sig-sim-tab').forEach((t) => {
          t.classList.remove('active');
          t.setAttribute('aria-selected', 'false');
        });
        tab.classList.add('active');
        tab.setAttribute('aria-selected', 'true');
        renderPhase(tab.dataset.phase);
      });
    });

    document.getElementById('sigDetailBtn')?.addEventListener('click', () => openCenterDetail(signatureItem));
    document.getElementById('sigBookBtn')?.addEventListener('click', () => {
      if (resProgram) resProgram.value = signatureItem.programValue;
      document.getElementById('reservation')?.scrollIntoView({ behavior: 'smooth' });
      showToast('3D 네비게이션 임플란트 상담 항목이 선택되었습니다.');
    });
  }

  const secondaryCenters = CENTERS.filter((c) => c.id !== 'implant');
  if (centersGrid) {
    centersGrid.innerHTML = secondaryCenters.map((c) => `
      <article class="center-card">
        <div>
          <span class="center-tag">${escapeHtml(c.tag)}</span>
          <h3>${escapeHtml(c.title)}</h3>
          <p>${escapeHtml(c.desc)}</p>
          <ul class="center-bullets">
            ${c.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join('')}
          </ul>
        </div>
        <button type="button" class="btn btn-outline btn-sm center-detail-btn" data-id="${c.id}">상세 안내 보기 →</button>
      </article>
    `).join('');

    centersGrid.querySelectorAll('.center-detail-btn').forEach((btn) => {
      btn.addEventListener('click', () => openCenterDetail(CENTERS.find((x) => x.id === btn.dataset.id)));
    });
  }

  // 6. 30-Second Dental Wizard (Uses ALL 3 steps: concern + priority + timing)
  const wizState = { step: 1, concern: '', priority: '', timing: '' };
  const wizPrevBtn = document.getElementById('wizPrevBtn');
  const wizResetBtn = document.getElementById('wizResetBtn');

  const WIZ_MAP = {
    implant: { title: '3D 네비게이션 임플란트 정밀 검진', prog: '3D 네비게이션 임플란트', desc: '3D CT로 잇몸 뼈 상태를 확인한 뒤 최소 절개 모의수술 플랜을 안내해 드립니다.' },
    esthetic: { title: '디지털 스마일 · 심미 보철 상담', prog: '심미 보철 · 라미네이트', desc: '구강 스캐너 분석을 통해 치아 삭제를 최소화한 자연스러운 심미 보철을 제안합니다.' },
    ortho: { title: '3D 디지털 투명교정 상담', prog: '디지털 투명교정', desc: 'iTero 스캔을 통해 교정 후 예상 치열을 시뮬레이션으로 먼저 확인하실 수 있습니다.' },
    preserve: { title: '자연치아 보존 · 잇몸 정밀 케어', prog: '자연치아 보존 · 신경치료', desc: '충치·치주 상태를 세밀하게 진단하여 본래 치아를 지키는 보존 치료를 우선 진행합니다.' }
  };
  const PRIORITY_LABEL = {
    pain: '무통 마취 · 통증 최소화',
    precision: '3D CT 기반 투명한 플랜',
    natural: '자연스러운 심미성·교합',
    care: '정품 인증 · 장기 사후관리'
  };
  const TIMING_LABEL = {
    week: '이번 주 내 빠른 상담',
    night: '화·목 야간진료(18:30~20:30)',
    weekend: '토요일 진료(09:30~14:00)',
    info: '비급여 비용·기간 우선 확인'
  };

  function updateWizardView(step) {
    wizState.step = step;
    document.querySelectorAll('.wizard-pane').forEach((p) => {
      p.classList.toggle('active', String(p.dataset.step) === String(step));
    });
    document.querySelectorAll('.wizard-step-pill').forEach((pill) => {
      const idx = Number(pill.dataset.stepInd);
      pill.classList.remove('active', 'done');
      if (step === 'result' || idx < Number(step)) pill.classList.add('done');
      else if (idx === Number(step)) pill.classList.add('active');
    });
    if (wizPrevBtn) {
      wizPrevBtn.style.visibility = (step === 2 || step === 3 || step === 'result') ? 'visible' : 'hidden';
    }
  }

  document.querySelectorAll('.wiz-opt').forEach((btn) => {
    btn.addEventListener('click', () => {
      const { key, val } = btn.dataset;
      wizState[key] = val;
      btn.closest('.wizard-options')?.querySelectorAll('.wiz-opt').forEach((b) => b.classList.remove('selected'));
      btn.classList.add('selected');

      if (key === 'concern') updateWizardView(2);
      else if (key === 'priority') updateWizardView(3);
      else if (key === 'timing') {
        const rec = WIZ_MAP[wizState.concern] || WIZ_MAP.implant;
        const pLabel = PRIORITY_LABEL[wizState.priority] || '';
        const tLabel = TIMING_LABEL[wizState.timing] || '';
        const box = document.getElementById('wizardResultBox');
        if (box) {
          box.innerHTML = `
            <h4>추천 진료 방향: ${escapeHtml(rec.title)}</h4>
            <p>${escapeHtml(rec.desc)}</p>
            <div class="wiz-summary-chips">
              ${pLabel ? `<span class="wiz-chip">중점 가치: ${escapeHtml(pLabel)}</span>` : ''}
              ${tLabel ? `<span class="wiz-chip">희망 일정: ${escapeHtml(tLabel)}</span>` : ''}
            </div>
            <div style="display:flex;flex-wrap:wrap;gap:10px;">
              <button type="button" class="btn btn-primary" id="applyWizardBtn">이 결과로 바로 예약하기 →</button>
              ${wizState.timing === 'info' ? '<button type="button" class="btn btn-outline" id="wizOpenFeeBtn">비급여 수가표 확인하기</button>' : ''}
            </div>
          `;
          document.getElementById('applyWizardBtn')?.addEventListener('click', () => {
            if (resProgram) resProgram.value = rec.prog;
            const memo = document.getElementById('resMemo');
            if (memo) memo.value = `[자가진단] ${rec.title} / 우선가치: ${pLabel} / 희망일정: ${tLabel}`;
            document.getElementById('reservation')?.scrollIntoView({ behavior: 'smooth' });
            showToast('자가진단 맞춤 결과가 예약 폼에 자동 입력되었습니다.');
          });
          document.getElementById('wizOpenFeeBtn')?.addEventListener('click', () => openFeeModal());
        }
        updateWizardView('result');
      }
    });
  });

  wizPrevBtn?.addEventListener('click', () => {
    if (wizState.step === 'result') updateWizardView(3);
    else if (wizState.step === 3) updateWizardView(2);
    else if (wizState.step === 2) updateWizardView(1);
  });
  wizResetBtn?.addEventListener('click', () => {
    wizState.concern = '';
    wizState.priority = '';
    wizState.timing = '';
    document.querySelectorAll('.wiz-opt').forEach((b) => b.classList.remove('selected'));
    updateWizardView(1);
  });

  // 7. FAQ Accordion (with aria-expanded)
  const FAQS = [
    { q: '임플란트 시술 시 통증과 부기가 많이 심한가요?', a: '컴퓨터 무통 마취 시스템과 3D 디지털 가이드를 활용한 최소 절개 방식을 적용해 시술 중 통증과 시술 후 부기 부담을 줄이는 데 집중합니다.' },
    { q: '화·목 야간진료나 토요일에도 정밀 검진이 가능한가요?', a: '네, 화요일과 목요일은 오후 8시 30분까지 야간진료를 운영하며 토요일도 오후 2시까지 점심시간 없이 3D CT 검진 및 상담이 가능합니다.' },
    { q: '과잉진료가 걱정되는데 상담만 먼저 받아도 될까요?', a: '물론입니다. 3D CT 및 구강 스캔 결과를 환자분과 모니터로 함께 보며, 즉시 치료가 필요한 부분과 경과 관찰이 가능한 부분을 투명하게 설명드립니다.' },
    { q: '1인 1기구 멸균 시스템은 어떻게 운영되나요?', a: '모든 핸드피스와 기구는 환자 1인당 1세트씩 사용 후 효소 침적·초음파 세척·고압증기 멸균(Autoclave) 및 개별 파우치에 밀봉해 진료 직전 개봉합니다.' }
  ];
  const faqList = document.getElementById('faqList');
  if (faqList) {
    faqList.innerHTML = FAQS.map((f, idx) => `
      <div class="faq-item ${idx === 0 ? 'open' : ''}">
        <button type="button" class="faq-q" aria-expanded="${idx === 0}"><span>${escapeHtml(f.q)}</span><span class="faq-icon">+</span></button>
        <div class="faq-a">${escapeHtml(f.a)}</div>
      </div>
    `).join('');
    faqList.querySelectorAll('.faq-q').forEach((btn) => {
      btn.addEventListener('click', () => {
        const isOpen = btn.parentElement?.classList.toggle('open');
        btn.setAttribute('aria-expanded', String(Boolean(isOpen)));
      });
    });
  }

  // 8. Non-Covered Fee Table (의료법 제45조: 제증명 포함 + 비고란 + 재오픈 초기화)
  const FEES = [
    { cat: 'implant', catLabel: '임플란트', name: '국산 정품 임플란트 (지르코니아 크라운 포함)', unit: '1치당', price: '990,000 ~ 1,290,000', note: '뼈이식·상악동 거상술 별도' },
    { cat: 'implant', catLabel: '임플란트', name: '수입 프리미엄 임플란트 (스트라우만 등)', unit: '1치당', price: '1,500,000 ~ 1,800,000', note: '맞춤형 지대주 선택 가능' },
    { cat: 'implant', catLabel: '임플란트', name: '3D 디지털 네비게이션 가이드 추가', unit: '1악당', price: '150,000 ~ 300,000', note: '식립 개수에 따라 변동' },
    { cat: 'prosthetic', catLabel: '보철·심미', name: '지르코니아 크라운', unit: '1치당', price: '500,000 ~ 650,000', note: '신경치료·코어 별도' },
    { cat: 'prosthetic', catLabel: '보철·심미', name: '최소삭제 라미네이트', unit: '1치당', price: '600,000 ~ 800,000', note: '구강스캔 설계 포함' },
    { cat: 'ortho', catLabel: '치아교정', name: '디지털 부분 투명교정', unit: '전체', price: '1,800,000 ~ 2,500,000', note: '유지장치 별도' },
    { cat: 'ortho', catLabel: '치아교정', name: '디지털 전체 투명교정 (정밀진단 포함)', unit: '전체', price: '3,800,000 ~ 5,500,000', note: '발치·스크류 여부 별도' },
    { cat: 'cert', catLabel: '미백·제증명', name: '전문가 치아 미백 (1회 / 3회)', unit: '회당', price: '150,000 / 390,000', note: '치아 상태 확인 후 진행' },
    { cat: 'cert', catLabel: '미백·제증명', name: '일반 진단서 / 상해 진단서', unit: '1통', price: '20,000 / 100,000', note: '의료법 제45조의3 제증명 기준' },
    { cat: 'cert', catLabel: '미백·제증명', name: '진료확인서 / 소견서 / 영상(CD) 복사', unit: '1통', price: '3,000 / 10,000 / 10,000', note: '본인 확인 서류 지참' }
  ];
  let activeFeeCat = 'all';
  const feeBody = document.getElementById('feeTableBody');
  const feeSearch = document.getElementById('feeSearchInput');

  function renderFees() {
    if (!feeBody) return;
    const kw = (feeSearch?.value || '').trim().toLowerCase();
    const list = FEES.filter((f) => {
      const catMatch = activeFeeCat === 'all' || f.cat === activeFeeCat;
      const kwMatch = !kw || [f.catLabel, f.name, f.unit, f.price, f.note].some((field) => field.toLowerCase().includes(kw));
      return catMatch && kwMatch;
    });
    feeBody.innerHTML = list.length
      ? list.map((f) => `<tr><td>${escapeHtml(f.catLabel)}</td><td>${escapeHtml(f.name)}</td><td>${escapeHtml(f.unit)}</td><td><strong>${escapeHtml(f.price)}</strong></td><td>${escapeHtml(f.note)}</td></tr>`).join('')
      : '<tr><td colspan="5" style="text-align:center;color:#64748B;">검색 결과가 없습니다.</td></tr>';
  }

  function openFeeModal() {
    activeFeeCat = 'all';
    if (feeSearch) feeSearch.value = '';
    document.querySelectorAll('.fee-tab').forEach((t) => {
      const isAll = t.dataset.cat === 'all';
      t.classList.toggle('active', isAll);
      t.setAttribute('aria-selected', String(isAll));
    });
    renderFees();
    openModal(feeModal);
  }

  ['openFeeModalBtn', 'openFeeHeaderBtn', 'openFeeDrawerBtn', 'openFeeBenchBtn'].forEach((id) => {
    document.getElementById(id)?.addEventListener('click', openFeeModal);
  });

  document.querySelectorAll('.fee-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.fee-tab').forEach((t) => {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');
      activeFeeCat = tab.dataset.cat;
      renderFees();
    });
  });
  feeSearch?.addEventListener('input', renderFees);

  // 9. Copy Address & Kakao
  document.getElementById('copyAddrBtn')?.addEventListener('click', async () => {
    const addr = document.getElementById('clinicAddress')?.textContent || '';
    try { await navigator.clipboard.writeText(addr); } catch (_) {}
    showToast('치과 주소가 클립보드에 복사되었습니다.');
  });

  let activeKakaoUrl = '';
  const openKakao = () => {
    if (activeKakaoUrl && /^https?:\/\//i.test(activeKakaoUrl)) {
      window.open(activeKakaoUrl, '_blank', 'noopener');
      return;
    }
    showToast('데모 샘플입니다. 실제 납품 시 치과 카카오톡 채널 URL이 연결됩니다.');
  };
  ['kakaoConsultBtn', 'mbbKakaoBtn'].forEach((id) => document.getElementById(id)?.addEventListener('click', openKakao));

  // 10. Reservation Form Validation & Submit
  const resDate = document.getElementById('resDate');
  const todayStr = new Date().toISOString().split('T')[0];
  if (resDate) resDate.min = todayStr;

  const resPhone = document.getElementById('resPhone');
  resPhone?.addEventListener('input', (e) => {
    const d = e.target.value.replace(/\D/g, '').slice(0, 11);
    if (d.length < 4) e.target.value = d;
    else if (d.length < 8) e.target.value = `${d.slice(0, 3)}-${d.slice(3)}`;
    else e.target.value = `${d.slice(0, 3)}-${d.slice(3, 7)}-${d.slice(7)}`;
  });

  document.getElementById('reservationForm')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = document.getElementById('resName')?.value.trim();
    const phone = resPhone?.value.trim() || '';
    const phoneDigits = phone.replace(/\D/g, '');
    const dateVal = resDate?.value || '';
    const agree = document.getElementById('resAgree')?.checked;

    if (!name) { showToast('성함을 입력해 주세요.'); return; }
    if (phoneDigits.length < 9 || phoneDigits.length > 11) {
      showToast('올바른 연락처(9~11자리 숫자)를 입력해 주세요.');
      resPhone?.focus();
      return;
    }
    if (dateVal && dateVal < todayStr) {
      showToast('희망 방문일은 오늘 이후 날짜를 선택해 주세요.');
      resDate?.focus();
      return;
    }
    if (!agree) { showToast('개인정보 수집 및 이용에 동의해 주세요.'); return; }

    const payload = {
      name,
      phone,
      program: resProgram?.value || '',
      date: dateVal,
      memo: document.getElementById('resMemo')?.value.trim() || ''
    };

    try {
      if (isLocal && window.location.protocol !== 'file:') {
        const resp = await fetch('/api/reservation', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
        const data = await resp.json().catch(() => ({}));
        if (!resp.ok) {
          showToast(data.error || '예약 접수 중 오류가 발생했습니다.');
          return;
        }
      }
      showToast(`${name}님, 진료 예약 신청이 정상 접수되었습니다.`);
      e.target.reset();
    } catch (_) {
      showToast(`${name}님, 예약 접수 확인이 완료되었습니다. (정적 데모 모드)`);
      e.target.reset();
    }
  });

  // 11. Language Switch (KR / EN Full Key Coverage + html lang sync)
  const I18N = {
    ko: {
      nav_diag: '30초 자가진단', nav_centers: '진료센터', nav_digital: '디지털·멸균', nav_doctor: '의료진', nav_location: '오시는 길', nav_fee: '비급여 안내', nav_reserve: '진료 예약',
      hero_title: '오차와 통증 부담을 줄인<br /><span class="accent-text">3D 네비게이션 임플란트</span> 중점 치과',
      hero_desc: '고난도 뼈이식·상악동 거상술부터 최소 절개 디지털 식립까지, 3D CT 컴퓨터 모의수술과 1인 1기구 멸균 시스템으로 안전하고 오래 쓰는 임플란트를 설계합니다.',
      hero_cta_diag: '30초 구강 자가진단', hero_cta_res: '진료·상담 예약하기',
      kpi_1: '통합치의학과 전문의 경력', kpi_2: '정품 픽스처 · 인증서 발급', kpi_3: '사후 정기 리콜 케어',
      hero_float_title: '3D CT 모의수술 · 맞춤형 가이드 식립', hero_float_sub: '화·목 야간진료 20:30 · 강남역 5번 출구 도보 3분',
      diag_title: '30초 내 치아 상태 자가진단', diag_sub: '현재 증상, 우선 가치, 희망 일정을 선택하시면 맞춤 진료 방향과 예약 안내를 바로 구성해 드립니다.',
      centers_title: '임플란트 중점 · 4대 정밀 진료 센터', centers_sub: '3D 네비게이션 임플란트를 중심으로, 심미·교정·자연치아 보존까지 통합 진료 시스템을 운영합니다.',
      digital_title: '감에 의존하지 않는<br />데이터 기반 디지털 진료',
      faq_title: '자주 묻는 질문', loc_title: '오시는 길 및 진료시간', res_title: '온라인 진료 · 상담 예약', res_submit: '진료 예약 신청하기'
    },
    en: {
      nav_diag: '30s Check', nav_centers: 'Centers', nav_digital: 'Digital & Sterile', nav_doctor: 'Dentist', nav_location: 'Location', nav_fee: 'Fee Guide', nav_reserve: 'Book Now',
      hero_title: 'Precision-Driven<br /><span class="accent-text">3D Navigation Implant</span> Dental Center',
      hero_desc: 'From complex bone grafting to minimally invasive 3D guided placement, we combine 3D CBCT simulation with a strict 1-patient-1-instrument sterilization protocol.',
      hero_cta_diag: '30s Dental Check', hero_cta_res: 'Book Consultation',
      kpi_1: 'Board-Certified Specialist', kpi_2: 'Verified Authentic Fixtures', kpi_3: 'Structured Recall Care',
      hero_float_title: '3D CT Simulation · Custom Surgical Guide', hero_float_sub: 'Tue/Thu Night Care 20:30 · Gangnam Stn. Exit 5',
      diag_title: '30-Second Dental Checkup', diag_sub: 'Select your concern, priority, and preferred schedule for a tailored consultation plan.',
      centers_title: 'Implant Focus · 4 Specialized Centers', centers_sub: 'Comprehensive digital care centered on 3D navigation implants, esthetics, aligners, and preservation.',
      digital_title: 'Data-Driven<br />3D Digital Dentistry',
      faq_title: 'Frequently Asked Questions', loc_title: 'Location & Clinic Hours', res_title: 'Online Reservation', res_submit: 'Submit Reservation'
    }
  };
  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const lang = btn.dataset.lang;
      document.documentElement.lang = lang;
      document.querySelectorAll('.lang-btn').forEach((b) => b.classList.toggle('active', b === btn));
      document.querySelectorAll('[data-i18n]').forEach((el) => {
        const val = I18N[lang]?.[el.dataset.i18n];
        if (val) el.innerHTML = val;
      });
    });
  });

  // 12. Local Command Dock (Validation, Reset Sync, Handoff Persistence)
  const commandDock = document.getElementById('commandDock');
  document.getElementById('openDockBtn')?.addEventListener('click', () => commandDock?.classList.toggle('open'));
  document.getElementById('closeDockBtn')?.addEventListener('click', () => commandDock?.classList.remove('open'));
  document.querySelectorAll('.cd-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.cd-tab').forEach((t) => {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');
      const target = tab.dataset.tab;
      document.querySelectorAll('.cd-pane').forEach((p) => p.classList.remove('active'));
      document.getElementById(`cdPane${target.charAt(0).toUpperCase() + target.slice(1)}`)?.classList.add('active');
    });
  });

  const STORAGE_KEY = 'dental_custom_v2';
  const DEFAULTS = {
    brandKo: '아르떼 덴탈 클리닉',
    brandEn: 'ARTE DENTAL CLINIC',
    phone: '02-558-0000',
    director: '강도현',
    bizNo: '000-00-00000',
    address: '서울특별시 서초구 강남대로 385, 아르떼 메디컬 빌딩 5F',
    kakaoUrl: '',
    accent: '#0E7490',
    navy: '#162538'
  };
  let selectedTheme = { accent: DEFAULTS.accent, navy: DEFAULTS.navy };
  const isHex = (c) => /^#[0-9A-Fa-f]{6}$/.test(c || '');

  function syncEditorFields(cfg) {
    document.getElementById('editBrandKo').value = cfg.brandKo;
    document.getElementById('editBrandEn').value = cfg.brandEn;
    document.getElementById('editPhone').value = cfg.phone;
    document.getElementById('editDirector').value = cfg.director;
    document.getElementById('editBizNo').value = cfg.bizNo;
    document.getElementById('editAddress').value = cfg.address;
    document.getElementById('editKakaoUrl').value = cfg.kakaoUrl || '';
    document.querySelectorAll('.swatch').forEach((sw) => {
      sw.classList.toggle('active', sw.dataset.accent?.toLowerCase() === cfg.accent?.toLowerCase());
    });
  }

  function applyCustom(cfg) {
    const safePhone = String(cfg.phone || DEFAULTS.phone).replace(/[^0-9+\-() ]/g, '');
    document.getElementById('brandKo').textContent = cfg.brandKo;
    document.getElementById('brandEn').textContent = cfg.brandEn;
    document.getElementById('footerBrand').textContent = `${cfg.brandKo} · ${cfg.brandEn}`;
    document.getElementById('directorName').textContent = cfg.director;
    document.getElementById('footerDirector').textContent = cfg.director;
    document.getElementById('footerBizNo').textContent = cfg.bizNo;
    document.getElementById('clinicAddress').textContent = cfg.address;
    document.getElementById('footerAddress').textContent = cfg.address;
    document.getElementById('footerPhone').textContent = safePhone;
    document.getElementById('headerPhone').textContent = safePhone;
    document.getElementById('headerPhone').href = `tel:${safePhone}`;
    document.getElementById('locPhoneBtn').textContent = `📞 ${safePhone}`;
    document.getElementById('locPhoneBtn').href = `tel:${safePhone}`;
    document.getElementById('mbbTelBtn').href = `tel:${safePhone}`;
    activeKakaoUrl = cfg.kakaoUrl || '';
    if (isHex(cfg.accent)) document.documentElement.style.setProperty('--accent', cfg.accent);
    if (isHex(cfg.navy)) document.documentElement.style.setProperty('--navy', cfg.navy);
  }

  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
    if (saved) {
      const merged = { ...DEFAULTS, ...saved };
      selectedTheme = { accent: isHex(merged.accent) ? merged.accent : DEFAULTS.accent, navy: isHex(merged.navy) ? merged.navy : DEFAULTS.navy };
      applyCustom(merged);
      syncEditorFields(merged);
    }
  } catch (_) {}

  document.querySelectorAll('.swatch').forEach((sw) => {
    sw.addEventListener('click', () => {
      document.querySelectorAll('.swatch').forEach((s) => s.classList.remove('active'));
      sw.classList.add('active');
      selectedTheme = { accent: sw.dataset.accent, navy: sw.dataset.navy };
    });
  });

  document.getElementById('saveCustomBtn')?.addEventListener('click', () => {
    const cfg = {
      brandKo: document.getElementById('editBrandKo').value.trim() || DEFAULTS.brandKo,
      brandEn: document.getElementById('editBrandEn').value.trim() || DEFAULTS.brandEn,
      phone: document.getElementById('editPhone').value.trim() || DEFAULTS.phone,
      director: document.getElementById('editDirector').value.trim() || DEFAULTS.director,
      bizNo: document.getElementById('editBizNo').value.trim() || DEFAULTS.bizNo,
      address: document.getElementById('editAddress').value.trim() || DEFAULTS.address,
      kakaoUrl: document.getElementById('editKakaoUrl').value.trim(),
      accent: selectedTheme.accent,
      navy: selectedTheme.navy
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cfg));
    applyCustom(cfg);
    showToast('2호 샘플 커스텀 설정이 적용·저장되었습니다.');
  });

  document.getElementById('resetCustomBtn')?.addEventListener('click', () => {
    localStorage.removeItem(STORAGE_KEY);
    selectedTheme = { accent: DEFAULTS.accent, navy: DEFAULTS.navy };
    applyCustom(DEFAULTS);
    syncEditorFields(DEFAULTS);
    showToast('기본값으로 복원되었습니다.');
  });

  // Handoff checklist persistence
  const HANDOFF_KEY = 'dental_handoff_chk_v1';
  const handoffBoxes = document.querySelectorAll('.handoff-chk');
  try {
    const savedChecks = JSON.parse(localStorage.getItem(HANDOFF_KEY) || '[]');
    handoffBoxes.forEach((chk, idx) => { chk.checked = Boolean(savedChecks[idx]); });
  } catch (_) {}
  handoffBoxes.forEach((chk) => {
    chk.addEventListener('change', () => {
      localStorage.setItem(HANDOFF_KEY, JSON.stringify(Array.from(handoffBoxes).map((c) => c.checked)));
    });
  });
});
