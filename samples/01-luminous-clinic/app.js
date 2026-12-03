/* ── MAISON LUMIÈRE · Unified App & Full Bilingual (KR/EN) Engine ── */

const PROGRAMS_DATA = {
  ko: {
    lifting: [
      {
        id: 'ulthera', tag: 'DEEP SMAS LIFTING', title: '울쎄라 프라임 300/600샷',
        desc: '실시간 초음파 영상으로 피부 근막층(SMAS)을 직접 확인하며 정교하게 에너지를 전달하는 프리미엄 리프팅.',
        duration: '약 40분', pain: '마취크림 후 편안한 수준', recovery: '당일 세안 · 일상 복귀',
        optionValue: '울쎄라 프라임 · 써마지 리프팅',
        points: ['무너진 턱선(이중턱)과 심부볼 라인이 고민이신 분', '수술 없이 자연스럽고 오래가는 탄력 개선을 원하시는 분', '피부 두께에 맞춘 정밀 커스텀 샷 디자인이 필요한 분']
      },
      {
        id: 'thermage', tag: 'COLLAGEN REMODELING', title: '써마지 FLX',
        desc: '고주파 열에너지로 진피층 콜라겐을 수축·재생시켜 잔주름과 피부결, 탄력을 동시에 끌어올립니다.',
        duration: '약 50분', pain: '쿨링 시스템으로 저자극', recovery: '즉시 일상생활 가능',
        optionValue: '울쎄라 프라임 · 써마지 리프팅',
        points: ['피부가 얇고 눈가·입가 잔주름이 신경 쓰이시는 분', '볼 꺼짐 걱정 없이 쫀쫀한 피부 탄력을 채우고 싶으신 분', '정품 팁 눈앞 개봉 및 정품 인증서 확인을 중시하시는 분']
      },
      {
        id: 'inmode', tag: 'CONTOUR & TIGHTENING', title: '인모드 FX + FORMA',
        desc: '불필요한 지방 세포를 정리하는 FX 모드와 진피 탄력을 높이는 FORMA 모드의 듀얼 윤곽 리프팅.',
        duration: '약 30분', pain: '따뜻한 열감 수준', recovery: '당일 메이크업 가능',
        optionValue: '울쎄라 프라임 · 써마지 리프팅',
        points: ['이중턱과 볼살 윤곽을 매끄럽게 정리하고 싶으신 분', '통증 부담이 적은 입문형 리프팅을 찾으시는 분', '중요한 일정을 앞두고 빠른 라인 정돈이 필요하신 분']
      }
    ],
    booster: [
      {
        id: 'rejuran', tag: 'SKIN REGENERATION', title: '리쥬란 힐러 / HB 플러스',
        desc: '생체 적합 물질 PN 성분을 진피층에 직접 전달해 얇아진 피부 장벽을 두껍고 건강하게 복원합니다.',
        duration: '약 30분', pain: '국소 마취 후 시술', recovery: '1~2일 내 엠보싱 완화',
        optionValue: '리쥬란 · 쥬베룩 스킨부스터',
        points: ['속건조가 심하고 피부 장벽이 무너져 예민해진 분', '속부터 차오르는 자연스러운 물광·결 개선을 원하시는 분', '통증을 줄인 HB 플러스 옵션 맞춤 선택 가능']
      },
      {
        id: 'juvelook', tag: 'NATURAL VOLUME', title: '쥬베룩 볼륨 / 스킨',
        desc: '자가 콜라겐 생성을 유도하는 PDLLA 성분으로 꺼진 볼륨과 모공, 여드름 흉터를 자연스럽게 채웁니다.',
        duration: '약 35분', pain: '편안한 국소 마취', recovery: '다음 날부터 자연스러움',
        optionValue: '리쥬란 · 쥬베룩 스킨부스터',
        points: ['인위적인 필러 대신 내 콜라겐으로 볼륨을 채우고 싶은 분', '눈밑 꺼짐, 팔자주름, 넓은 모공이 복합적으로 고민인 분', '시술 후 서서히 차오르는 자연스러운 변화를 선호하시는 분']
      },
      {
        id: 'exosome', tag: 'CELLULAR REPAIR', title: '엑소좀 ASCE+ 진정 케어',
        desc: '줄기세포 배양액 핵심 성분인 엑소좀으로 손상된 피부를 빠르게 진정시키고 피부 컨디션을 끌어올립니다.',
        duration: '약 40분', pain: '거의 없음 (더마샤인/MTS)', recovery: '당일 진정 · 광채',
        optionValue: '리쥬란 · 쥬베룩 스킨부스터',
        points: ['잦은 트러블과 홍조로 피부가 쉽게 붉어지시는 분', '레이저 시술 후 회복 속도와 시너지 효과를 높이고 싶은 분', '결혼식·촬영 전 빠른 피부 컨디션 회복이 필요하신 분']
      }
    ],
    pigment: [
      {
        id: 'picosure', tag: 'PIGMENT & TONE', title: '피코슈어 프로 토닝',
        desc: '755nm 파장의 피코세컨드 레이저로 주변 조직 손상 없이 기미·잡티·주근깨를 선택적으로 분해합니다.',
        duration: '약 20분', pain: '따끔한 수준 (무마취 가능)', recovery: '당일 세안 및 화장 가능',
        optionValue: '피코슈어 · 포텐자 색소/모공',
        points: ['재발이 잦은 기미와 칙칙한 피부 톤이 고민이신 분', '딱지나 붉은기 없이 티 안 나게 맑아지고 싶으신 분', '색소 병변 깊이에 맞춘 멀티 파장 복합 치료']
      },
      {
        id: 'potenza', tag: 'PORE & SCAR RF', title: '포텐자 펌핑팁 RF',
        desc: '미세 바늘 고주파와 약물 침투를 결합해 늘어진 모공, 여드름 흉터, 피지선을 동시에 개선합니다.',
        duration: '약 40분', pain: '마취크림 후 시술', recovery: '1~2일 미세 붉은기',
        optionValue: '피코슈어 · 포텐자 색소/모공',
        points: ['나비존 세로 모공과 요철이 도드라져 보이시는 분', '과도한 피지 분비와 반복되는 성인 여드름이 고민인 분', '쥬베룩·엑소좀 펌핑 조합으로 효과 극대화 가능']
      },
      {
        id: 'genesis', tag: 'REDNESS & TEXTURE', title: '제네시스 혈관 · 홍조 케어',
        desc: '진피 상부에 부드러운 열을 전달해 모세혈관 확장으로 인한 안면홍조와 피부결을 개선합니다.',
        duration: '약 25분', pain: '따뜻한 마사지 느낌', recovery: '즉시 일상생활 가능',
        optionValue: '피코슈어 · 포텐자 색소/모공',
        points: ['온도 변화에 쉽게 얼굴이 붉어지는 홍조 피부', '자극 없는 편안한 광채·피부결 정돈을 원하시는 분', '예민한 피부에도 부담 없이 주기적 관리가 가능한 시술']
      }
    ]
  },
  en: {
    lifting: [
      {
        id: 'ulthera', tag: 'DEEP SMAS LIFTING', title: 'Ultherapy Prime 300/600 Shots',
        desc: 'Precision ultrasound lifting targeting the SMAS layer with real-time deep imaging visualization.',
        duration: '40 min', pain: 'Mild with numbing cream', recovery: 'Immediate daily return',
        optionValue: '울쎄라 프라임 · 써마지 리프팅',
        points: ['Sagging jawline, double chin, and lower-face laxity', 'Long-lasting, natural lifting without surgery', 'Custom shot mapping tailored to skin thickness']
      },
      {
        id: 'thermage', tag: 'COLLAGEN REMODELING', title: 'Thermage FLX',
        desc: 'Monopolar RF technology tightens dermal collagen fibers, smoothing fine lines and improving skin elasticity.',
        duration: '50 min', pain: 'Low (integrated cooling)', recovery: 'Zero downtime',
        optionValue: '울쎄라 프라임 · 써마지 리프팅',
        points: ['Thin skin with fine wrinkles around eyes and mouth', 'Firmness restoration without facial volume loss', 'Verified genuine tip unboxed right before your eyes']
      },
      {
        id: 'inmode', tag: 'CONTOUR & TIGHTENING', title: 'InMode FX + FORMA',
        desc: 'Dual-mode contouring combining targeted fat reduction (FX) with dermal tightening (FORMA).',
        duration: '30 min', pain: 'Gentle warm sensation', recovery: 'Same-day makeup OK',
        optionValue: '울쎄라 프라임 · 써마지 리프팅',
        points: ['Refining submental fullness and jawline contour', 'Comfortable entry-level lifting with minimal pain', 'Quick facial definition before important events']
      }
    ],
    booster: [
      {
        id: 'rejuran', tag: 'SKIN REGENERATION', title: 'Rejuran Healer / HB Plus',
        desc: 'Delivers biocompatible polynucleotides (PN) into the dermis to restore barrier thickness and elasticity.',
        duration: '30 min', pain: 'Comfortable with local numbing', recovery: '1–2 days mild bumps',
        optionValue: '리쥬란 · 쥬베룩 스킨부스터',
        points: ['Chronic inner dryness and weakened skin barrier', 'Natural glass-skin radiance from within', 'Low-pain HB Plus option available']
      },
      {
        id: 'juvelook', tag: 'NATURAL VOLUME', title: 'Juvelook Volume / Skin',
        desc: 'PDLLA collagen stimulator that naturally restores sunken areas, enlarged pores, and acne scars.',
        duration: '35 min', pain: 'Mild with numbing', recovery: 'Natural by next day',
        optionValue: '리쥬란 · 쥬베룩 스킨부스터',
        points: ['Natural self-collagen volume instead of synthetic fillers', 'Under-eye hollows, nasolabial folds, and wide pores', 'Gradual, natural-looking rejuvenation']
      },
      {
        id: 'exosome', tag: 'CELLULAR REPAIR', title: 'Exosome ASCE+ Soothing Care',
        desc: 'High-purity stem-cell exosomes calm inflammation, redness, and accelerate dermal recovery.',
        duration: '40 min', pain: 'Virtually painless', recovery: 'Immediate glow & calm',
        optionValue: '리쥬란 · 쥬베룩 스킨부스터',
        points: ['Sensitive, redness-prone skin with frequent breakouts', 'Post-laser recovery booster for enhanced results', 'Pre-wedding or photoshoot rapid skin conditioning']
      }
    ],
    pigment: [
      {
        id: 'picosure', tag: 'PIGMENT & TONE', title: 'PicoSure Pro Toning',
        desc: '755nm picosecond laser selectively shatters melasma and sunspots without thermal damage.',
        duration: '20 min', pain: 'Minimal tingling', recovery: 'Same-day wash & makeup',
        optionValue: '피코슈어 · 포텐자 색소/모공',
        points: ['Recurring melasma, freckles, and uneven skin tone', 'Clearer complexion with zero scabs or downtime', 'Multi-wavelength targeting for stubborn pigment']
      },
      {
        id: 'potenza', tag: 'PORE & SCAR RF', title: 'Potenza Pumping RF',
        desc: 'RF microneedling paired with active drug delivery to refine enlarged pores and acne scarring.',
        duration: '40 min', pain: 'Managed with numbing cream', recovery: '1–2 days mild redness',
        optionValue: '피코슈어 · 포텐자 색소/모공',
        points: ['Vertical cheek pores and uneven skin texture', 'Excess sebum and recurring adult acne', 'Synergistic pairing with Juvelook or Exosome']
      },
      {
        id: 'genesis', tag: 'REDNESS & TEXTURE', title: 'Laser Genesis Vascular Care',
        desc: 'Gentle dermal heating targets micro-vessels to calm facial flushing and refine skin texture.',
        duration: '25 min', pain: 'Warm massage-like feel', recovery: 'Zero downtime',
        optionValue: '피코슈어 · 포텐자 색소/모공',
        points: ['Facial redness and rosacea-prone sensitivity', 'Gentle, non-invasive glow maintenance', 'Safe for periodic care on delicate skin']
      }
    ]
  }
};

const FEE_ITEMS_DATA = {
  ko: [
    { cat: 'lifting', catLabel: '리프팅·탄력', name: '울쎄라 프라임 (300샷)', price: '1,100,000원', note: '정품 팁 인증서 발급' },
    { cat: 'lifting', catLabel: '리프팅·탄력', name: '울쎄라 프라임 (600샷)', price: '1,980,000원', note: '전용 수면/국소 마취 선택' },
    { cat: 'lifting', catLabel: '리프팅·탄력', name: '써마지 FLX (600샷)', price: '2,200,000원', note: '정품 팁 눈앞 개봉' },
    { cat: 'lifting', catLabel: '리프팅·탄력', name: '인모드 FX + FORMA (풀페이스)', price: '350,000원', note: '1회 기준' },
    { cat: 'booster', catLabel: '스킨부스터', name: '리쥬란 힐러 (2cc)', price: '330,000원', note: '정량 1인 1시린지' },
    { cat: 'booster', catLabel: '스킨부스터', name: '리쥬란 HB 플러스 (2cc)', price: '390,000원', note: '리도카인 포함 저통증' },
    { cat: 'booster', catLabel: '스킨부스터', name: '쥬베룩 볼륨 (1병 / 8cc)', price: '650,000원', note: '자가 콜라겐 생성' },
    { cat: 'booster', catLabel: '스킨부스터', name: '엑소좀 ASCE+ (5cc)', price: '420,000원', note: '크라이오 진정 포함' },
    { cat: 'pigment', catLabel: '색소·모공', name: '피코슈어 프로 토닝 (1회)', price: '220,000원', note: '755nm 정품 레이저' },
    { cat: 'pigment', catLabel: '색소·모공', name: '포텐자 펌핑팁 + 쥬베룩', price: '450,000원', note: '1회용 정품 팁 포함' },
    { cat: 'pigment', catLabel: '색소·모공', name: '제네시스 혈관·홍조 케어', price: '180,000원', note: 'LED 진정 관리 포함' }
  ],
  en: [
    { cat: 'lifting', catLabel: 'Lifting', name: 'Ultherapy Prime (300 Shots)', price: 'KRW 1,100,000', note: 'Genuine tip certificate' },
    { cat: 'lifting', catLabel: 'Lifting', name: 'Ultherapy Prime (600 Shots)', price: 'KRW 1,980,000', note: 'Custom anesthesia option' },
    { cat: 'lifting', catLabel: 'Lifting', name: 'Thermage FLX (600 Shots)', price: 'KRW 2,200,000', note: 'Unboxed before patient' },
    { cat: 'lifting', catLabel: 'Lifting', name: 'InMode FX + FORMA (Full Face)', price: 'KRW 350,000', note: 'Per session' },
    { cat: 'booster', catLabel: 'Skin Booster', name: 'Rejuran Healer (2cc)', price: 'KRW 330,000', note: '1-person 1-syringe' },
    { cat: 'booster', catLabel: 'Skin Booster', name: 'Rejuran HB Plus (2cc)', price: 'KRW 390,000', note: 'Low-pain formula' },
    { cat: 'booster', catLabel: 'Skin Booster', name: 'Juvelook Volume (1 Vial / 8cc)', price: 'KRW 650,000', note: 'Collagen stimulator' },
    { cat: 'booster', catLabel: 'Skin Booster', name: 'Exosome ASCE+ (5cc)', price: 'KRW 420,000', note: 'Includes cryo soothing' },
    { cat: 'pigment', catLabel: 'Pigment & Pore', name: 'PicoSure Pro Toning (1 Session)', price: 'KRW 220,000', note: '755nm genuine laser' },
    { cat: 'pigment', catLabel: 'Pigment & Pore', name: 'Potenza Pumping + Juvelook', price: 'KRW 450,000', note: 'Single-use tip included' },
    { cat: 'pigment', catLabel: 'Pigment & Pore', name: 'Genesis Vascular Care', price: 'KRW 180,000', note: 'Includes LED recovery' }
  ]
};

const I18N_TEXT = {
  ko: {
    nav_phil: '클리닉 철학', nav_sc: '30초 자가진단', nav_prog: '시그니처', nav_event: '이달의 혜택',
    nav_journal: '닥터 칼럼', nav_dir: '의료진', nav_loc: '오시는 길', nav_reserve: '상담 예약',
    hero_title: '빛이 머무는<br />피부 본연의 결',
    hero_desc: '획일화된 공장형 시술이 아닌, 피부과 전문의의 정밀한 진단과<br class="hide-mobile" /> 1인 프라이빗 스위트에서 완성하는 당신만의 맞춤형 안티에이징.',
    hero_cta_1: '1:1 맞춤 상담 예약', hero_cta_2: '시그니처 프로그램 보기',
    metric_1: '전담 주치의 책임 진료', metric_2: '정품 · 정량 눈앞 개봉', metric_3: '전 시술실 1인 독립 스위트',
    phil_title: '과잉 없는 정직한 처방,<br />피부 본연의 자생력을 깨우다',
    phil_sub: '메종 루미에르는 단기적인 변화보다 시간이 지날수록 자연스럽게 빛나는 피부 건강을 지향합니다.',
    phil_1_t: '3D 정밀 피부 진단', phil_1_d: '육안으로 보이지 않는 진피층 색소, 모공, 탄력 저하까지 다각도로 분석하여 불필요한 시술을 덜어낸 정확한 플랜을 수립합니다.',
    phil_2_t: '정품 · 정량 투명 원칙', phil_2_d: '모든 레이저 팁과 스킨부스터는 시술 직전 고객님 눈앞에서 미개봉 정품을 직접 확인시켜 드리며, 정품 인증서를 발급합니다.',
    phil_3_t: '프라이빗 원스톱 케어', phil_3_d: '내원부터 진단, 마취, 시술, 애프터 진정 케어까지 다른 고객과 마주치지 않는 독립된 1인 스위트룸에서 편안하게 진행됩니다.',
    process_title: '메종 루미에르 4단계 안심 진료 프로세스',
    proc_1_t: '3D 정밀 피부 진단', proc_1_d: '마크뷰 다광원 촬영으로 표피·진피층 색소와 탄력도를 객관적으로 분석합니다.',
    proc_2_t: '전문의 1:1 맞춤 설계', proc_2_d: '피부 두께와 골격에 맞춰 에너지 강도와 샷 수를 정밀하게 디자인합니다.',
    proc_3_t: '정품 개봉 · 1인실 시술', proc_3_d: '고객님 눈앞에서 미개봉 정품 팁을 확인시켜 드린 후 프라이빗하게 시술합니다.',
    proc_4_t: '애프터 진정 케어', proc_4_d: '크라이오 진정 및 LED 재생 관리로 시술 직후 붉은기를 빠르게 완화합니다.',
    sc_title: '내 피부에 꼭 맞는<br />맞춤 솔루션 찾기',
    sc_sub: '3가지 질문에 답하시면 현재 피부 컨디션에 가장 적합한 시그니처 프로그램을 추천해 드립니다.',
    sc_b1: '01 피부 고민', sc_b2: '02 피부 타입', sc_b3: '03 회복 기간', sc_b4: '04 맞춤 처방',
    prog_title: '고민에 맞춘 시그니처 솔루션',
    prog_sub: '카드를 선택하시면 시술 시간, 회복 기간 및 상세 가이드를 확인하실 수 있습니다.',
    tab_lifting: '리프팅 · 탄력', tab_booster: '스킨부스터 · 재생', tab_pigment: '색소 · 모공 레이저',
    eq_title: '타협 없는 오리지널 하이엔드 장비',
    eq_sub: '모든 장비와 팁은 글로벌 본사 정품 인증을 거쳤으며, 시술 직전 고객님 눈앞에서 미개봉 정품을 확인해 드립니다.',
    eq_1_t: '울쎄라 프라임', eq_1_d: '고해상도 실시간 초음파 영상으로 근막층을 정밀 타겟팅하는 글로벌 골드 스탠다드 리프팅.', eq_1_b: '정품 팁 인증 병원',
    eq_2_t: '써마지 FLX', eq_2_d: '자동 쿨링 및 펄스 알고리즘으로 진피 콜라겐 재생을 극대화하는 오리지널 고주파 장비.', eq_2_b: '정품 팁 눈앞 개봉',
    eq_3_t: '피코슈어 프로', eq_3_d: '755nm 알렉산드라이트 파장으로 기미·잡티를 주변 손상 없이 선택적으로 제거합니다.', eq_3_b: 'FDA · KFDA 승인',
    eq_4_t: '정품 스킨부스터', eq_4_d: '1인 1시린지 정량 원칙으로 개봉부터 주입까지 투명하게 공개합니다.', eq_4_b: '100% 정량 인증',
    ev_title: '이달의 시그니처 큐레이션', ev_sub: '합리적인 구성으로 만나는 메종 루미에르의 계절 맞춤 프로그램입니다. (부가세 별도)',
    ev_1_t: '듀얼 윤곽 리프팅 400샷', ev_1_d: '울쎄라 프라임 300샷 + 인모드 FX 1부위 + 진정 모델링 케어',
    ev_2_t: '루미에르 스킨부스터 3회', ev_2_d: '리쥬란 HB 플러스 2cc + 엑소좀 크라이오 진정 관리 3회 패키지',
    ev_3_t: '피코 토닝 + 포텐자 집중 1회', ev_3_d: '피코슈어 프로 토닝 + 포텐자 펌핑팁(쥬베룩) + LED 재생 케어',
    ev_btn: '이 혜택으로 상담 예약',
    dir_title: '피부를 가장 잘 아는<br />피부과 전문의의 섬세한 손길',
    dir_quote: '“같은 레이저 장비라도 누가, 어떤 깊이와 에너지로 디자인하느냐에 따라 결과는 완전히 달라집니다. 당신의 얼굴 윤곽과 피부 두께에 꼭 맞는 가장 우아한 변화를 약속합니다.”',
    dir_name: '윤서현 대표원장', dir_role: '피부과 전문의 · 의학박사',
    dir_c1: '서울대학교 의과대학 졸업 및 동 대학원 석·박사',
    dir_c2: '서울대학교병원 피부과 전공의 수료 및 전임의',
    dir_c3: '대한피부과학회 정회원 · 대한피부레이저학회 정회원',
    dir_c4: '울쎄라 · 써마지 FLX · 리쥬란 공식 키닥터(Key Doctor)',
    sp_title: '머무는 시간마저 치유가 되는<br />1인 프라이빗 스위트',
    sp_desc: '병원의 차가움을 덜어내고 부티크 호텔의 고요함을 담았습니다. 철저한 멸균 소독 시스템과 1인 1기구 원칙으로 가장 안전하고 쾌적한 시술 환경을 제공합니다.',
    sp_f1: '<strong>전 시술실 1인 독립룸</strong> — 대기부터 회복까지 프라이버시 완벽 보장',
    sp_f2: '<strong>메디컬 에어 클리닝</strong> — 전 구역 음압/헤파필터 항균 공조 시스템',
    sp_f3: '<strong>프리미엄 애프터 케어</strong> — 시술 직후 맞춤 진정 모델링 &amp; LED 재생 관리',
    sp_btn: '프라이빗 상담 예약하기',
    faq_title: '자주 묻는 질문', faq_sub: '내원 전 가장 많이 궁금해하시는 시술 통증, 회복 기간, 정품 확인 절차를 안내해 드립니다.',
    faq_q1: 'Q. 울쎄라·써마지 시술 시 통증이 많이 심한가요?', faq_a1: '시술 전 30~40분간 충분한 도포 마취를 진행하며, 필요 시 국소 마취 및 쿨링 케어를 병행하여 대부분의 고객님께서 편안하게 받으실 수 있습니다.',
    faq_q2: 'Q. 시술 직후 당일 세안이나 메이크업이 가능한가요?', faq_a2: '울쎄라, 써마지, 피코토닝 등 대부분의 비침습 레이저는 시술 직후 가벼운 세안과 메이크업이 가능합니다. 리쥬란·포텐자 등 미세 바늘 시술은 당일 물 세안 후 다음 날부터 메이크업을 권장합니다.',
    faq_q3: 'Q. 정품 팁과 정량 사용 여부는 어떻게 확인할 수 있나요?', faq_a3: '메종 루미에르는 모든 레이저 팁과 스킨부스터를 시술 직전 1인실에서 고객님 눈앞에서 직접 개봉하며, 시술 후 정품 인증서(시리얼 번호 포함)를 함께 발급해 드립니다.',
    faq_q4: 'Q. 주차 및 발렛파킹 이용이 가능한가요?', faq_a4: '네, 건물 정문 앞 상주 발렛 요원을 통해 무료 발렛파킹을 지원하고 있습니다. (청담역 9번 출구 도보 3분 거리)',
    res_title: '1:1 빠른 상담 예약', res_desc: '연락처를 남겨주시면 전담 컨시어지가 확인 후 가장 빠른 예약 가능 시간을 안내해 드립니다.',
    res_name_l: '성함 *', res_phone_l: '연락처 *', res_prog_l: '관심 프로그램', res_date_l: '희망 방문일',
    res_memo_l: '피부 고민 및 문의사항 (선택)', res_agree: '개인정보 수집 및 상담 안내 목적 이용에 동의합니다. (필수)', res_submit: '상담 예약 신청하기',
    loc_title: '오시는 길 및 진료 시간',
    loc_addr: '서울특별시 강남구 압구정로 412, 메종 루미에르 타워 4F<br /><small>7호선 청담역 9번 출구 도보 3분 · 건물 내 무료 발렛파킹 지원</small>',
    loc_copy: '📋 주소 복사', loc_naver: '네이버 지도', loc_kakao: '카카오맵',
    hr_1: '평일 (월 · 화 · 목 · 금)', hr_2: '수요일 (야간진료)', hr_3: '토요일', hr_4: '일요일 · 공휴일', hr_closed: '휴진',
    loc_call: '전화 문의', loc_kakaobtn: '카카오톡 상담',
    ft_info1: '상호명: 메종 루미에르 피부과의원 | 대표원장: 윤서현 | 사업자등록번호: 000-00-00000',
    ft_info2: '주소: 서울특별시 강남구 압구정로 412, 4층 | 대표전화: 02-540-0000',
    ft_notice: '※ 본 사이트는 맞춤형 병원 웹디자인 포트폴리오 샘플입니다. 시술 전 반드시 전문의와 충분한 상담을 진행하시기 바랍니다.',
    ft_fee: '비급여 진료비용 안내',
    jn_title: '윤서현 원장의 3분 피부 칼럼',
    jn_sub: '광고성 정보 대신 피부과 전문의가 직접 들려주는 의학적 원리와 올바른 시술 선택 기준을 확인하세요.'
  },
  en: {
    nav_phil: 'Philosophy', nav_sc: 'Skin Check', nav_prog: 'Programs', nav_event: 'Curation',
    nav_journal: 'Journal', nav_dir: 'Director', nav_loc: 'Location', nav_reserve: 'Book Now',
    hero_title: 'Where Light Meets<br />Your True Skin',
    hero_desc: 'Bespoke dermatology &amp; anti-aging crafted by board-certified specialists<br class="hide-mobile" /> in 100% private suites in Cheongdam, Seoul.',
    hero_cta_1: 'Book 1:1 Consultation', hero_cta_2: 'Explore Programs',
    metric_1: '1:1 Dedicated Specialist', metric_2: '100% Genuine Tip Unboxed', metric_3: 'All-Private Single Suites',
    phil_title: 'Honest Diagnosis,<br />Awakening Your Skin’s Resilience',
    phil_sub: 'Maison Lumière prioritizes natural, enduring skin health over temporary fixes.',
    phil_1_t: '3D Precision Skin Analysis', phil_1_d: 'Multi-spectral imaging reveals dermal pigment, pores, and laxity to eliminate unnecessary procedures.',
    phil_2_t: 'Verified Genuine Protocol', phil_2_d: 'Every laser tip and skin booster is unboxed right before your eyes with an official authenticity certificate.',
    phil_3_t: 'Private One-Stop Care', phil_3_d: 'From consultation to aftercare, every step takes place in your own private suite.',
    process_title: '4-Step Private Care Process',
    proc_1_t: '3D Skin Diagnostics', proc_1_d: 'Objective analysis of epidermal/dermal pigment and elasticity.',
    proc_2_t: '1:1 Specialist Design', proc_2_d: 'Custom energy levels and shot mapping tailored to your facial structure.',
    proc_3_t: 'Genuine Unboxing · Suite', proc_3_d: 'Unopened authentic tips verified in person prior to private treatment.',
    proc_4_t: 'Medical Aftercare', proc_4_d: 'Cryo soothing and LED regeneration to calm redness immediately.',
    sc_title: 'Find Your Tailored<br />Skin Solution',
    sc_sub: 'Answer 3 quick questions to receive a personalized treatment recommendation.',
    sc_b1: '01 Concern', sc_b2: '02 Skin Type', sc_b3: '03 Downtime', sc_b4: '04 Result',
    prog_title: 'Signature Programs by Concern',
    prog_sub: 'Select any card to view procedure time, downtime, and ideal candidates.',
    tab_lifting: 'Lifting & Elasticity', tab_booster: 'Skin Boosters', tab_pigment: 'Pigment & Pores',
    eq_title: 'Uncompromising Original Equipment',
    eq_sub: 'All devices and tips are FDA/KFDA-approved originals, unboxed transparently in front of you.',
    eq_1_t: 'Ultherapy Prime', eq_1_d: 'Real-time ultrasound visualization targeting the deep SMAS layer with precision.', eq_1_b: 'Certified Authentic Tips',
    eq_2_t: 'Thermage FLX', eq_2_d: 'Original RF system with integrated cooling for deep collagen remodeling.', eq_2_b: 'Unboxed Before Patient',
    eq_3_t: 'PicoSure Pro', eq_3_d: '755nm picosecond laser selectively clears melasma without thermal injury.', eq_3_b: 'FDA · KFDA Cleared',
    eq_4_t: 'Genuine Skin Boosters', eq_4_d: 'Strict 1-person 1-syringe full-dosage protocol.', eq_4_b: '100% Full Dosage',
    ev_title: 'Monthly Signature Curation', ev_sub: 'Seasonal curated packages at Maison Lumière. (10% VAT excluded)',
    ev_1_t: 'Dual Contour Lifting 400 Shots', ev_1_d: 'Ultherapy Prime 300 Shots + InMode FX + Soothing Modeling Mask',
    ev_2_t: 'Lumière Skin Booster (3 Sessions)', ev_2_d: 'Rejuran HB Plus 2cc + Exosome Cryo Soothing × 3',
    ev_3_t: 'Pico Toning + Potenza Focus', ev_3_d: 'PicoSure Pro Toning + Potenza Pumping (Juvelook) + LED Care',
    ev_btn: 'Reserve This Package',
    dir_title: 'Delicate Precision by a<br />Board-Certified Dermatologist',
    dir_quote: '“Even with the same laser, results depend entirely on who designs the depth and energy. We promise refined, natural harmony tailored to your contours.”',
    dir_name: 'Dr. Seohyun Yoon, M.D., Ph.D.', dir_role: 'Board-Certified Dermatologist',
    dir_c1: 'Seoul National University College of Medicine (M.D., Ph.D.)',
    dir_c2: 'Dermatology Residency & Fellowship, Seoul National University Hospital',
    dir_c3: 'Member, Korean Dermatological Association & Laser Society',
    dir_c4: 'Official Key Doctor for Ultherapy, Thermage FLX & Rejuran',
    sp_title: 'A Sanctuary of Healing:<br />Private Single Suites',
    sp_desc: 'Designed with boutique hotel serenity and strict hospital-grade sterilization for your comfort and privacy.',
    sp_f1: '<strong>100% Private Single Suites</strong> — Complete privacy from check-in to recovery',
    sp_f2: '<strong>Medical Air Sterilization</strong> — HEPA-filtered negative-pressure air system',
    sp_f3: '<strong>Luxury Aftercare</strong> — Custom soothing mask &amp; LED regeneration therapy',
    sp_btn: 'Book Private Consultation',
    faq_title: 'Frequently Asked Questions', faq_sub: 'Helpful answers regarding comfort, downtime, genuine tip verification, and parking.',
    faq_q1: 'Q. Is Ultherapy or Thermage painful?', faq_a1: 'We apply prescription numbing cream for 30–40 minutes along with cooling care so most patients stay comfortable.',
    faq_q2: 'Q. Can I wash my face or wear makeup right after?', faq_a2: 'Non-invasive lasers (Ultherapy, Thermage, PicoSure) allow immediate cleansing and makeup. Microneedling/boosters allow makeup the next day.',
    faq_q3: 'Q. How do I verify genuine tips and full dosage?', faq_a3: 'All tips and vials are unboxed in front of you inside your private suite, followed by an official authenticity certificate.',
    faq_q4: 'Q. Is valet parking available?', faq_a4: 'Yes, complimentary valet parking is available at the main entrance (3-min walk from Cheongdam Station Exit 9).',
    res_title: '1:1 Quick Consultation', res_desc: 'Leave your contact details and our dedicated concierge will reach out promptly.',
    res_name_l: 'Full Name *', res_phone_l: 'Phone / WhatsApp *', res_prog_l: 'Program of Interest', res_date_l: 'Preferred Date',
    res_memo_l: 'Skin Concerns & Notes (Optional)', res_agree: 'I agree to the collection and use of personal info for consultation. (Required)', res_submit: 'Request Consultation',
    loc_title: 'Location & Clinic Hours',
    loc_addr: '4F, 412 Apgujeong-ro, Gangnam-gu, Seoul<br /><small>Cheongdam Station Exit 9 (3 min walk) · Complimentary Valet Parking</small>',
    loc_copy: '📋 Copy Address', loc_naver: 'Naver Map', loc_kakao: 'Kakao Map',
    hr_1: 'Mon · Tue · Thu · Fri', hr_2: 'Wednesday (Evening)', hr_3: 'Saturday', hr_4: 'Sun · Public Holidays', hr_closed: 'Closed',
    loc_call: 'Call Clinic', loc_kakaobtn: 'KakaoTalk Chat',
    ft_info1: 'Maison Lumière Dermatology | Director: Dr. Seohyun Yoon | Reg No: 000-00-00000',
    ft_info2: '4F, 412 Apgujeong-ro, Gangnam-gu, Seoul | Tel: +82-2-540-0000',
    ft_notice: '※ Portfolio sample site for custom medical web design. Always consult a specialist prior to procedures.',
    ft_fee: 'Non-Covered Fee Schedule',
    jn_title: 'Dr. Yoon’s 3-Min Skin Journal',
    jn_sub: 'Evidence-based dermatological insights and honest treatment guidance directly from our Medical Director.'
  }
};

const JOURNAL_DATA = {
  ko: [
    {
      id: 'j1', cat: 'LIFTING GUIDE', title: '울쎄라 vs 써마지, 내 얼굴형에는 무엇이 먼저일까?',
      summary: '지방층·근막층 탄력이 고민인지, 피부 표면의 얇은 잔주름이 고민인지에 따라 선택 기준이 달라집니다.',
      readTime: '3분 읽기', date: '2026.11',
      paragraphs: [
        '리프팅 상담을 오시는 분들 중 가장 많이 묻는 질문이 바로 "울쎄라가 좋은가요, 써마지가 좋은가요?"입니다. 두 장비는 우열을 가리는 관계가 아니라 타겟팅하는 피부 층이 완전히 다릅니다.',
        '울쎄라 프라임은 4.5mm 깊이의 근막층(SMAS)까지 초음파 열 응고점을 만들어 처진 턱선과 심부볼을 위로 당겨주는 데 탁월합니다. 반면 써마지 FLX는 진피층에 고주파 열을 전달해 얇아진 피부 탄력과 모공·잔주름을 쫀쫀하게 채워줍니다.',
        '볼 살이 적고 피부가 얇다면 써마지 단독이나 저에너지 커스텀 설계를, 이중턱과 하안부 처짐이 고민이라면 울쎄라를 우선 고려하시는 것이 안전하고 만족도가 높습니다.'
      ]
    },
    {
      id: 'j2', cat: 'SKIN BOOSTER', title: '스킨부스터 시술 전, 반드시 확인해야 할 정량·정품 원칙',
      summary: '리쥬란·쥬베룩 등 주사 시술은 원액 희석 여부와 1인 1시린지 원칙이 결과를 좌우합니다.',
      readTime: '2분 읽기', date: '2026.11',
      paragraphs: [
        '스킨부스터는 피부 진피층에 유효 성분을 직접 전달하는 만큼, 정품 여부와 정량 사용이 무엇보다 중요합니다. 간혹 지나치게 저렴한 이벤트 가격의 경우 용량을 나누어 시술하거나 과도하게 희석하는 사례를 주의해야 합니다.',
        '메종 루미에르는 시술 직전 1인 프라이빗 스위트룸에서 고객님 눈앞에서 미개봉 정품 박스와 시린지를 직접 개봉해 확인시켜 드립니다.',
        '또한 피부 두께가 얇은 눈가와 볼 부위의 주입 깊이를 미세하게 조절하여 엠보싱과 멍을 최소화하는 섬세한 핸들링을 원칙으로 합니다.'
      ]
    },
    {
      id: 'j3', cat: 'PIGMENT & CARE', title: '기미·잡티 치료가 자꾸 재발하는 진짜 이유',
      summary: '단순히 강한 출력으로 색소를 태우기보다 피부 장벽과 혈관성 홍조를 함께 다스려야 합니다.',
      readTime: '3분 읽기', date: '2026.11',
      paragraphs: [
        '기미는 표피성 색소와 진피성 색소, 그리고 미세 혈관 확장이 복합적으로 얽혀 있는 경우가 많습니다. 이를 구분하지 않고 강한 출력의 레이저만 반복하면 오히려 염증 후 과색소침착(PIH)으로 더 짙어질 수 있습니다.',
        '시술 전 3D 다광원 피부 진단으로 색소의 깊이를 먼저 파악한 뒤, 피코슈어 프로 토닝과 제네시스 혈관 케어를 병행하면 주변 조직 손상 없이 맑은 톤을 유지할 수 있습니다.',
        '시술 후에는 보습 장벽 케어와 자외선 차단을 꾸준히 병행하는 것이 재발 방지의 핵심입니다.'
      ]
    }
  ],
  en: [
    {
      id: 'j1', cat: 'LIFTING GUIDE', title: 'Ultherapy vs. Thermage: Which Comes First for Your Face?',
      summary: 'Choosing between deep SMAS lifting and dermal collagen tightening depends on your facial anatomy.',
      readTime: '3 min read', date: '2026.11',
      paragraphs: [
        'One of the most frequent questions during consultations is whether Ultherapy or Thermage is better. Rather than competing, these two gold-standard devices target completely different anatomical layers.',
        'Ultherapy Prime reaches the 4.5mm SMAS layer with micro-focused ultrasound, lifting sagging jawlines and double chins. Thermage FLX delivers monopolar RF into the dermis to tighten thin skin and smooth fine lines.',
        'Patients with slim faces benefit from Thermage or custom low-energy mapping, while lower-face laxity responds best to Ultherapy first.'
      ]
    },
    {
      id: 'j2', cat: 'SKIN BOOSTER', title: 'Why Authentic Full-Dosage Matters in Skin Boosters',
      summary: 'Results in Rejuran and Juvelook depend on uncompromised concentration and 1-person 1-syringe protocol.',
      readTime: '2 min read', date: '2026.11',
      paragraphs: [
        'Because skin boosters are injected directly into the dermis, authenticity and full dosage are non-negotiable.',
        'At Maison Lumière, every sealed vial and syringe is unboxed right in front of you inside your private suite prior to treatment.',
        'Micro-depth adjustment around delicate under-eye and cheek zones minimizes bruising and accelerates recovery.'
      ]
    },
    {
      id: 'j3', cat: 'PIGMENT & CARE', title: 'Why Melasma Recurs—And How to Treat It Safely',
      summary: 'Managing dermal pigment alongside micro-vascular redness prevents post-inflammatory rebound.',
      readTime: '3 min read', date: '2026.11',
      paragraphs: [
        'Melasma often involves epidermal pigment, dermal melanin, and dilated micro-vessels together. Overly aggressive laser energy can trigger rebound pigmentation.',
        'By analyzing pigment depth with 3D imaging first and pairing PicoSure Pro with Laser Genesis, we clear tone gently without thermal damage.',
        'Consistent barrier hydration and UV protection complete long-term maintenance.'
      ]
    }
  ]
};

document.addEventListener('DOMContentLoaded', () => {
  let currentLang = 'ko';
  let activeCategory = 'lifting';
  let activeFeeCat = 'all';
  let activeProgramForReserve = '';
  let toastTimer = null;

  const header = document.getElementById('siteHeader');
  const demoRibbon = document.getElementById('demoRibbon');
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const programGrid = document.getElementById('programGrid');
  const tabBtns = document.querySelectorAll('.tab-btn');
  const modal = document.getElementById('programModal');
  const feeModal = document.getElementById('feeModal');
  const journalModal = document.getElementById('journalModal');
  const privacyModal = document.getElementById('privacyModal');
  const journalGrid = document.getElementById('journalGrid');
  const reservationForm = document.getElementById('reservationForm');
  const resProgram = document.getElementById('resProgram');
  const toastEl = document.getElementById('toast');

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

  // Demo Ribbon & Sticky Header
  document.getElementById('closeRibbonBtn')?.addEventListener('click', () => demoRibbon?.classList.add('hidden'));
  window.addEventListener('scroll', () => header?.classList.toggle('scrolled', window.scrollY > 24));

  // Mobile Drawer
  function toggleDrawer(forceOpen) {
    const isOpen = typeof forceOpen === 'boolean' ? forceOpen : !mobileDrawer.classList.contains('open');
    mobileDrawer.classList.toggle('open', isOpen);
    mobileDrawer.setAttribute('aria-hidden', String(!isOpen));
    mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
    document.body.style.overflow = isOpen ? 'hidden' : '';
  }
  mobileMenuBtn?.addEventListener('click', () => toggleDrawer());
  document.querySelectorAll('.mobile-link').forEach((l) => l.addEventListener('click', () => toggleDrawer(false)));

  // Programs Grid & Modal
  function renderPrograms(catKey) {
    activeCategory = catKey;
    const items = (PROGRAMS_DATA[currentLang] || PROGRAMS_DATA.ko)[catKey] || [];
    const moreLabel = currentLang === 'en' ? 'Details →' : '상세 보기 →';
    const durPrefix = currentLang === 'en' ? 'Time ' : '소요 ';

    programGrid.innerHTML = items.map((item) => `
      <article class="program-card" data-category="${catKey}" data-id="${item.id}" tabindex="0" role="button">
        <div>
          <span class="program-tag">${item.tag}</span>
          <h3>${item.title}</h3>
          <p>${item.desc}</p>
        </div>
        <div class="program-meta">
          <span>${durPrefix}${item.duration}</span>
          <span class="program-more">${moreLabel}</span>
        </div>
      </article>
    `).join('');

    programGrid.querySelectorAll('.program-card').forEach((card) => {
      const openFn = () => openProgramModal(card.dataset.category, card.dataset.id);
      card.addEventListener('click', openFn);
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openFn(); }
      });
    });
  }

  tabBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      tabBtns.forEach((b) => { b.classList.remove('active'); b.setAttribute('aria-selected', 'false'); });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');
      renderPrograms(btn.dataset.category);
    });
  });

  function openProgramModal(catKey, id) {
    const item = ((PROGRAMS_DATA[currentLang] || PROGRAMS_DATA.ko)[catKey] || []).find((p) => p.id === id);
    if (!item) return;
    activeProgramForReserve = item.optionValue;
    document.getElementById('modalCategory').textContent = catKey.toUpperCase();
    document.getElementById('modalTitle').textContent = item.title;
    document.getElementById('modalSubtitle').textContent = item.desc;
    const labels = currentLang === 'en' ? ['Duration', 'Comfort', 'Downtime'] : ['시술 시간', '통증 정도', '회복 기간'];
    document.getElementById('modalSpecs').innerHTML = `
      <div class="spec-box"><span>${labels[0]}</span><strong>${item.duration}</strong></div>
      <div class="spec-box"><span>${labels[1]}</span><strong>${item.pain}</strong></div>
      <div class="spec-box"><span>${labels[2]}</span><strong>${item.recovery}</strong></div>
    `;
    document.getElementById('modalPoints').innerHTML = item.points.map((pt) => `<li>${pt}</li>`).join('');
    document.getElementById('modalReserveBtn').textContent = currentLang === 'en' ? 'Book This Program' : '이 프로그램으로 상담 예약하기';
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeAllModals() {
    [modal, feeModal, journalModal, privacyModal].forEach((m) => {
      if (m?.classList.contains('open')) {
        m.classList.remove('open');
        m.setAttribute('aria-hidden', 'true');
      }
    });
    document.body.style.overflow = '';
  }

  function openModal(el) {
    if (!el) return;
    el.classList.add('open');
    el.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  document.getElementById('modalCloseBtn')?.addEventListener('click', closeAllModals);
  modal?.addEventListener('click', (e) => { if (e.target === modal) closeAllModals(); });
  document.getElementById('feeCloseBtn')?.addEventListener('click', closeAllModals);
  feeModal?.addEventListener('click', (e) => { if (e.target === feeModal) closeAllModals(); });
  document.getElementById('journalCloseBtn')?.addEventListener('click', closeAllModals);
  journalModal?.addEventListener('click', (e) => { if (e.target === journalModal) closeAllModals(); });
  document.getElementById('privacyCloseBtn')?.addEventListener('click', closeAllModals);
  privacyModal?.addEventListener('click', (e) => { if (e.target === privacyModal) closeAllModals(); });
  ['openPrivacyModalBtn', 'openPrivacyFooterBtn'].forEach((id) => {
    document.getElementById(id)?.addEventListener('click', () => openModal(privacyModal));
  });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeAllModals(); });

  function renderJournal() {
    if (!journalGrid) return;
    const list = JOURNAL_DATA[currentLang] || JOURNAL_DATA.ko;
    const readMore = currentLang === 'en' ? 'Read Article →' : '칼럼 읽기 →';
    journalGrid.innerHTML = list.map((j) => `
      <article class="journal-card" data-jid="${j.id}" tabindex="0" role="button">
        <div>
          <span class="journal-cat">${j.cat}</span>
          <h3>${j.title}</h3>
          <p>${j.summary}</p>
        </div>
        <div class="journal-foot">
          <span>${j.date} · ${j.readTime}</span>
          <strong>${readMore}</strong>
        </div>
      </article>
    `).join('');

    journalGrid.querySelectorAll('.journal-card').forEach((card) => {
      const openJ = () => {
        const item = (JOURNAL_DATA[currentLang] || JOURNAL_DATA.ko).find((x) => x.id === card.dataset.jid);
        if (!item || !journalModal) return;
        document.getElementById('journalModalCat').textContent = item.cat;
        document.getElementById('journalModalTitle').textContent = item.title;
        document.getElementById('journalModalMeta').textContent = `${currentLang === 'en' ? 'Dr. Seohyun Yoon' : '윤서현 대표원장'} · ${item.date} · ${item.readTime}`;
        document.getElementById('journalModalBody').innerHTML = item.paragraphs.map((p) => `<p>${p}</p>`).join('');
        journalModal.classList.add('open');
        journalModal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
      };
      card.addEventListener('click', openJ);
      card.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openJ(); } });
    });
  }

  document.getElementById('modalReserveBtn')?.addEventListener('click', () => {
    if (activeProgramForReserve && resProgram) resProgram.value = activeProgramForReserve;
    closeAllModals();
    document.getElementById('reservation')?.scrollIntoView({ behavior: 'smooth' });
    setTimeout(() => document.getElementById('resName')?.focus(), 450);
  });

  // Monthly Events 1-Click Reserve
  document.querySelectorAll('.event-reserve-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (resProgram && btn.dataset.program) resProgram.value = btn.dataset.program;
      document.getElementById('reservation')?.scrollIntoView({ behavior: 'smooth' });
      showToast(currentLang === 'en' ? 'Selected package added to reservation form.' : `"${btn.dataset.program}" 혜택이 상담 폼에 선택되었습니다.`);
    });
  });

  // 30-Sec Skin Self-Check Wizard (Bilingual)
  const scBody = document.getElementById('scBody');
  const scBadges = document.querySelectorAll('.sc-step-badge');
  const scState = { step: 1, concern: '', skinType: '', recovery: '' };

  function renderScStep(step) {
    scState.step = step;
    scBadges.forEach((b) => {
      const s = Number(b.dataset.step);
      b.classList.remove('active', 'done');
      if (s < step) b.classList.add('done');
      else if (s === step) b.classList.add('active');
    });
    if (!scBody) return;

    const isEn = currentLang === 'en';
    if (step === 1) {
      scBody.innerHTML = `
        <h3 class="sc-question">${isEn ? 'Q1. What is your primary skin concern?' : 'Q1. 현재 가장 개선하고 싶은 피부 고민은 무엇인가요?'}</h3>
        <div class="sc-options">
          <button type="button" class="sc-option-btn" data-val="lifting"><strong>${isEn ? 'Sagging · Jawline · Fine Lines' : '탄력 저하 · 이중턱 · 잔주름'}</strong><span>${isEn ? 'Lift and tighten facial contours' : '처진 턱선과 얼굴 윤곽을 끌어올리고 싶어요'}</span></button>
          <button type="button" class="sc-option-btn" data-val="booster"><strong>${isEn ? 'Dryness · Sensitivity · Texture' : '속건조 · 예민함 · 피부결'}</strong><span>${isEn ? 'Restore barrier & inner glow' : '푸석하고 민감해진 피부 장벽을 회복하고 싶어요'}</span></button>
          <button type="button" class="sc-option-btn" data-val="pigment"><strong>${isEn ? 'Melasma · Spots · Redness' : '기미 · 잡티 · 안면홍조'}</strong><span>${isEn ? 'Clear tone & calm flushing' : '칙칙한 피부톤과 붉은기를 맑게 정돈하고 싶어요'}</span></button>
          <button type="button" class="sc-option-btn" data-val="pore"><strong>${isEn ? 'Enlarged Pores · Acne Scars' : '넓은 모공 · 여드름 흉터'}</strong><span>${isEn ? 'Smooth bumpy texture & pores' : '나비존 모공과 패인 자국을 매끄럽게 채우고 싶어요'}</span></button>
        </div>`;
      scBody.querySelectorAll('.sc-option-btn').forEach((b) => b.addEventListener('click', () => { scState.concern = b.dataset.val; renderScStep(2); }));
    } else if (step === 2) {
      scBody.innerHTML = `
        <h3 class="sc-question">${isEn ? 'Q2. How would you describe your skin type?' : 'Q2. 평소 느끼시는 본인의 피부 타입에 가장 가까운 것은?'}</h3>
        <div class="sc-options">
          <button type="button" class="sc-option-btn" data-val="${isEn ? 'Dry' : '건성 · 속당김'}"><strong>${isEn ? 'Dry / Dehydrated' : '건성 · 속당김 피부'}</strong><span>${isEn ? 'Feels tight after cleansing' : '세안 후 금방 당기고 잔주름이 잘 생겨요'}</span></button>
          <button type="button" class="sc-option-btn" data-val="${isEn ? 'Oily' : '지성 · 피지과다'}"><strong>${isEn ? 'Oily / Sebum-prone' : '지성 · 피지 과다 피부'}</strong><span>${isEn ? 'Shiny T-zone & visible pores' : 'T존 유분이 많고 모공이 도드라져 보여요'}</span></button>
          <button type="button" class="sc-option-btn" data-val="${isEn ? 'Combination' : '복합성'}"><strong>${isEn ? 'Combination' : '복합성 피부'}</strong><span>${isEn ? 'Dry cheeks with oily T-zone' : '부위별로 건조함과 번들거림이 섞여 있어요'}</span></button>
          <button type="button" class="sc-option-btn" data-val="${isEn ? 'Sensitive' : '민감 · 홍조'}"><strong>${isEn ? 'Sensitive / Redness' : '민감성 · 홍조 피부'}</strong><span>${isEn ? 'Easily flushed or irritated' : '작은 자극에도 쉽게 붉어지고 따가워요'}</span></button>
        </div>`;
      scBody.querySelectorAll('.sc-option-btn').forEach((b) => b.addEventListener('click', () => { scState.skinType = b.dataset.val; renderScStep(3); }));
    } else if (step === 3) {
      scBody.innerHTML = `
        <h3 class="sc-question">${isEn ? 'Q3. Preferred downtime after treatment?' : 'Q3. 시술 후 원하시는 회복 기간(다운타임)은 어느 정도인가요?'}</h3>
        <div class="sc-options">
          <button type="button" class="sc-option-btn" data-val="${isEn ? 'Zero downtime' : '당일 일상 복귀'}"><strong>${isEn ? 'Immediate Return (Zero Downtime)' : '티 안 나게 즉시 일상 복귀'}</strong><span>${isEn ? 'Makeup & plans on the same day' : '당일 메이크업·약속이 가능했으면 좋겠어요'}</span></button>
          <button type="button" class="sc-option-btn" data-val="${isEn ? '1-2 days recovery' : '1~2일 가벼운 회복'}"><strong>${isEn ? '1–2 Days Light Recovery' : '1~2일 정도의 가벼운 회복'}</strong><span>${isEn ? 'Intensive care over a weekend' : '주말을 이용해 자연스럽게 회복할 수 있어요'}</span></button>
        </div>`;
      scBody.querySelectorAll('.sc-option-btn').forEach((b) => b.addEventListener('click', () => { scState.recovery = b.dataset.val; renderScStep(4); }));
    } else {
      const recMap = {
        lifting: { ko: ['울쎄라 프라임 + 써마지 FLX (울써마지)', '근막층(SMAS) 리프팅과 진피층 콜라겐 타이트닝을 결합해 무너진 턱선과 탄력을 동시에 회복합니다.'], en: ['Ultherapy Prime + Thermage FLX', 'Combines deep SMAS lifting and dermal collagen tightening for comprehensive facial contouring.'], prog: '울쎄라 프라임 · 써마지 리프팅' },
        booster: { ko: ['리쥬란 HB 플러스 + 엑소좀 진정 케어', '무너진 피부 장벽을 복원하고 속건조와 예민함을 빠르게 잠재워 맑은 속광을 채웁니다.'], en: ['Rejuran HB Plus + Exosome Care', 'Restores weakened skin barrier and calms sensitivity for a luminous inner glow.'], prog: '리쥬란 · 쥬베룩 스킨부스터' },
        pigment: { ko: ['피코슈어 프로 토닝 + 제네시스 케어', '자극 없이 멜라닌 색소와 붉은기를 동시에 정리해 티 나지 않게 맑은 피부톤을 완성합니다.'], en: ['PicoSure Pro Toning + Laser Genesis', 'Clears stubborn pigment and redness simultaneously with zero downtime.'], prog: '피코슈어 · 포텐자 색소/모공' },
        pore: { ko: ['포텐자 펌핑팁(쥬베룩) 집중 프로그램', '모공과 흉터 부위에 고주파 에너지와 콜라겐 부스터를 동시에 전달해 매끄러운 피부결을 되찾아 줍니다.'], en: ['Potenza Pumping RF + Juvelook', 'Delivers RF energy and collagen stimulator deep into pores and scars.'], prog: '피코슈어 · 포텐자 색소/모공' }
      };
      const r = recMap[scState.concern] || recMap.lifting;
      const [title, desc] = isEn ? r.en : r.ko;
      scBody.innerHTML = `
        <div class="sc-result-card">
          <p class="sc-result-tag">CUSTOMIZED RECOMMENDATION · ${scState.skinType} · ${scState.recovery}</p>
          <h3>${title}</h3>
          <p>${desc}</p>
          <div class="sc-result-actions">
            <button type="button" class="btn btn-primary" id="scReserveBtn">${isEn ? 'Book 1:1 Consultation' : '이 처방으로 1:1 상담 예약하기'}</button>
            <button type="button" class="btn btn-outline" id="scRetryBtn">${isEn ? 'Retake Check' : '다시 진단하기'}</button>
          </div>
        </div>`;
      document.getElementById('scReserveBtn')?.addEventListener('click', () => {
        if (resProgram) resProgram.value = r.prog;
        const memo = document.getElementById('resMemo');
        if (memo && !memo.value.trim()) memo.value = `[Skin Check] ${scState.skinType} / ${scState.recovery} / ${title}`;
        document.getElementById('reservation')?.scrollIntoView({ behavior: 'smooth' });
        showToast(isEn ? 'Recommendation applied to reservation form.' : '자가진단 맞춤 처방이 상담 폼에 자동 입력되었습니다.');
      });
      document.getElementById('scRetryBtn')?.addEventListener('click', () => renderScStep(1));
    }
  }

  // Fee Schedule Modal
  const feeTableBody = document.getElementById('feeTableBody');
  const feeSearchInput = document.getElementById('feeSearchInput');

  function renderFeeTable() {
    if (!feeTableBody) return;
    const q = (feeSearchInput?.value || '').trim().toLowerCase();
    const list = (FEE_ITEMS_DATA[currentLang] || FEE_ITEMS_DATA.ko).filter((item) =>
      (activeFeeCat === 'all' || item.cat === activeFeeCat) &&
      (!q || item.name.toLowerCase().includes(q) || item.catLabel.toLowerCase().includes(q))
    );
    feeTableBody.innerHTML = list.length
      ? list.map((i) => `<tr><td>${i.catLabel}</td><td>${i.name}</td><td>${i.price}</td><td>${i.note}</td></tr>`).join('')
      : `<tr><td colspan="4" style="text-align:center;padding:24px;">${currentLang === 'en' ? 'No matching items.' : '검색 결과가 없습니다.'}</td></tr>`;
  }

  document.getElementById('openFeeModalBtn')?.addEventListener('click', () => {
    renderFeeTable();
    feeModal?.classList.add('open');
    feeModal?.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  });
  document.querySelectorAll('.fee-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      document.querySelectorAll('.fee-chip').forEach((c) => c.classList.remove('active'));
      chip.classList.add('active');
      activeFeeCat = chip.dataset.feecat || 'all';
      renderFeeTable();
    });
  });
  feeSearchInput?.addEventListener('input', renderFeeTable);

  // FAQ Accordion
  document.querySelectorAll('.faq-q').forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      const isOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item').forEach((i) => {
        i.classList.remove('open');
        i.querySelector('.faq-q')?.setAttribute('aria-expanded', 'false');
      });
      if (!isOpen) { item.classList.add('open'); btn.setAttribute('aria-expanded', 'true'); }
    });
  });

  // Address Copy, Kakao & Top
  document.getElementById('copyAddressBtn')?.addEventListener('click', async () => {
    const addr = currentLang === 'en' ? '4F, 412 Apgujeong-ro, Gangnam-gu, Seoul' : '서울특별시 강남구 압구정로 412, 메종 루미에르 타워 4F';
    try { await navigator.clipboard.writeText(addr); } catch (_) {}
    showToast(currentLang === 'en' ? 'Clinic address copied!' : '병원 주소가 클립보드에 복사되었습니다.');
  });

  let activeKakaoUrl = '';
  const kakaoNotice = () => {
    if (activeKakaoUrl && /^https?:\/\//i.test(activeKakaoUrl)) {
      window.open(activeKakaoUrl, '_blank', 'noopener');
      return;
    }
    showToast(currentLang === 'en' ? 'Demo mode: KakaoTalk channel URL connects on launch.' : '데모 샘플입니다. 실제 납품 시 병원 카카오톡 채널 URL이 연결됩니다.');
  };
  ['kakaoConsultBtn', 'dockKakaoBtn', 'mbbKakaoBtn'].forEach((id) => document.getElementById(id)?.addEventListener('click', kakaoNotice));
  document.getElementById('scrollTopBtn')?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  // Reservation UX helpers: min date = today, auto-hyphen phone
  const resDateInput = document.getElementById('resDate');
  if (resDateInput) resDateInput.min = new Date().toISOString().split('T')[0];
  document.getElementById('resPhone')?.addEventListener('input', (e) => {
    const digits = e.target.value.replace(/\D/g, '').slice(0, 11);
    if (digits.length <= 3) e.target.value = digits;
    else if (digits.length <= 7) e.target.value = `${digits.slice(0, 3)}-${digits.slice(3)}`;
    else e.target.value = `${digits.slice(0, 3)}-${digits.slice(3, 7)}-${digits.slice(7)}`;
  });

  // Reservation Submit (Real Local Backend + Static Fallback)
  reservationForm?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = document.getElementById('resName').value.trim();
    const phone = document.getElementById('resPhone').value.trim();
    const program = resProgram?.value || '';
    const date = document.getElementById('resDate')?.value || '';
    const memo = document.getElementById('resMemo')?.value.trim() || '';
    const agree = document.getElementById('resAgree').checked;

    if (!name) { showToast(currentLang === 'en' ? 'Please enter your name.' : '성함을 입력해 주세요.'); return; }
    if (!phone || phone.replace(/[^0-9]/g, '').length < 8) { showToast(currentLang === 'en' ? 'Please enter a valid phone number.' : '올바른 연락처를 입력해 주세요.'); return; }
    if (!agree) { showToast(currentLang === 'en' ? 'Please agree to privacy policy.' : '개인정보 수집 및 이용 동의가 필요합니다.'); return; }

    try {
      const res = await fetch('/api/reservation', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, phone, program, date, memo })
      });
      if (res.ok) {
        showToast(currentLang === 'en' ? `Thank you, ${name}. Your inquiry is saved!` : `${name}님, 상담 예약이 정상 접수되었습니다.`);
        reservationForm.reset();
        document.getElementById('refreshInboxBtn')?.click();
        return;
      }
    } catch (_) {}

    showToast(currentLang === 'en' ? `Thank you, ${name}. Consultation request received.` : `${name}님, 상담 예약 신청이 접수되었습니다. 곧 연락드리겠습니다.`);
    reservationForm.reset();
  });

  // Full-Page KR / EN Language Switcher
  function applyLanguage(lang) {
    currentLang = lang;
    const dict = I18N_TEXT[lang] || I18N_TEXT.ko;
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.dataset.i18n;
      if (dict[key]) el.innerHTML = dict[key];
    });
    const resName = document.getElementById('resName');
    const resMemo = document.getElementById('resMemo');
    if (resName) resName.placeholder = lang === 'en' ? 'Jane Doe' : '홍길동';
    if (resMemo) resMemo.placeholder = lang === 'en' ? 'Share your skin concerns or preferred time.' : '예: 턱선 탄력과 잔주름이 고민입니다. 평일 오후 방문을 희망합니다.';

    renderPrograms(activeCategory);
    renderScStep(scState.step);
    renderFeeTable();
    renderJournal();
    if (lang === 'ko' && typeof reapplySavedCustom === 'function') reapplySavedCustom();
  }

  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.lang-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      applyLanguage(btn.dataset.lang || 'ko');
      showToast(btn.dataset.lang === 'en' ? 'Switched to English (Full Page)' : '한국어 전체 모드로 전환되었습니다.');
    });
  });

  // Reveal Observer
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); }
    });
  }, { threshold: 0.1 });
  document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

  // Initial Render
  renderPrograms('lifting');
  renderScStep(1);
  renderJournal();

  // Local-Only Control Room
  const host = window.location.hostname;
  const isLocalEnv = !host || host === 'localhost' || host === '127.0.0.1' ||
    host.startsWith('192.168.') || host.startsWith('10.') ||
    /^172\.(1[6-9]|2\d|3[01])\./.test(host) || window.location.protocol === 'file:';

  const controlDrawer = document.getElementById('controlDrawer');
  const openControlBtns = [
    document.getElementById('openControlRoomTopBtn'),
    document.getElementById('dockControlBtn'),
    document.getElementById('mbbControlBtn')
  ].filter(Boolean);

  if (!isLocalEnv) {
    openControlBtns.forEach((b) => { b.style.display = 'none'; });
    if (controlDrawer) controlDrawer.style.display = 'none';
  }

  const toggleControlDrawer = (forceOpen) => {
    if (!controlDrawer) return;
    const isOpen = typeof forceOpen === 'boolean' ? forceOpen : !controlDrawer.classList.contains('open');
    controlDrawer.classList.toggle('open', isOpen);
    document.body.classList.toggle('control-sidebar-open', isOpen);
    controlDrawer.setAttribute('aria-hidden', String(!isOpen));
  };

  openControlBtns.forEach((b) => b.addEventListener('click', () => toggleControlDrawer(true)));
  document.getElementById('closeControlBtn')?.addEventListener('click', () => toggleControlDrawer(false));
  if (isLocalEnv && window.innerWidth >= 1100) toggleControlDrawer(true);

  document.querySelectorAll('.cd-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.cd-tab').forEach((t) => t.classList.remove('active'));
      document.querySelectorAll('.cd-pane').forEach((p) => p.classList.remove('active'));
      tab.classList.add('active');
      const map = { agents: 'cdPaneAgents', inbox: 'cdPaneInbox', editor: 'cdPaneEditor', checklist: 'cdPaneChecklist' };
      document.getElementById(map[tab.dataset.cdtab] || 'cdPaneAgents')?.classList.add('active');
      if (tab.dataset.cdtab === 'inbox') loadReservationInbox();
    });
  });

  // Control Room Reservation Inbox (GET /api/reservations)
  async function loadReservationInbox() {
    const inboxList = document.getElementById('cdInboxList');
    const inboxCount = document.getElementById('cdInboxCount');
    if (!inboxList) return;
    try {
      const res = await fetch('/api/reservations');
      if (!res.ok) throw new Error('HTTP ' + res.status);
      const data = await res.json();
      const items = (data.items || []).slice().reverse();
      if (inboxCount) inboxCount.textContent = String(items.length);
      inboxList.innerHTML = items.length
        ? items.map((it) => `
            <div class="cd-inbox-item">
              <div class="cd-inbox-item-top"><span>${escapeHtml(it.name)} (${escapeHtml(it.phone)})</span><span>${escapeHtml(it.createdAt || '')}</span></div>
              <div class="cd-inbox-item-meta">${escapeHtml(it.program || '-')}${it.date ? ' · 희망일: ' + escapeHtml(it.date) : ''}</div>
              ${it.memo ? `<div class="cd-inbox-item-memo">${escapeHtml(it.memo)}</div>` : ''}
            </div>
          `).join('')
        : '<p class="cd-help">접수된 상담 예약이 아직 없습니다.</p>';
    } catch (_) {
      inboxList.innerHTML = '<p class="cd-help">로컬 서버(serve.ps1) 실행 시 예약 내역이 표시됩니다.</p>';
    }
  }
  document.getElementById('refreshInboxBtn')?.addEventListener('click', loadReservationInbox);
  loadReservationInbox();

  const mobilePreviewBtn = document.getElementById('toggleMobilePreviewBtn');
  mobilePreviewBtn?.addEventListener('click', () => {
    const active = document.body.classList.toggle('mobile-preview-mode');
    mobilePreviewBtn.classList.toggle('active', active);
    showToast(active ? '모바일 폭(390px) 미리보기 활성화' : '데스크톱 기본 화면으로 복귀');
  });

  const AGENTS = [
    { name: '1. 📋 기획·벤치마킹', state: '완료', waiting: false, task: '전체 KR/EN 다국어 카피 · 비급여 표 · FAQ 반영' },
    { name: '2. 🎨 UI·모션', state: '완료', waiting: false, task: '4단계 프로세스 · 아코디언 · 모달/반응형 점검 완료' },
    { name: '3. ⚙️ 서버·기능', state: '완료', waiting: false, task: 'serve.ps1 /api/reservation 백엔드 연동 완료' },
    { name: '4. 🛡️ 검수·보안', state: '완료', waiting: false, task: '중복 리스너 통합 · Escape 모달 · 경로보안 점검' }
  ];

  const cdAgentsGrid = document.getElementById('cdAgentsGrid');
  const cdActivityLog = document.getElementById('cdActivityLog');
  const approvalStatusPill = document.getElementById('approvalStatusPill');
  const approvalDesc = document.getElementById('approvalDesc');
  const simulateApprovalBtn = document.getElementById('simulateApprovalBtn');
  let pendingApproval = false;

  const addLog = (text) => {
    if (!cdActivityLog) return;
    const li = document.createElement('li');
    li.textContent = `[${new Date().toTimeString().slice(0, 8)}] ${text}`;
    cdActivityLog.prepend(li);
  };

  const renderAgents = () => {
    if (!cdAgentsGrid) return;
    cdAgentsGrid.innerHTML = AGENTS.map((ag) => `
      <div class="cd-agent-card">
        <div class="cd-agent-top">
          <span class="cd-agent-name">${ag.name}</span>
          <span class="cd-agent-state ${ag.waiting ? 'waiting' : ''}">${ag.state}</span>
        </div>
        <div class="cd-agent-task">${ag.task}</div>
      </div>
    `).join('');
  };

  renderAgents();
  addLog('🧭 팀장: 전체 KR/EN 번역 및 백엔드(/api/reservation) 점검 완료');

  simulateApprovalBtn?.addEventListener('click', () => {
    if (!pendingApproval) {
      pendingApproval = true;
      AGENTS[2].state = '결재 대기';
      AGENTS[2].waiting = true;
      AGENTS[2].task = '외부 Vercel 배포 및 도메인 연결 사전 승인 대기';
      renderAgents();
      if (approvalStatusPill) approvalStatusPill.textContent = '대기 1건';
      if (approvalDesc) approvalDesc.textContent = '안건: Vercel 외부 배포 및 도메인 연결. 승인하시겠습니까?';
      simulateApprovalBtn.textContent = '✅ 사장님 결재 승인';
      addLog('🚨 결재 상신: 외부 배포 승인 요청 → 사장님 결재 대기');
    } else {
      pendingApproval = false;
      AGENTS[2].state = '승인 완료';
      AGENTS[2].waiting = false;
      AGENTS[2].task = '사장님 승인 확인 · 배포 준비 완료';
      renderAgents();
      if (approvalStatusPill) approvalStatusPill.textContent = '승인 완료';
      if (approvalDesc) approvalDesc.textContent = '사장님 승인이 완료되었습니다.';
      simulateApprovalBtn.textContent = '결재 테스트 상신';
      addLog('✅ 사장님 승인 완료 → 3번 에이전트 작업 허가');
    }
  });

  document.getElementById('resetLogBtn')?.addEventListener('click', () => {
    if (cdActivityLog) cdActivityLog.innerHTML = '';
    addLog('활동 로그가 초기화되었습니다.');
  });

  // Live Customizer & Client Handoff Config
  const STORAGE_KEY = 'luminous_clinic_custom_v1';
  const DEFAULTS = {
    brandKo: '메종 루미에르 피부과의원',
    brandEn: 'MAISON LUMIÈRE',
    heroTitle: '빛이 머무는 피부 본연의 결',
    phone: '02-540-0000',
    director: '윤서현',
    bizNo: '000-00-00000',
    address: '서울특별시 강남구 압구정로 412, 메종 루미에르 타워 4F',
    kakaoUrl: '',
    gold: '#A88963'
  };
  let selectedGold = DEFAULTS.gold;

  const syncEditorInputs = (cfg) => {
    const fieldMap = {
      editBrandKo: cfg.brandKo,
      editBrandEn: cfg.brandEn,
      editHeroTitle: cfg.heroTitle,
      editPhone: cfg.phone,
      editDirector: cfg.director,
      editBizNo: cfg.bizNo,
      editAddress: cfg.address,
      editKakaoUrl: cfg.kakaoUrl
    };
    Object.entries(fieldMap).forEach(([id, val]) => {
      const el = document.getElementById(id);
      if (el) el.value = val ?? '';
    });
    selectedGold = cfg.gold || DEFAULTS.gold;
    document.querySelectorAll('.swatch').forEach((s) => s.classList.toggle('active', s.dataset.gold === selectedGold));
  };

  const readEditorConfig = () => ({
    brandKo: document.getElementById('editBrandKo')?.value.trim() || DEFAULTS.brandKo,
    brandEn: document.getElementById('editBrandEn')?.value.trim() || DEFAULTS.brandEn,
    heroTitle: document.getElementById('editHeroTitle')?.value.trim() || DEFAULTS.heroTitle,
    phone: document.getElementById('editPhone')?.value.trim() || DEFAULTS.phone,
    director: document.getElementById('editDirector')?.value.trim() || DEFAULTS.director,
    bizNo: document.getElementById('editBizNo')?.value.trim() || DEFAULTS.bizNo,
    address: document.getElementById('editAddress')?.value.trim() || DEFAULTS.address,
    kakaoUrl: document.getElementById('editKakaoUrl')?.value.trim() || '',
    gold: selectedGold
  });

  const applyCustomSettings = (cfg) => {
    document.querySelector('.brand-ko').textContent = cfg.brandKo;
    document.querySelector('.brand-en').textContent = cfg.brandEn;
    document.querySelector('.hero-title').textContent = cfg.heroTitle;
    document.querySelector('.phone-highlight').textContent = cfg.phone;
    document.querySelectorAll('a[href^="tel:"]').forEach((a) => { a.href = `tel:${cfg.phone}`; });
    const ft1 = document.querySelector('[data-i18n="ft_info1"]');
    const ft2 = document.querySelector('[data-i18n="ft_info2"]');
    if (ft1) ft1.textContent = `상호명: ${cfg.brandKo} | 대표원장: ${cfg.director} | 사업자등록번호: ${cfg.bizNo}`;
    if (ft2) ft2.textContent = `주소: ${cfg.address} | 대표전화: ${cfg.phone}`;
    const addrEl = document.getElementById('clinicAddressText');
    if (addrEl) {
      const sub = addrEl.querySelector('small')?.outerHTML || '';
      addrEl.innerHTML = `${escapeHtml(cfg.address)}${sub ? '<br />' + sub : ''}`;
    }
    activeKakaoUrl = cfg.kakaoUrl || '';
    document.documentElement.style.setProperty('--gold', cfg.gold);
  };

  function reapplySavedCustom() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
      if (saved) applyCustomSettings({ ...DEFAULTS, ...saved });
    } catch (_) {}
  }

  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
    const initialCfg = saved ? { ...DEFAULTS, ...saved } : DEFAULTS;
    applyCustomSettings(initialCfg);
    syncEditorInputs(initialCfg);
  } catch (_) {}

  document.querySelectorAll('.swatch').forEach((sw) => {
    sw.addEventListener('click', () => {
      selectedGold = sw.dataset.gold;
      document.querySelectorAll('.swatch').forEach((s) => s.classList.remove('active'));
      sw.classList.add('active');
      document.documentElement.style.setProperty('--gold', selectedGold);
    });
  });

  document.getElementById('saveCustomBtn')?.addEventListener('click', () => {
    const cfg = readEditorConfig();
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cfg));
    applyCustomSettings(cfg);
    addLog(`🎨 실시간 수정 적용: ${cfg.brandKo}`);
    showToast('변경사항이 현재 화면과 브라우저에 저장되었습니다.');
  });

  document.getElementById('exportCustomBtn')?.addEventListener('click', async () => {
    const cfg = readEditorConfig();
    try {
      await navigator.clipboard.writeText(JSON.stringify(cfg, null, 2));
      showToast('현재 커스텀 설정 JSON이 클립보드에 복사되었습니다.');
    } catch (_) { showToast('클립보드 복사가 차단되었습니다.'); }
  });

  document.getElementById('resetCustomBtn')?.addEventListener('click', () => {
    localStorage.removeItem(STORAGE_KEY);
    applyCustomSettings(DEFAULTS);
    syncEditorInputs(DEFAULTS);
    addLog('🔄 실시간 수정기가 기본값으로 복원되었습니다.');
    showToast('기본값으로 복원되었습니다.');
  });

  // Persist handoff checklist state
  const HANDOFF_KEY = 'luminous_handoff_chk_v1';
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
