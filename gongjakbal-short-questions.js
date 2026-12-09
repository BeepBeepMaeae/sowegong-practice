// One term or one line of LaTeX per answer.
(() => {
  const floats = '부유 객체(floating objects)를 처리하는 원론적인 방법';
  const references = '내부 상호 참조(cross-referencing) 및 참조문헌 관리 원리';
  const graphics = '그래픽 패키지(graphicx) 활용법 및 이미지 삽입 기법';
  const tables = '표(table) 작성법, 배치 전략 및 추천 패키지';
  const math = '수식(mathematics) 표기법 핵심과 10가지 실습 예제';
  const rows = [
    [null, '그림 배치', 'LaTeX에서 부유 객체 전용 페이지를 허용하는 위치 지정자 한 글자를 쓰세요.', 'p',
      'p는 본문 텍스트 없이 부유 객체를 배치하는 전용 페이지를 허용합니다.', ['[p]'], floats],
    [null, '그림 배치', 'float 패키지를 불러왔다. 그림을 선언한 위치에 강제로 고정하는 대문자 위치 지정자 한 글자를 쓰세요.', 'H',
      '[H]는 현재 위치에 고정합니다. 소문자 h는 현재 위치에 가까운 배치를 시도합니다.', ['[H]'], floats],
    [null, '상호 참조', '식별자 fig:setup을 가진 그림의 번호를 출력하는 LaTeX 명령 한 줄을 쓰세요.', '\\ref{fig:setup}',
      '\\ref는 대상 번호를 출력합니다. \\pageref는 대상이 놓인 페이지 번호를 출력합니다.', [], references],
    [null, '상호 참조', '식별자 tab:results를 가진 표가 놓인 페이지 번호를 출력하는 LaTeX 명령 한 줄을 쓰세요.', '\\pageref{tab:results}',
      '\\pageref에 표의 레이블을 넘기면 표가 위치한 페이지의 번호가 출력됩니다.', [], references],
    [null, '상호 참조', '그림에 fig:setup이라는 참조용 키를 선언하는 LaTeX 명령 한 줄을 쓰세요.', '\\label{fig:setup}',
      '그림 번호를 참조하려면 \\caption 뒤에 \\label을 넣습니다.', [], references],
    [null, '문헌 인용', 'BibTeX 문헌 키 smith2025를 본문에서 인용하는 LaTeX 명령 한 줄을 쓰세요.', '\\cite{smith2025}',
      '\\cite의 중괄호 안에 .bib에 등록된 문헌 키를 넣습니다.', [], references],
    [null, '그림 삽입', 'graphicx를 불러왔다. fig1.pdf를 옵션 없이 삽입하는 LaTeX 명령 한 줄을 쓰세요.', '\\includegraphics{fig1.pdf}',
      '\\includegraphics의 필수 인수는 파일명입니다. graphicx가 처리하며 확장자를 생략한 \\includegraphics{fig1}도 가능합니다.', ['\\includegraphics{fig1}'], graphics],
    [null, '패키지 불러오기', '문서의 프리앰블에서 graphicx를 불러오는 LaTeX 명령 한 줄을 쓰세요.', '\\usepackage{graphicx}',
      '\\usepackage의 중괄호 안에 로드할 패키지 이름을 적습니다.', [], graphics],
    [null, '표 조판', 'booktabs에서 표의 맨 위 가로선을 넣는 LaTeX 명령 하나를 쓰세요.', '\\toprule',
      'booktabs의 위쪽 가로선은 \\toprule, 중간선은 \\midrule, 아래쪽 선은 \\bottomrule입니다.', [], tables],
    [null, '인라인 수식', '달러 기호를 구분자로 써서 x+1을 인라인 수식으로 감싸세요.', '$x+1$',
      '한 쌍의 달러 기호는 본문 줄 안에서 수식 모드를 엽니다.', ['$ x+1 $', '$x + 1$', '$ x + 1 $'], math],
    [null, '분수 명령', '수식 구분 기호를 생략하고, frac 명령에 중괄호로 분자 1과 분모 n을 넣으세요.', '\\frac{1}{n}',
      '\\frac는 첫 번째 인수를 분자, 두 번째 인수를 분모로 조판합니다.', ['\\frac {1}{n}', '\\frac{1} {n}', '\\frac {1} {n}'], math],
    [null, '아래첨자', '수식 모드에서 x에 한 글자 아래첨자 i를 붙이는 문법을 쓰세요. 수식 구분자는 생략하세요.', 'x_i',
      '밑줄 기호가 아래첨자를 시작합니다. 한 글자도 중괄호로 묶을 수 있습니다.', ['x_{i}', 'x _ i', 'x _ {i}'], math],
    [null, '위첨자', '수식 모드에서 e의 지수가 −z가 되게 쓰세요. 수식 구분자는 생략하세요.', 'e^{-z}',
      '캐럿 기호는 위첨자를 시작합니다. −z 전체를 위첨자로 만들려면 중괄호로 묶습니다.', ['e^{ -z }', 'e^{ - z }', 'e^{−z}'], math],
    [null, '수식 환경', '자동 번호가 붙는 한 줄짜리 독립 수식의 LaTeX 환경 이름만 쓰세요.', 'equation',
      'equation 환경에서 수식이 독립된 줄에 배치되고 번호가 붙습니다.', [], math],
    [5, '연구 윤리', '실측값 중 불리한 값만 의도적으로 빼서 결론을 왜곡했다. 해당 부정행위의 이름은?', '변조',
      '실제로 얻은 결과를 의도적으로 누락하거나 바꿔 해석을 왜곡하면 변조입니다.', ['falsification', '데이터 변조', '결과 변조']],
    [6, '매체 풍요도', '팀원 모두가 목표는 같게 이해하지만 결정에 필요한 비용 자료가 없다. 매체 풍요도 이론에서 이런 문제의 이름은?', '불확실성',
      '해석 차이가 아니라 정보 부족이므로 불확실성(uncertainty)입니다.', ['uncertainty', '정보 부족']],
    [8, '기술 문서 구성', '핵심 결론을 먼저 제시하고 세부 설명을 뒤에 붙이는 글쓰기 구조의 이름은?', '역피라미드',
      '역피라미드는 중요한 내용을 앞에 놓아 독자가 핵심을 빠르게 찾도록 돕습니다.', ['역 피라미드', '역피라미드 구조', 'inverted pyramid']],
    [9, '웹 접근성', '화면 읽기 도구가 이미지의 핵심 의미를 전달하도록 이미지에 붙이는 텍스트는?', '대체 텍스트',
      '대체 텍스트는 이미지를 볼 수 없는 독자에게 그림의 내용을 전달합니다.', ['대체텍스트', 'alt text', 'alt-text', 'alt']],
    [14, '이력서', '이력서에 넣을 경험과 성과를 채용 공고의 직무 요구에 맞추려 한다. 참고할 직무 기술서의 영어 약어는?', 'JD',
      'JD는 Job Description입니다. 직무 요구를 파악하고 그에 맞는 실제 성과를 고르는 데 활용합니다.', ['Job Description']],
    [17, '재현성', '다른 연구자가 자료를 별도로 분석해 기존 연구와 같은 해석과 결론에 이르렀다. 해당 재현성 유형은?', '추론 재현성',
      '추론 재현성은 별도 분석에서 같은 결론이 나오는지를 다룹니다.', ['추론재현성', 'inferential reproducibility']],
  ];

  globalThis.GONGJAKBAL_SHORT_QUESTIONS = rows.map(
    ([page, topic, prompt, answer, explanation, aliases = [], sourceSection], index) => ({
      id: 'gjb-short-' + String(index + 1).padStart(2, '0'),
      type: 'blank',
      unit: page ?? 20,
      page,
      topic,
      prompt,
      answer,
      aliases,
      explanation,
      ...(sourceSection ? { sourceSection } : {}),
    }),
  );
})();
