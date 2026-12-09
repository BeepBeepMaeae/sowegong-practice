(() => {
  const selected = {
    5: [1, 5, 6, 7], 6: [1, 2, 8], 7: [1, 3], 8: [2, 5], 9: [1, 3, 5],
    10: [2, 5], 11: [2, 5], 12: [1, 3, 7], 13: [1, 3], 14: [1, 3, 4],
    15: [2, 8], 16: [1, 5], 17: [1, 4], 18: [1, 4], 19: [1, 4]
  };
  const retained = [
    ...globalThis.GONGJAKBAL_FINAL_QUESTIONS_A,
    ...globalThis.GONGJAKBAL_FINAL_QUESTIONS_B,
    ...globalThis.GONGJAKBAL_FINAL_QUESTIONS_C
  ].filter((question) => selected[question.page]?.includes(Number(question.id.split('-').at(-1))));

  globalThis.GONGJAKBAL_CHOICE_QUESTIONS = [...retained,
    {
      id: 'gjb-report-pdf', unit: 9, page: 9, topic: 'PDF 접근성',
      prompt: '공개용 PDF를 내보낼 때 검색과 접근성을 함께 점검하는 방법으로 옳은 것은?',
      options: ['OCR로 검색되면 읽기 순서 점검을 생략한다.', '문서 구조 태그와 읽기 순서를 점검한다.', '인쇄 설정에서 해상도를 높여 대체 텍스트를 대신한다.', '제목은 글꼴 크기로만 구분해도 제목 계층이 전달된다.'],
      correct: [1],
      optionExplanations: ['텍스트 검색과 논리적 읽기 순서는 별도 점검 항목이다.', '보조 기술이 구조에 따라 탐색하고 읽도록 돕는다.', '해상도를 높여도 그림의 의미가 텍스트로 전달되지 않는다.', '시각적 크기와 구조상 제목 표시는 별개다.'],
      explanation: '수강생 후기의 PDF 주제를 재구성했다. 리뷰 9쪽의 접근성 원칙을 적용한다.'
    },
    {
      id: 'gjb-report-web', unit: 9, page: 9, topic: '문서 웹 배포',
      prompt: '여러 사람이 관리하는 사용 설명서를 웹에 배포하려 한다. 배포 전후 과정에서 적절한 조치는?',
      options: ['이전 버전의 내용을 최신 버전으로 덮고 링크를 통합한다.', '최신 빌드가 끝나면 브랜치 검토와 게시 URL 확인을 생략한다.', '대표 페이지의 제목 계층과 링크를 검증한다.', '변경 리뷰와 자동 검사를 거친 뒤 실제 게시 주소에서 결과를 확인한다.'],
      correct: [2, 3],
      optionExplanations: ['버전에 맞는 설명서가 필요한 사용자가 있다.', '빌드 성공은 내용 리뷰나 게시 검증을 대신하지 않는다.', '구조와 링크를 점검하면 탐색 오류를 발견할 수 있다.', '문서 변경 검토와 실제 배포 상태를 각각 확인한다.'],
      explanation: '수강생 후기의 문서 웹 배포 주제를 재구성했다. 리뷰 9쪽은 리뷰·CI·배포를 연결하고 접근성을 다룬다.'
    },
    {
      id: 'gjb-report-data-ink', unit: 12, page: 12, topic: '데이터 잉크',
      prompt: '부서별 수치를 비교하는 막대그래프에서 데이터 잉크 원칙에 따른 수정은?',
      options: ['막대 길이는 그대로 두고 배경 그림자와 장식 테두리를 줄인다.', '비교에 필요한 축 단위부터 제거한다.', '막대의 길이 차이를 입체 그림자로 강조한다.', '막대 대신 범주별 그림 아이콘의 면적으로 값을 나타낸다.'],
      correct: [0],
      optionExplanations: ['수치를 전달하는 요소를 유지하고 정보량이 없는 장식을 덜어낸다.', '단위가 없으면 값의 의미를 해석하기 어렵다.', '그림자가 수치 비교를 더 정확하게 만들지는 않는다.', '공통 기준선 위 길이 비교보다 면적 판단이 어렵다.'],
      explanation: '수강생 후기의 데이터 잉크 주제를 재구성했다. 리뷰 12쪽의 시각적 인코딩을 관련 개념으로 볼 수 있다.'
    },
    {
      id: 'gjb-report-latex', unit: 20, page: null, topic: 'LaTeX 그림 배치',
      sourceSection: '부유 객체(floating objects)를 처리하는 원론적인 방법',
      prompt: 'LaTeX의 figure 위치 지정자에 대한 설명으로 옳은 것은?',
      options: ['t는 본문에서 그림이 처음 참조된 문장 옆에 배치한다.', 'p는 부유 객체 전용 페이지를 배치 후보로 둔다.', 'h는 float 패키지의 H와 같은 강제 고정이다.', '!는 일부 내부 배치 제한을 완화한다.'],
      correct: [1, 3],
      optionExplanations: ['t는 페이지 상단을 배치 후보로 둔다.', 'p는 부유 객체 전용 페이지를 허용한다.', 'h는 현재 위치에 가깝게 두는 후보다. H는 강제 고정이다.', '!는 내부 제한을 완화해 배치를 시도한다.'],
      explanation: 'h·t·b·p는 배치 후보를 지정한다. H는 float 패키지를 사용해 현재 위치에 고정한다.'
    }
  ];
})();
