// 시험 족보에는 있으나 제공된 소웨공 강의자료에서 직접 확인되지 않은 두 문항.
globalThis.QUESTIONS_FINAL_UNMAPPED = [
  {
    id: 'final-24-q22', page: null, topic: '결함 밀도', type: 'blank',
    englishOriginal: true,
    promptEn: 'What is the number of defects found per unit size (e.g., KLOC) called?',
    prompt: 'KLOC 같은 크기 단위당 발견된 결함 수를 무엇이라고 하는가?',
    answer: 'Defect density', aliases: ['defect densities', '결함 밀도', '결함밀도'],
    explanation: '크기 단위당 결함 수를 defect density(결함 밀도)라고 한다. 제공된 강의자료에서는 직접 설명하는 페이지를 확인하지 못했다.',
    source: '2024 기말 족보 원문 PDF 5쪽; 강의자료 직접 근거 없음',
    sourcePdf: '자료/소웨공/족보 사진/기말_고사_-_24_기말.pdf', sourcePage: 5
  },
  {
    id: 'final-24-q26', page: null, topic: 'IEEE 1028 리뷰 유형', type: 'choice',
    englishOriginal: true,
    promptEn: 'Which of the following is NOT a type of review defined in IEEE 1028?',
    prompt: '다음 중 IEEE 1028이 별도 유형으로 정의한 리뷰에 해당하지 않는 것은?',
    optionsEn: ['Audit', 'Walk-through', 'Peer review', 'Inspection'],
    optionsKo: ['감사', '워크스루', '동료 검토', '인스펙션'],
    options: ['Audit', 'Walk-through', 'Peer review', 'Inspection'], answer: 2,
    explanation: 'IEEE 1028-2008은 management review, technical review, inspection, walk-through, audit를 정의한다. Peer review는 폭넓은 검토 방식의 이름이지만 이 다섯 유형 중 별도의 명칭은 아니다. 제공된 강의자료에서 직접 설명하는 페이지는 찾지 못했다. 근거: https://standards.ieee.org/ieee/1028/4402/',
    source: '2024 기말 족보 원문 PDF 6쪽; IEEE 1028-2008 공식 소개',
    sourcePdf: '자료/소웨공/족보 사진/기말_고사_-_24_기말.pdf', sourcePage: 6
  }
];
