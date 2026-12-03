document.addEventListener('DOMContentLoaded', () => {
  const isLocal = ['localhost', '127.0.0.1', ''].includes(window.location.hostname)
    || window.location.protocol === 'file:'
    || /^192\.168\.|^10\.|^172\.(1[6-9]|2\d|3[0-1])\./.test(window.location.hostname);
  if (isLocal) document.body.classList.add('is-local');

  let currentLang = 'ko';
  const t = (ko, en) => (currentLang === 'en' ? en : ko);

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

  // Ribbon, Header & Mobile Drawer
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

  // Accessible Modal System (Focus Trap & Restore)
  const clinicModal = document.getElementById('clinicModal');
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
    el.querySelector('.modal-close, button, input, a')?.focus();
  }

  function closeAllModals() {
    [clinicModal, feeModal, privacyModal].forEach((m) => {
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
    if (e.key === 'Escape' && activeModal) { closeAllModals(); return; }
    if (e.key === 'Tab' && activeModal) {
      const focusables = Array.from(activeModal.querySelectorAll('button:not([disabled]), input:not([disabled]), a[href], select, textarea'));
      if (!focusables.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  document.getElementById('clinicModalCloseBtn')?.addEventListener('click', closeAllModals);
  document.getElementById('feeCloseBtn')?.addEventListener('click', closeAllModals);
  document.getElementById('privacyCloseBtn')?.addEventListener('click', closeAllModals);
  [clinicModal, feeModal, privacyModal].forEach((m) => {
    m?.addEventListener('click', (e) => { if (e.target === m) closeAllModals(); });
  });
  ['openPrivacyModalBtn', 'openPrivacyFooterBtn'].forEach((id) => {
    document.getElementById(id)?.addEventListener('click', () => openModal(privacyModal));
  });

  // Clinics Data (KR / EN)
  const CLINICS_DATA = {
    ko: [
      {
        id: 'spine',
        tag: 'CLINIC 01 · SPINE',
        title: '비수술 척추 · 신경 통증 클리닉',
        desc: 'C-arm 실시간 영상 투시 장치를 활용해 염증이 있는 신경 주변에 정밀 약물 치료를 시행합니다.',
        bullets: ['목·허리 디스크 및 척추관 협착증 비수술 접근', '시술 시간 10~15분 내외, 당일 일상 복귀 가능', '초음파·X-ray 병행으로 정확한 병변 확인'],
        programValue: '비수술 척추 클리닉 (C-arm/신경치료)'
      },
      {
        id: 'manual',
        tag: 'CLINIC 02 · MANUAL REHAB',
        title: '1:1 도수 · 체형 운동재활 센터',
        desc: '국가면허 물리치료사가 1인 전담실에서 근막 이완, 관절 가동술, 코어 운동을 진행합니다.',
        bullets: ['거북목·라운드숄더·골반 불균형 교정', '통증 재발 방지를 위한 맞춤 생활 운동 코칭', '프라이빗 1인 치료실 운영'],
        programValue: '1:1 도수 · 운동재활 센터'
      },
      {
        id: 'joint',
        tag: 'CLINIC 03 · JOINT & ESWT',
        title: '관절 · 체외충격파(ESWT) 클리닉',
        desc: '어깨 석회·테니스 엘보·족저근막염 등 만성 힘줄·인대 통증에 충격파 및 프롤로 치료를 적용합니다.',
        bullets: ['집중형·방사형 체외충격파 맞춤 적용', '초음파 유도 인대 강화 주사(프롤로)', '무릎 연골·발목 염좌 단계별 보존 케어'],
        programValue: '관절 · 체외충격파(ESWT) 클리닉'
      },
      {
        id: 'traffic',
        tag: 'CLINIC 04 · SPORTS & ACCIDENT',
        title: '스포츠 손상 · 교통사고 후유증',
        desc: '운동 중 발생한 급성 염좌나 교통사고 후 나타나는 지연성 목·허리 통증을 체계적으로 관리합니다.',
        bullets: ['자동차보험 진료비 지불보증 절차 안내', '야간·토요일 집중 물리/도수치료', '단계별 스포츠 복귀 재활 프로그램'],
        programValue: '스포츠 손상 · 교통사고 클리닉'
      }
    ],
    en: [
      {
        id: 'spine',
        tag: 'CLINIC 01 · SPINE',
        title: 'Non-Surgical Spine & Nerve Pain Clinic',
        desc: 'Using real-time C-arm fluoroscopy, we deliver targeted medication around inflamed nerve roots.',
        bullets: ['Non-surgical care for cervical/lumbar disc & stenosis', 'Brief 10–15 min procedure with same-day return', 'Combined X-ray & musculoskeletal ultrasound diagnostics'],
        programValue: '비수술 척추 클리닉 (C-arm/신경치료)'
      },
      {
        id: 'manual',
        tag: 'CLINIC 02 · MANUAL REHAB',
        title: '1:1 Manual & Exercise Rehab Center',
        desc: 'Licensed physical therapists perform myofascial release, joint mobilization, and core training in private suites.',
        bullets: ['Forward-head, rounded-shoulder & pelvic alignment', 'Personalized home exercise coaching to prevent relapse', 'Dedicated private 1-on-1 treatment rooms'],
        programValue: '1:1 도수 · 운동재활 센터'
      },
      {
        id: 'joint',
        tag: 'CLINIC 03 · JOINT & ESWT',
        title: 'Joint & Shockwave (ESWT) Clinic',
        desc: 'Focused/radial shockwave therapy and ultrasound-guided prolotherapy for tendon and joint pain.',
        bullets: ['Calcific tendinitis, tennis elbow & plantar fasciitis', 'Ultrasound-guided ligament regenerative injection', 'Conservative care for knee cartilage & ankle sprains'],
        programValue: '관절 · 체외충격파(ESWT) 클리닉'
      },
      {
        id: 'traffic',
        tag: 'CLINIC 04 · SPORTS & ACCIDENT',
        title: 'Sports Injury & Auto Accident Recovery',
        desc: 'Structured recovery for acute athletic sprains and delayed whiplash or back pain after traffic accidents.',
        bullets: ['Auto insurance billing guidance available', 'Evening & Saturday physical/manual therapy', 'Step-by-step return-to-sport rehabilitation'],
        programValue: '스포츠 손상 · 교통사고 클리닉'
      }
    ]
  };

  const signatureCard = document.getElementById('signatureClinicCard');
  const clinicsGrid = document.getElementById('clinicsGrid');
  const getClinics = () => CLINICS_DATA[currentLang] || CLINICS_DATA.ko;

  function openClinicDetail(item) {
    if (!item) return;
    document.getElementById('clinicModalEyebrow').textContent = item.tag;
    document.getElementById('clinicModalTitle').textContent = item.title;
    document.getElementById('clinicModalDesc').textContent = item.desc;
    document.getElementById('clinicModalPoints').innerHTML = item.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join('');
    const bookBtn = document.getElementById('clinicModalBookBtn');
    bookBtn.onclick = () => {
      closeAllModals();
      if (resProgram) resProgram.value = item.programValue;
      document.getElementById('reservation')?.scrollIntoView({ behavior: 'smooth' });
      showToast(t(`"${item.title}" 항목이 예약 폼에 선택되었습니다.`, `"${item.title}" selected in the reservation form.`));
    };
    openModal(clinicModal);
  }

  function renderClinics() {
    const clinics = getClinics();
    const sig = clinics[0];
    if (signatureCard && sig) {
      signatureCard.innerHTML = `
        <div>
          <span class="sig-badge">${t('★ SIGNATURE CARE · 비수술 척추·도수 통합', '★ SIGNATURE CARE · NON-SURGICAL SPINE & MANUAL')}</span>
          <h3>${escapeHtml(sig.title)}</h3>
          <p>${escapeHtml(sig.desc)}</p>
          <div class="sig-actions">
            <button type="button" class="btn btn-primary btn-sm" id="sigBookBtn">${t('비수술 척추 상담 예약 →', 'Book Spine Consultation →')}</button>
            <button type="button" class="btn btn-outline btn-sm" id="sigDetailBtn">${t('상세 안내 보기', 'View Details')}</button>
          </div>
        </div>
        <div class="sig-pillars">
          <div class="sig-pillar">
            <strong>${t('01. 정밀 영상 원인 진단', '01. Precision Imaging')}</strong>
            <span>${t('X-ray · 근골격 초음파로 병변 위치와 염증 정도를 정확히 확인', 'X-ray & ultrasound pinpoint inflammation before treatment')}</span>
          </div>
          <div class="sig-pillar">
            <strong>${t('02. C-arm 신경 차단 · 주사', '02. C-arm Guided Injection')}</strong>
            <span>${t('실시간 투시 영상으로 약물 도달 부위를 확인하며 안전하게 시술', 'Real-time fluoroscopy verifies exact placement')}</span>
          </div>
          <div class="sig-pillar">
            <strong>${t('03. 1:1 도수 · 재활 연계', '03. 1:1 Manual Rehab')}</strong>
            <span>${t('통증 완화 후 재발 방지를 위한 근력·자세 교정까지 원스톱 진행', 'Post-pain alignment and core strengthening to prevent relapse')}</span>
          </div>
        </div>
      `;
      document.getElementById('sigDetailBtn')?.addEventListener('click', () => openClinicDetail(sig));
      document.getElementById('sigBookBtn')?.addEventListener('click', () => {
        if (resProgram) resProgram.value = sig.programValue;
        document.getElementById('reservation')?.scrollIntoView({ behavior: 'smooth' });
        showToast(t('비수술 척추 클리닉이 예약 폼에 선택되었습니다.', 'Non-Surgical Spine Clinic selected.'));
      });
    }

    if (clinicsGrid) {
      clinicsGrid.innerHTML = clinics.slice(1).map((c) => `
        <article class="clinic-card">
          <div>
            <span class="clinic-tag">${escapeHtml(c.tag)}</span>
            <h3>${escapeHtml(c.title)}</h3>
            <p>${escapeHtml(c.desc)}</p>
            <ul class="clinic-bullets">${c.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join('')}</ul>
          </div>
          <button type="button" class="btn btn-outline btn-sm clinic-detail-btn" data-id="${c.id}">${t('자세히 보기 →', 'Learn More →')}</button>
        </article>
      `).join('');
      clinicsGrid.querySelectorAll('.clinic-detail-btn').forEach((btn) => {
        btn.addEventListener('click', () => openClinicDetail(getClinics().find((x) => x.id === btn.dataset.id)));
      });
    }
  }
  renderClinics();

  // 30s Pain Check Wizard
  const wizState = { step: 1, part: '', symptom: '', timing: '' };
  const wizPrevBtn = document.getElementById('wizPrevBtn');
  const wizResetBtn = document.getElementById('wizResetBtn');

  const WIZ_DATA = {
    ko: {
      map: {
        neck: { title: '목·어깨 비수술 통증 + 1:1 도수재활', prog: '1:1 도수 · 운동재활 센터', desc: '근골격 초음파로 회전근개·경추 주변 상태를 확인한 뒤 맞춤 도수치료 및 충격파를 안내합니다.' },
        back: { title: '척추·골반 비수술 정밀 진단 클리닉', prog: '비수술 척추 클리닉 (C-arm/신경치료)', desc: 'C-arm 영상 진단 및 신경 주변 염증 완화 치료와 코어 안정화 재활을 단계적으로 설계합니다.' },
        knee: { title: '관절 · 체외충격파(ESWT) 집중 케어', prog: '관절 · 체외충격파(ESWT) 클리닉', desc: '연골·힘줄 상태 확인 후 체외충격파(ESWT) 및 인대 강화 주사 치료를 상담해 드립니다.' },
        arm: { title: '팔꿈치·손목 힘줄 & 스포츠 재활', prog: '스포츠 손상 · 교통사고 클리닉', desc: '과사용으로 인한 힘줄 염증에 충격파 치료와 기능적 재활 운동을 병행합니다.' }
      },
      symptom: { acute: '급성 통증 완화', chronic: '만성 결림·근막 이완', numb: '저림·신경 증상 확인', posture: '체형 불균형·재활' },
      timing: { today: '금주 내 빠른 진료', night: '화·목 야간진료(18:30~20:30)', weekend: '토요일 진료(09:00~14:00)', info: '비급여 수가 먼저 확인' }
    },
    en: {
      map: {
        neck: { title: 'Neck & Shoulder Non-Surgical + 1:1 Manual Care', prog: '1:1 도수 · 운동재활 센터', desc: 'Ultrasound check of rotator cuff & cervical spine followed by tailored manual therapy and ESWT.' },
        back: { title: 'Spine & Pelvis Non-Surgical Evaluation', prog: '비수술 척추 클리닉 (C-arm/신경치료)', desc: 'Targeted C-arm inflammation relief combined with progressive core stabilization rehab.' },
        knee: { title: 'Joint & Shockwave (ESWT) Focus Care', prog: '관절 · 체외충격파(ESWT) 클리닉', desc: 'Cartilage & tendon assessment followed by shockwave therapy or regenerative injection.' },
        arm: { title: 'Tendonitis & Sports Rehab Clinic', prog: '스포츠 손상 · 교통사고 클리닉', desc: 'Shockwave therapy and functional rehab for overuse tendon pain and sprains.' }
      },
      symptom: { acute: 'Acute Pain Relief', chronic: 'Chronic Stiffness Release', numb: 'Nerve Tingling Check', posture: 'Posture & Alignment Rehab' },
      timing: { today: 'Fast Visit This Week', night: 'Tue/Thu Night Care (18:30–20:30)', weekend: 'Saturday Care (09:00–14:00)', info: 'Check Fees First' }
    }
  };

  function renderWizardResult() {
    const wd = WIZ_DATA[currentLang] || WIZ_DATA.ko;
    const rec = wd.map[wizState.part] || wd.map.back;
    const sLabel = wd.symptom[wizState.symptom] || '';
    const tLabel = wd.timing[wizState.timing] || '';
    const box = document.getElementById('wizardResultBox');
    if (!box) return;
    box.innerHTML = `
      <h4>${t('추천 클리닉', 'Recommended Care')}: ${escapeHtml(rec.title)}</h4>
      <p>${escapeHtml(rec.desc)}</p>
      <div class="wiz-summary-chips">
        ${sLabel ? `<span class="wiz-chip">${t('증상 양상', 'Symptom')}: ${escapeHtml(sLabel)}</span>` : ''}
        ${tLabel ? `<span class="wiz-chip">${t('희망 일정', 'Schedule')}: ${escapeHtml(tLabel)}</span>` : ''}
      </div>
      <div style="display:flex;flex-wrap:wrap;gap:10px;">
        <button type="button" class="btn btn-primary" id="applyWizardBtn">${t('이 결과로 바로 예약하기 →', 'Book With This Result →')}</button>
        ${wizState.timing === 'info' ? `<button type="button" class="btn btn-outline" id="wizOpenFeeBtn">${t('비급여 수가표 확인하기', 'View Non-Covered Fees')}</button>` : ''}
      </div>
    `;
    document.getElementById('applyWizardBtn')?.addEventListener('click', () => {
      if (resProgram) resProgram.value = rec.prog;
      const memo = document.getElementById('resMemo');
      if (memo) memo.value = t(`[통증체크] ${rec.title} / 증상: ${sLabel} / 희망일정: ${tLabel}`, `[PainCheck] ${rec.title} / Symptom: ${sLabel} / Schedule: ${tLabel}`);
      document.getElementById('reservation')?.scrollIntoView({ behavior: 'smooth' });
      showToast(t('통증 체크 결과가 예약 폼에 자동 입력되었습니다.', 'Pain check result applied to the form.'));
    });
    document.getElementById('wizOpenFeeBtn')?.addEventListener('click', () => openFeeModal());
  }

  function updateWizardView(step) {
    wizState.step = step;
    document.querySelectorAll('.wizard-pane').forEach((p) => p.classList.toggle('active', String(p.dataset.step) === String(step)));
    document.querySelectorAll('.wizard-step-pill').forEach((pill) => {
      const idx = Number(pill.dataset.stepInd);
      pill.classList.remove('active', 'done');
      if (step === 'result' || idx < Number(step)) pill.classList.add('done');
      else if (idx === Number(step)) pill.classList.add('active');
    });
    if (wizPrevBtn) wizPrevBtn.style.visibility = (step === 2 || step === 3 || step === 'result') ? 'visible' : 'hidden';
  }

  document.querySelectorAll('.wiz-opt').forEach((btn) => {
    btn.addEventListener('click', () => {
      const { key, val } = btn.dataset;
      wizState[key] = val;
      btn.closest('.wizard-options')?.querySelectorAll('.wiz-opt').forEach((b) => b.classList.remove('selected'));
      btn.classList.add('selected');
      if (key === 'part') updateWizardView(2);
      else if (key === 'symptom') updateWizardView(3);
      else if (key === 'timing') { renderWizardResult(); updateWizardView('result'); }
    });
  });

  wizPrevBtn?.addEventListener('click', () => {
    if (wizState.step === 'result') updateWizardView(3);
    else if (wizState.step === 3) updateWizardView(2);
    else if (wizState.step === 2) updateWizardView(1);
  });
  wizResetBtn?.addEventListener('click', () => {
    wizState.part = ''; wizState.symptom = ''; wizState.timing = '';
    document.querySelectorAll('.wiz-opt').forEach((b) => b.classList.remove('selected'));
    updateWizardView(1);
  });

  // FAQ
  const FAQS_DATA = {
    ko: [
      { q: '도수치료는 실손의료보험 적용이 가능한가요?', a: '전문의 진료 후 치료 목적이 인정되어 처방되는 도수치료·체외충격파 등은 가입하신 실손보험 약관 및 세대별 기준에 따라 보장 여부가 달라질 수 있으므로 보험사 확인 후 진행하실 수 있습니다.' },
      { q: '디스크 진단을 받았는데 꼭 수술을 해야 하나요?', a: '대부분의 척추·관절 통증은 신경 압박을 줄이는 비수술 주사 치료, 물리치료, 도수·운동재활로 호전을 기대할 수 있으며, 근력 저하나 마비 등 수술이 꼭 필요한 경우에만 신중히 안내합니다.' },
      { q: '화·목 야간진료나 토요일에도 도수치료가 가능한가요?', a: '네, 화요일과 목요일은 오후 8시 30분까지 야간진료를 운영하며 토요일도 오후 2시까지 점심시간 없이 도수·충격파 치료가 가능합니다.' },
      { q: '초진 시 예약 없이 방문해도 되나요?', a: '당일 방문도 가능하지만, X-ray·초음파 검진 및 1:1 도수치료 대기 시간을 줄이기 위해 온라인 또는 전화 예약을 권장드립니다.' }
    ],
    en: [
      { q: 'Is manual therapy covered by private health insurance?', a: 'Coverage for manual therapy and ESWT prescribed by a specialist depends on your individual private insurance policy terms; we provide all required medical receipts.' },
      { q: 'I was diagnosed with a herniated disc. Do I need surgery?', a: 'Most spine and joint pain responds well to non-surgical injections, physical therapy, and 1:1 rehab. Surgery is only discussed when neurological deficits require it.' },
      { q: 'Are manual therapy sessions available on Tue/Thu evenings or Saturdays?', a: 'Yes. We operate until 20:30 on Tuesdays and Thursdays, and until 14:00 on Saturdays without a lunch break.' },
      { q: 'Do I need an appointment for my first visit?', a: 'Walk-ins are welcome, though booking online or by phone is recommended to minimize wait times for X-ray, ultrasound, and 1:1 manual therapy.' }
    ]
  };
  const faqList = document.getElementById('faqList');
  function renderFaqs() {
    if (!faqList) return;
    const list = FAQS_DATA[currentLang] || FAQS_DATA.ko;
    faqList.innerHTML = list.map((f, idx) => `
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
  renderFaqs();

  // Fee Modal
  const FEES_DATA = {
    ko: [
      { cat: 'manual', catLabel: '도수·운동재활', name: '1:1 맞춤 도수치료 (30분 / 50분)', unit: '1회', price: '90,000 / 150,000', note: '전문의 처방 후 진행' },
      { cat: 'manual', catLabel: '도수·운동재활', name: '체형 교정 · 슬링 운동재활 (40분)', unit: '1회', price: '110,000', note: '1인 전담실 운영' },
      { cat: 'eswt', catLabel: '체외충격파', name: '방사형 체외충격파 (ESWT)', unit: '1부위', price: '60,000 ~ 80,000', note: '만성 근육·근막 통증' },
      { cat: 'eswt', catLabel: '체외충격파', name: '집중형 체외충격파 (ESWT)', unit: '1부위', price: '90,000 ~ 120,000', note: '석회성 건염·힘줄 병변' },
      { cat: 'injection', catLabel: '비급여 주사', name: '초음파 유도 인대강화주사 (프롤로)', unit: '1부위', price: '80,000 ~ 150,000', note: '부위·용량에 따라 상이' },
      { cat: 'injection', catLabel: '비급여 주사', name: '히알루론산 관절강 내 주사 (비급여 시)', unit: '1회', price: '80,000 ~ 180,000', note: '제제별 상이' },
      { cat: 'cert', catLabel: '제증명', name: '일반 진단서 / 상해 진단서 / 소견서', unit: '1통', price: '20,000 / 100,000 / 10,000', note: '의료법 제45조의3 기준' },
      { cat: 'cert', catLabel: '제증명', name: '진료확인서 / 영상(CD) 복사', unit: '1통', price: '3,000 / 10,000', note: '신분증 지참' }
    ],
    en: [
      { cat: 'manual', catLabel: 'Manual Rehab', name: '1:1 Personalized Manual Therapy (30 / 50 min)', unit: 'Session', price: '90,000 / 150,000', note: 'Physician-prescribed' },
      { cat: 'manual', catLabel: 'Manual Rehab', name: 'Posture & Sling Exercise Rehab (40 min)', unit: 'Session', price: '110,000', note: 'Private 1:1 suite' },
      { cat: 'eswt', catLabel: 'Shockwave', name: 'Radial Shockwave Therapy (ESWT)', unit: 'Per Area', price: '60,000 ~ 80,000', note: 'Myofascial & muscle pain' },
      { cat: 'eswt', catLabel: 'Shockwave', name: 'Focused Shockwave Therapy (ESWT)', unit: 'Per Area', price: '90,000 ~ 120,000', note: 'Calcific tendonitis & tendons' },
      { cat: 'injection', catLabel: 'Injections', name: 'Ultrasound-Guided Prolotherapy', unit: 'Per Area', price: '80,000 ~ 150,000', note: 'Varies by site & dosage' },
      { cat: 'injection', catLabel: 'Injections', name: 'Intra-Articular Hyaluronic Acid (Non-Covered)', unit: 'Session', price: '80,000 ~ 180,000', note: 'Varies by product' },
      { cat: 'cert', catLabel: 'Certificates', name: 'General / Injury Medical Cert / Referral', unit: 'Copy', price: '20,000 / 100,000 / 10,000', note: 'Medical Law Art. 45-3' },
      { cat: 'cert', catLabel: 'Certificates', name: 'Treatment Confirmation / Imaging CD', unit: 'Copy', price: '3,000 / 10,000', note: 'ID required' }
    ]
  };
  let activeFeeCat = 'all';
  const feeBody = document.getElementById('feeTableBody');
  const feeSearch = document.getElementById('feeSearchInput');

  function renderFees() {
    if (!feeBody) return;
    const kw = (feeSearch?.value || '').trim().toLowerCase();
    const fees = FEES_DATA[currentLang] || FEES_DATA.ko;
    const list = fees.filter((f) => (activeFeeCat === 'all' || f.cat === activeFeeCat) && (!kw || [f.catLabel, f.name, f.unit, f.price, f.note].some((x) => x.toLowerCase().includes(kw))));
    feeBody.innerHTML = list.length
      ? list.map((f) => `<tr><td>${escapeHtml(f.catLabel)}</td><td>${escapeHtml(f.name)}</td><td>${escapeHtml(f.unit)}</td><td><strong>${escapeHtml(f.price)}</strong></td><td>${escapeHtml(f.note)}</td></tr>`).join('')
      : `<tr><td colspan="5" style="text-align:center;color:#64748B;">${t('검색 결과가 없습니다.', 'No matching results found.')}</td></tr>`;
  }

  function openFeeModal() {
    activeFeeCat = 'all';
    if (feeSearch) feeSearch.value = '';
    document.querySelectorAll('.fee-tab').forEach((tb) => {
      const isAll = tb.dataset.cat === 'all';
      tb.classList.toggle('active', isAll);
      tb.setAttribute('aria-selected', String(isAll));
    });
    renderFees();
    openModal(feeModal);
  }
  ['openFeeModalBtn', 'openFeeHeaderBtn', 'openFeeDrawerBtn'].forEach((id) => document.getElementById(id)?.addEventListener('click', openFeeModal));
  document.querySelectorAll('.fee-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.fee-tab').forEach((tb) => { tb.classList.remove('active'); tb.setAttribute('aria-selected', 'false'); });
      tab.classList.add('active'); tab.setAttribute('aria-selected', 'true');
      activeFeeCat = tab.dataset.cat;
      renderFees();
    });
  });
  feeSearch?.addEventListener('input', renderFees);

  // Copy Address, Kakao & Reservation Form
  document.getElementById('copyAddrBtn')?.addEventListener('click', async () => {
    const addr = document.getElementById('clinicAddress')?.textContent || '';
    try { await navigator.clipboard.writeText(addr); } catch (_) {}
    showToast(t('병원 주소가 클립보드에 복사되었습니다.', 'Clinic address copied to clipboard.'));
  });
  let activeKakaoUrl = '';
  const openKakao = () => {
    if (activeKakaoUrl && /^https?:\/\//i.test(activeKakaoUrl)) { window.open(activeKakaoUrl, '_blank', 'noopener'); return; }
    showToast(t('데모 샘플입니다. 실제 납품 시 병원 카카오톡 채널 URL이 연결됩니다.', 'Demo sample: KakaoTalk channel URL connects on launch.'));
  };
  ['kakaoConsultBtn', 'mbbKakaoBtn'].forEach((id) => document.getElementById(id)?.addEventListener('click', openKakao));

  const resDate = document.getElementById('resDate');
  const nowLocal = new Date();
  const todayStr = `${nowLocal.getFullYear()}-${String(nowLocal.getMonth() + 1).padStart(2, '0')}-${String(nowLocal.getDate()).padStart(2, '0')}`;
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

    if (!name) { showToast(t('성함을 입력해 주세요.', 'Please enter your name.')); return; }
    if (phoneDigits.length < 9 || phoneDigits.length > 11) { showToast(t('올바른 연락처(9~11자리 숫자)를 입력해 주세요.', 'Please enter a valid phone number (9–11 digits).')); resPhone?.focus(); return; }
    if (dateVal && dateVal < todayStr) { showToast(t('희망 방문일은 오늘 이후 날짜를 선택해 주세요.', 'Please select today or a future date.')); resDate?.focus(); return; }
    if (!agree) { showToast(t('개인정보 수집 및 이용에 동의해 주세요.', 'Please agree to the privacy policy.')); return; }

    const payload = { name, phone, program: resProgram?.value || '', date: dateVal, memo: document.getElementById('resMemo')?.value.trim() || '' };
    try {
      if (isLocal && window.location.protocol !== 'file:') {
        const resp = await fetch('/api/reservation', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
        const data = await resp.json().catch(() => ({}));
        if (!resp.ok) { showToast(data.error || t('예약 접수 중 오류가 발생했습니다.', 'An error occurred.')); return; }
      }
      showToast(t(`${name}님, 진료 예약 신청이 정상 접수되었습니다.`, `Thank you, ${name}. Reservation request received.`));
      e.target.reset();
    } catch (_) {
      showToast(t(`${name}님, 예약 접수 확인이 완료되었습니다. (정적 데모 모드)`, `Thank you, ${name}. Reservation confirmed (Static Demo).`));
      e.target.reset();
    }
  });

  // Full KR / EN Language Switch
  const I18N_KO = {};
  document.querySelectorAll('[data-i18n]').forEach((el) => { I18N_KO[el.dataset.i18n] = el.innerHTML; });
  const I18N_EN = {
    demo_text: 'This is <strong>Orthopedic &amp; Pain Clinic Sample 03</strong>. Brand, clinics, and colors can be customized live.',
    nav_diag: 'Pain Check', nav_clinics: 'Clinics', nav_equip: 'Equipment', nav_doctor: 'Doctor', nav_location: 'Location', nav_fee: 'Fee Guide', nav_reserve: 'Book Now',
    hero_title: 'Before Rushing to Surgery,<br /><span class="accent-text">Non-Surgical Diagnostics &amp; Rehab</span><br />Come First',
    hero_desc: 'Combining orthopedic ultrasound & C-arm diagnostics with 1:1 manual therapy and ESWT to restore healthy movement.',
    hero_cta_diag: '30s Pain Check', hero_cta_res: 'Book Consultation',
    kpi1_val: 'Non-Surgical', kpi1_lbl: 'Root-Cause Imaging Care', kpi2_val: '1:1 Private', kpi2_lbl: 'Manual & Exercise Rehab', kpi3_val: 'Tue/Thu Night', kpi3_lbl: 'Open Until 20:30',
    hero_float_title: 'Non-Surgical Spine & Joint · 1:1 Manual Rehab', hero_float_sub: 'Jamsil Stn. Exit 8 (2 min) · 2-hr Free Parking',
    diag_title: '30-Second Pain Area Self-Check', diag_sub: 'Select your pain site, symptom pattern, and schedule for a tailored non-surgical care suggestion.',
    wiz_s1: '1. Pain Area', wiz_s2: '2. Symptoms', wiz_s3: '3. Schedule',
    wiz_q1: 'Which area is causing you discomfort or pain?',
    wiz_o1_1: '<strong>🧍 Neck · Shoulder · Scapula</strong><span>Tech neck, cervical disc, rotator cuff</span>',
    wiz_o1_2: '<strong>🦴 Lower Back · Pelvis</strong><span>Lumbar pain, disc, sciatica, pelvic imbalance</span>',
    wiz_o1_3: '<strong>🦵 Knee · Ankle · Foot</strong><span>Stair pain, cartilage, sprain, plantar fasciitis</span>',
    wiz_o1_4: '<strong>💪 Elbow · Wrist · Sports</strong><span>Tennis elbow, carpal tunnel, auto accident</span>',
    wiz_q2: 'How would you describe your symptoms?',
    wiz_o2_1: '<strong>⚡ Sudden Acute Pain</strong><span>Recent sprain or sharp movement-limiting pain</span>',
    wiz_o2_2: '<strong>🔄 Chronic Stiffness (3+ mo)</strong><span>Heavy, tight discomfort when sitting or waking</span>',
    wiz_o2_3: '<strong>🌀 Radiating Numbness</strong><span>Pulling or tingling down the arm or leg</span>',
    wiz_o2_4: '<strong>📐 Posture &amp; Rehab Care</strong><span>Pelvic/shoulder imbalance or sports recovery</span>',
    wiz_q3: 'When would you like to visit?',
    wiz_o3_1: '<strong>Fast Exam This Week</strong><span>Same-day X-ray/ultrasound & consultation</span>',
    wiz_o3_2: '<strong>Tue/Thu Night Care</strong><span>Evening care 18:30 – 20:30</span>',
    wiz_o3_3: '<strong>Saturday Morning Care</strong><span>09:00 – 14:00 (No lunch break)</span>',
    wiz_o3_4: '<strong>Check Fees First</strong><span>Review manual therapy & ESWT fees</span>',
    wiz_prev: '← Previous Step', wiz_reset: 'Start Over',
    clinics_title: '4 Non-Surgical Spine & Joint Clinics', clinics_sub: 'Integrated care from imaging diagnostics to targeted injections and 1:1 manual rehabilitation.',
    med_caution: '※ Nerve blocks, prolotherapy, manual therapy, and ESWT may cause temporary pain, bruising, bleeding, or infection depending on individual health; consult our specialist.',
    rehab_desc: 'Private 1-on-1 manual therapy suites with modern imaging and shockwave equipment.',
    equip_title: 'Visible Diagnostics for<br />Targeted Precision Care', equip_lead: 'Real-time C-arm fluoroscopy and high-resolution musculoskeletal ultrasound pinpoint the lesion before treatment.',
    equip_list: '<div class="equip-card"><span class="equip-num">01</span><div><h3>C-arm Real-Time Fluoroscopy</h3><p>Guides targeted anti-inflammatory injections around irritated spinal nerves.</p></div></div><div class="equip-card"><span class="equip-num">02</span><div><h3>Musculoskeletal Ultrasound</h3><p>Radiation-free real-time imaging of tendons, ligaments, and soft-tissue tears.</p></div></div><div class="equip-card"><span class="equip-num">03</span><div><h3>Focused &amp; Radial ESWT</h3><p>Non-invasive shockwave therapy for calcific tendonitis, elbow pain, and plantar fasciitis.</p></div></div><div class="equip-card"><span class="equip-num">04</span><div><h3>1:1 Manual &amp; Sling Rehab</h3><p>Licensed therapists guide myofascial release, joint mobilization, and core stabilization.</p></div></div>',
    doc_badge: 'Ministry-Certified Orthopedic Specialist', doc_title_suffix: 'Chief Surgeon',
    doc_role: 'Orthopedic Specialist · M.S. · Non-Surgical Spine & Joint',
    doc_quote: '“We never rush to surgery from an image alone. We evaluate your lifestyle and pursue every effective non-surgical and rehabilitation path first.”',
    doc_creds: '<li>Yonsei University College of Medicine · Severance Orthopedic Residency</li><li>Member, Korean Orthopaedic Association &amp; Spine Surgery Society</li><li>Member, Korean Musculoskeletal Ultrasound &amp; Pain Societies</li><li>Director of 1:1 Manual &amp; Exercise Rehabilitation Protocols</li>',
    proc_heading: '4-Step Recovery Process',
    proc_steps: '<div class="process-step"><span class="p-step-num">STEP 01</span><h4>Imaging Exam</h4><p>X-ray &amp; ultrasound evaluate bone, tendon, and nerve status.</p></div><div class="process-step"><span class="p-step-num">STEP 02</span><h4>Root-Cause Plan</h4><p>Clear explanation and tailored non-surgical treatment design.</p></div><div class="process-step"><span class="p-step-num">STEP 03</span><h4>Pain Relief</h4><p>Guided injection, ESWT, and physical therapy calm acute pain.</p></div><div class="process-step"><span class="p-step-num">STEP 04</span><h4>1:1 Rehab</h4><p>Posture manual therapy and exercise coaching prevent relapse.</p></div>',
    faq_title: 'Frequently Asked Questions', faq_sub: 'Key questions on manual therapy, injections, insurance, and visits.',
    loc_title: 'Location & Clinic Hours', loc_addr_lbl: 'CLINIC ADDRESS',
    loc_transit: '🚇 <strong>2 min walk from Jamsil Stn. Exit 8</strong> · 🚗 <strong>2-hr Free Parking</strong> · ♿ Wheelchair Accessible',
    loc_copy: '📋 Copy Address', loc_naver: 'Naver Map', loc_kakao_map: 'Kakao Map', loc_hours_lbl: 'CLINIC HOURS',
    hours_list: '<li><span>Mon · Wed · Fri</span><strong>09:00 – 19:00</strong></li><li><span>Tue · Thu (Night)</span><strong>09:00 – 20:30</strong></li><li><span>Saturday</span><strong>09:00 – 14:00</strong> (No lunch break)</li><li><span>Lunch Break</span><strong>13:00 – 14:00</strong></li><li class="closed"><span>Sun · Holidays</span><strong>Closed</strong></li>',
    btn_kakao: '💬 KakaoTalk Consult',
    res_title: 'Online Appointment', res_sub: 'Submit your request and our team will confirm your schedule promptly.',
    res_lbl_name: 'Full Name *', res_lbl_phone: 'Phone *', res_lbl_prog: 'Preferred Clinic', res_lbl_date: 'Preferred Date (Optional)', res_lbl_memo: 'Pain Area & Notes (Optional)',
    res_hint: '※ Please share brief keywords only; detailed medical history is reviewed in person.',
    res_agree: 'I agree to personal info collection/use (Required: Name, Phone / Optional: Date, Notes).',
    res_agree_view: 'View Policy', res_submit: 'Submit Appointment',
    ft_lbl_dir: 'Chief Surgeon', ft_lbl_biz: 'Business Reg. No.', ft_lbl_tel: 'Tel', ft_lbl_addr: 'Address',
    ft_notice: '※ Portfolio Sample 03 for Orthopedic Clinics. Please consult a specialist prior to any procedure.',
    ft_fee: 'Non-Covered Fee Guide', ft_privacy: 'Privacy Policy',
    mbb_book: '📅 Book', mbb_kakao: '💬 KakaoTalk', mbb_tel: '📞 Call',
    modal_book_btn: 'Book Consultation for This Clinic',
    fee_title: 'Non-Covered Fees & Certificates (Sample)',
    fee_desc: 'Effective: <strong>Dec 1, 2026</strong> · Sample fee table under Korean Medical Law Art. 45.',
    fee_tab_all: 'All', fee_tab_manual: 'Manual Rehab', fee_tab_eswt: 'ESWT', fee_tab_inj: 'Injections', fee_tab_cert: 'Certificates',
    fee_thead: '<tr><th>Category</th><th>Procedure / Item</th><th>Unit/Time</th><th>Fee (KRW)</th><th>Notes</th></tr>',
    priv_title: 'Privacy Policy & Consent',
    priv_body: '<p><strong>1. Collected Items (Required / Optional)</strong><br />[Required] Name, Phone, Preferred Clinic<br />[Optional] Preferred Date, Notes</p><p><strong>2. Purpose</strong><br />Appointment scheduling, confirmation, and inquiry response.</p><p><strong>3. Retention</strong><br />Destroyed once purpose is fulfilled or retained per medical law (non-visiting inquiries deleted after 6 months).</p><p><strong>4. Third-Party Provision</strong><br />No external third-party sharing or outsourcing.</p><p><strong>5. Privacy Officer (CPO)</strong><br />Dr. Ji-Hoon Han | Tel: 02-562-0000</p><p><strong>6. Right to Refuse</strong><br />Refusal may limit online booking; phone booking remains available.</p>'
  };

  const PROG_LABELS = {
    '비수술 척추 클리닉 (C-arm/신경치료)': { ko: '비수술 척추 클리닉 (C-arm/신경치료)', en: 'Non-Surgical Spine Clinic' },
    '1:1 도수 · 운동재활 센터': { ko: '1:1 도수 · 운동재활 센터', en: '1:1 Manual & Exercise Rehab' },
    '관절 · 체외충격파(ESWT) 클리닉': { ko: '관절 · 체외충격파(ESWT) 클리닉', en: 'Joint & Shockwave (ESWT)' },
    '스포츠 손상 · 교통사고 클리닉': { ko: '스포츠 손상 · 교통사고 클리닉', en: 'Sports Injury & Auto Accident' }
  };

  function applyLanguage(lang) {
    currentLang = lang;
    document.documentElement.lang = lang;
    document.querySelectorAll('.lang-btn').forEach((b) => b.classList.toggle('active', b.dataset.lang === lang));
    const dict = lang === 'en' ? I18N_EN : I18N_KO;
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const val = dict[el.dataset.i18n];
      if (val !== undefined) el.innerHTML = val;
    });
    if (resProgram) {
      Array.from(resProgram.options).forEach((opt) => {
        if (PROG_LABELS[opt.value]) opt.textContent = PROG_LABELS[opt.value][lang];
      });
    }
    const nameEl = document.getElementById('resName');
    const memoEl = document.getElementById('resMemo');
    if (nameEl) nameEl.placeholder = lang === 'en' ? 'John Doe' : '홍길동';
    if (memoEl) memoEl.placeholder = lang === 'en' ? 'e.g., Neck & shoulder stiffness, prefer Tue evening.' : '예: 목·어깨 결림으로 도수치료 상담 원합니다. 화요일 야간진료 희망합니다.';
    if (feeSearch) feeSearch.placeholder = lang === 'en' ? 'Search procedure, category, unit' : '항목명·구분·단위 검색';

    const addrEl = document.getElementById('clinicAddress');
    const fAddrEl = document.getElementById('footerAddress');
    const dirEl = document.getElementById('directorName');
    const fDirEl = document.getElementById('footerDirector');
    if (addrEl && addrEl.textContent.includes('송파구') && lang === 'en') {
      addrEl.textContent = '3F, 310 Olympic-ro, Songpa-gu, Seoul, Korea';
      if (fAddrEl) fAddrEl.textContent = '3F, 310 Olympic-ro, Songpa-gu, Seoul, Korea';
    } else if (addrEl && addrEl.textContent.includes('Olympic-ro') && lang === 'ko') {
      addrEl.textContent = DEFAULTS.address;
      if (fAddrEl) fAddrEl.textContent = DEFAULTS.address;
    }
    if (dirEl && dirEl.textContent === '한지훈' && lang === 'en') {
      dirEl.textContent = 'Dr. Ji-Hoon Han';
      if (fDirEl) fDirEl.textContent = 'Ji-Hoon Han';
    } else if (dirEl && dirEl.textContent.includes('Han') && lang === 'ko') {
      dirEl.textContent = DEFAULTS.director;
      if (fDirEl) fDirEl.textContent = DEFAULTS.director;
    }

    renderClinics();
    renderFaqs();
    renderFees();
    if (wizState.step === 'result') renderWizardResult();
  }
  document.querySelectorAll('.lang-btn').forEach((btn) => btn.addEventListener('click', () => applyLanguage(btn.dataset.lang)));

  // Local Command Dock
  const commandDock = document.getElementById('commandDock');
  document.getElementById('openDockBtn')?.addEventListener('click', () => commandDock?.classList.toggle('open'));
  document.getElementById('closeDockBtn')?.addEventListener('click', () => commandDock?.classList.remove('open'));
  document.querySelectorAll('.cd-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.cd-tab').forEach((tb) => { tb.classList.remove('active'); tb.setAttribute('aria-selected', 'false'); });
      tab.classList.add('active'); tab.setAttribute('aria-selected', 'true');
      const target = tab.dataset.tab;
      document.querySelectorAll('.cd-pane').forEach((p) => p.classList.remove('active'));
      document.getElementById(`cdPane${target.charAt(0).toUpperCase() + target.slice(1)}`)?.classList.add('active');
    });
  });

  const STORAGE_KEY = 'ortho_custom_v1';
  const DEFAULTS = {
    brandKo: '모션 밸런스 정형외과',
    brandEn: 'MOTION BALANCE ORTHOPEDICS',
    phone: '02-562-0000',
    director: '한지훈',
    bizNo: '000-00-00000',
    address: '서울특별시 송파구 올림픽로 310, 밸런스 메디컬 센터 3F',
    kakaoUrl: '',
    accent: '#1E6F5C',
    forest: '#14362B'
  };
  let selectedTheme = { accent: DEFAULTS.accent, forest: DEFAULTS.forest };
  const isHex = (c) => /^#[0-9A-Fa-f]{6}$/.test(c || '');

  function syncEditorFields(cfg) {
    document.getElementById('editBrandKo').value = cfg.brandKo;
    document.getElementById('editBrandEn').value = cfg.brandEn;
    document.getElementById('editPhone').value = cfg.phone;
    document.getElementById('editDirector').value = cfg.director;
    document.getElementById('editBizNo').value = cfg.bizNo;
    document.getElementById('editAddress').value = cfg.address;
    document.getElementById('editKakaoUrl').value = cfg.kakaoUrl || '';
    document.querySelectorAll('.swatch').forEach((sw) => sw.classList.toggle('active', sw.dataset.accent?.toLowerCase() === cfg.accent?.toLowerCase()));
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
    if (isHex(cfg.forest)) document.documentElement.style.setProperty('--forest', cfg.forest);
  }

  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
    if (saved) {
      const merged = { ...DEFAULTS, ...saved };
      selectedTheme = { accent: isHex(merged.accent) ? merged.accent : DEFAULTS.accent, forest: isHex(merged.forest) ? merged.forest : DEFAULTS.forest };
      applyCustom(merged);
      syncEditorFields(merged);
    }
  } catch (_) {}

  document.querySelectorAll('.swatch').forEach((sw) => {
    sw.addEventListener('click', () => {
      document.querySelectorAll('.swatch').forEach((s) => s.classList.remove('active'));
      sw.classList.add('active');
      selectedTheme = { accent: sw.dataset.accent, forest: sw.dataset.forest };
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
      forest: selectedTheme.forest
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cfg));
    applyCustom(cfg);
    showToast('3호 샘플 커스텀 설정이 적용·저장되었습니다.');
  });

  document.getElementById('resetCustomBtn')?.addEventListener('click', () => {
    localStorage.removeItem(STORAGE_KEY);
    selectedTheme = { accent: DEFAULTS.accent, forest: DEFAULTS.forest };
    applyCustom(DEFAULTS);
    syncEditorFields(DEFAULTS);
    showToast('기본값으로 복원되었습니다.');
  });

  const HANDOFF_KEY = 'ortho_handoff_chk_v1';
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
