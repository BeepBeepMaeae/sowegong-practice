// 2024 기말 족보 PDF 11쪽의 실제 문항. 기존 문항과 중복되지 않는 항목만 수록한다.
globalThis.QUESTIONS_FINAL_NEW_24B = [
  {
    id: 'final-24b-dip-tf',
    page: null, lecture: 'F06', pdfPage: 68, slidePage: 75,
    topic: '의존 역전 원칙', type: 'boolean', englishOriginal: true,
    promptEn: 'DIP suggests that a class should use another class because the referenced class has a specific implementation.',
    prompt: 'DIP에 따르면 구체 기능을 구현하는 클래스를 직접 참조하는 것이 바람직하다.',
    answer: false,
    explanation: 'DIP에서는 구체 구현 클래스 대신 추상화나 인터페이스에 의존한다.',
    source: '2024 기말2 족보 PDF 2쪽; 아키텍처 구조 설계 PDF 68쪽',
    sourcePdf: '자료/소웨공/족보 사진/기말_고사_-_24_기말2.pdf',
    sourcePage: 2
  },
  {
    id: 'final-24b-ieee29119',
    page: null,
    lecture: 'F16',
    pdfPage: 42,
    slidePage: 42,
    topic: 'IEEE 29119 조합 테스트',
    type: 'choice',
    englishOriginal: true,
    promptEn: 'Which of the following does not correspond to the combinatorial testing method presented in IEEE 29119?',
    prompt: '다음 중 IEEE 29119에서 제시하는 조합 테스트 방법에 해당하지 않는 것은?',
    optionsEn: ['Each choice testing', 'Base choice testing', 'Pair-wise testing', 'Every choice testing'],
    optionsKo: ['각 선택값 테스트', '기본 선택 테스트', '쌍별 조합 테스트', '모든 선택 테스트'],
    options: ['Each choice', 'Base choice', 'Pair-wise', 'Every choice'],
    answer: 3,
    explanation: '「16-블랙박스테스트.pdf」 PDF 42쪽(슬라이드 42쪽)은 조합 테스트 유형으로 each choice, base choice, pair-wise, all combinations를 제시한다. every choice는 이 목록의 유형이 아니다. 2024 기말 족보 PDF 11쪽의 보기와 질문을 옮겼으며, 족보 사진에는 정답 표시가 없어 강의자료로 판정했다.',
    source: '2024 기말 족보 PDF 11쪽; 16-블랙박스테스트.pdf PDF 42쪽',
    sourcePdf: '자료/소웨공/족보 사진/기말_고사_-_24_기말2.pdf',
    sourcePage: 11
  }
];
