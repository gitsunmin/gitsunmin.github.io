/**
 * 경력기술서 (프론트엔드 시니어 지원용) 원고.
 *
 * - 이 페이지는 `astro dev`에서만 /resume/career/ 로 주입되고, 운영 빌드에는 포함되지 않는다
 *   (astro.config.mjs의 devOnlyPages 통합 참고).
 * - 저장소가 공개되어 있으므로 연락처 등 개인 정보는 여기 두지 않고
 *   같은 폴더의 contact.local.json(gitignore)에서 읽는다.
 * - 각 사례의 근거와 상세는 src/content/works 문서가 정본이다. 문구를 고칠 때 그쪽과 어긋나지 않게 한다.
 */

const WORK = 'https://gitsunmin.github.io/work';

export type CareerCase = {
  /** 한 줄 제목. 링크가 있으면 포트폴리오의 해당 케이스로 연결된다. */
  title: string;
  link?: string;
  problem: string;
  action: string;
  result: string;
};

export type CareerProject = {
  name: string;
  range: string;
  role: string;
  /** 서비스 한 줄 설명 + 내가 맡은 범위 */
  overview: string;
  caveat?: string;
  cases: CareerCase[];
  /** 사례로 풀지 않은 나머지 담당 업무 */
  others?: string[];
  techs: string;
  link?: { label: string; url: string };
};

export type CareerCompany = {
  name: string;
  range: string;
  employment: string;
  position: string;
  summary?: string;
  projects: CareerProject[];
};

export const profile = {
  name: '김선민',
  headline: '운영 중인 서비스를 멈추지 않고 바꿔 온 프론트엔드 개발자',
  intro: [
    '6년 6개월 동안 B2B 식자재 커머스와 유통 SaaS의 프론트엔드를 맡아 왔습니다. 레거시 PHP와 Next.js가 한 도메인에서 함께 도는 커머스, 네이티브 WebView 안에서 실행되는 하이브리드 앱처럼 한 번에 갈아엎을 수 없는 환경에서 주로 일했습니다.',
    '그 안에서 반복해서 만난 문제는 금액·인쇄물의 정합성, 로컬에서 재현되지 않는 성능 저하, 알림에 묻혀 놓친 장애였습니다. 체감 대신 측정으로 원인을 좁히고, 같은 문제가 다시 생기지 않도록 타입·라이브러리·팀 규칙 같은 구조로 남기는 방식으로 풀어 왔습니다.',
    '퇴사 후에는 React Native 앱 「돌들의 숲」을 혼자 기획·출시·운영하며, 화면 밖의 백엔드·AI·스토어 배포까지 제품 전체를 책임지는 경험을 쌓고 있습니다.',
  ],
};

/** 소개 바로 아래 놓는 핵심 역량. 각 항목의 근거는 아래 사례에 있다. */
export const strengths: { title: string; body: string }[] = [
  {
    title: '레거시와 신규가 공존하는 서비스의 점진 전환',
    body: 'PHP → Next.js 병행 운영 커머스, 관리자 도구의 기능 단위 React 전환, 세 기술 스택이 같은 버전을 쓰는 인쇄 라이브러리 설계',
  },
  {
    title: '측정에서 시작하는 성능·운영 문제 해결',
    body: 'Datadog RUM으로 재현 안 되는 성능 저하의 사용자군 특정, 로그 레벨 재정의로 알림 50% 이상 감소, 실기기 측정으로 Android 프레임 지연 원인 규명',
  },
  {
    title: '틀리면 곧 사고가 되는 영역',
    body: '세 서비스가 같은 물류 라벨을 인쇄하도록 한 단일 버전 배포와 실물 프린터·스캐너 검증 절차, 쿠폰이 어떤 경로로 무효화돼도 금액이 서버 값에서 다시 파생되는 장바구니 구조',
  },
  {
    title: 'WebView · 모바일 앱',
    body: 'Datadog RUM 모바일 전용 뷰로 WebView 이슈 추적, Flutter 단일 Shell 설계, WebView 하이브리드 앱을 순수 React Native로 재구현해 출시·운영',
  },
];

export const companies: CareerCompany[] = [
  {
    name: '(주) 마켓보로',
    range: '2020.10 - 2025.12 (5년 3개월)',
    employment: '정규직',
    position: '프론트엔드 개발자',
    summary:
      'B2B 식자재 유통 푸드테크 기업. 음식점 대상 커머스 「식봄」과 유통사 대상 SaaS 「마켓봄」의 웹·하이브리드 앱·관리자·공통 라이브러리를 개발하고 운영했습니다.',
    projects: [
      {
        name: '식봄 — B2B 식자재 주문 커머스',
        range: '2024.01 - 2025.12',
        role: '프론트엔드 개발자 · 소비자 웹 주요 기여자, 인쇄 라이브러리 단독 개발',
        overview:
          '음식점 사장님이 식자재를 검색·비교·발주하는 커머스입니다. 레거시 PHP 웹과 Next.js 신규 웹을 CDN 라우팅으로 같은 도메인에 붙여 기능 단위로 전환하는 구조라, 신규·레거시·관리자 웹과 인쇄 라이브러리까지 여러 레이어를 함께 맡았습니다.',
        cases: [
          {
            title: '재현되지 않는 "장바구니가 느리다"를 계측 대상으로 바꿈',
            link: `${WORK}/sikbom/#재현되지-않는-장바구니가-느리다`,
            problem:
              '로컬에서 재현되지 않는 성능 저하 피드백. Datadog RUM에 조건별 로그를 심어 상품 300개 이상을 담은 사용자군과 저속 네트워크 사용자군을 찾아내고, 재현 조건(상품 100개 기준 진입 7~8초)을 고정',
            action:
              '액션 4종 × 10회 반복 측정으로 원인을 좁혀, 쿠폰·대체 상품 등 비필수 요청을 크리티컬 패스에서 분리하고 판매자별 소계 등 파생 상태 재계산 범위를 축소. 재고 검증은 값의 수명에 맞춰 액션·최종 확인 시점으로 재배치',
            result:
              '같은 조건의 전후 비교로 LCP 단축 확인. 계산 로직을 순수 함수와 단위 테스트로 분리해 재발을 막고, 남은 병목(상품 조회 API)은 백엔드 과제로 정의',
          },
          {
            title: '알림이 많아서 장애를 놓치던 모니터링 체계 재설계',
            link: `${WORK}/sikbom/#알림이-너무-많아서-정작-장애를-놓쳤다`,
            problem: '레벨 없는 에러 로그가 전부 Slack으로 흘러들어 채널을 넘기는 습관이 생겼고, 실제 대응이 필요한 장애를 늦게 인지',
            action:
              '로그 레벨을 심각도가 아닌 "필요한 행동"으로 재정의하고 알림은 error로 한정. 공통 로거의 인자 타입으로 사용자·세션·실행 위치를 필수로 강제하고, 나머지는 매일 09시 자동 공유되는 대시보드로 이동',
            result: '알림 건수 50% 이상 감소. 로그인 이슈를 운영팀 문의보다 먼저 발견해 핫픽스했고, 팀에 매일 아침 지표를 확인하는 루틴이 생김',
          },
          {
            title: '세 기술 스택이 같은 라벨을 인쇄하도록 인쇄 라이브러리를 단독 설계',
            link: `${WORK}/sikbom/#같은-라벨이-서비스마다-다르게-인쇄된다`,
            problem:
              'Next.js · PHP · React SPA 세 서비스가 같은 배송 라벨을 출력해야 했고, npm 배포로는 서비스마다 업데이트 시차가 생겨 다른 라벨이 붙어 나갈 위험',
            action:
              'React 템플릿을 UMD 번들 하나로 사내 배포 채널에 올리고 소비측 API를 두 함수로 축소. mm 단위 그리드 레이아웃과 데이터 Provider 구조로 배송 라벨·거래명세서 6종을 구현하고, 실물 프린터·스캐너 검증을 배포 전 절차로 고정',
            result: '기술 스택과 무관하게 버전이 하나뿐이라 세 서비스에서 동일한 인쇄 결과를 보장. 물류팀 요청의 바코드 구성 변경도 연동 장애 없이 반영',
          },
        ],
        others: [
          '레거시 PHP 웹: 담당자가 없던 검색·필터·퍼블리싱을 자원해 맡고, 알림센터는 화면부터 CodeIgniter 컨트롤러까지 신규 구현',
          '관리자 웹: 가입 쿠폰(추천 코드) 설정 관리 화면을 Relay·TanStack Router 기반으로 개발',
          '소비자 웹: 장바구니 쿠폰 적용, 상품 상세·추가주문·업종 정보 등 커머스 플로우 개발',
          '팀 기준: 리뷰에서 반복되던 규칙(Relay fragment, ts-pattern)을 커스텀 ESLint로 이관하고 단위·E2E 테스트 계층 기준 정리',
        ],
        techs: 'Next.js, React, TypeScript, Relay, GraphQL, Jotai, Tailwind CSS, TanStack Router, GrowthBook, Datadog RUM, Playwright, PHP(CodeIgniter)',
        link: { label: '포트폴리오', url: `${WORK}/sikbom/` },
      },
      {
        name: '하이브리드 앱 통합 프레임워크',
        range: '2023.08 - 2023.12',
        role: '1인 설계 · 구현',
        overview:
          '서비스마다 별도 코드베이스로 복제되어 있던 WebView 앱 Shell을 단일 Flutter 프로젝트로 통합하는 프레임워크입니다. Flutter를 새로 학습해 아키텍처부터 iOS·Android 빌드·배포까지 혼자 진행했습니다.',
        caveat: '개발 완료 후 사업 우선순위 변경으로 배포 전 중단되어, 운영 데이터로 검증된 성과는 없습니다.',
        cases: [
          {
            title: '앱 수만큼 복제된 Shell을 단일 코드베이스 + Flavor로 통합',
            link: `${WORK}/hybrid-app-framework/#같은-shell-코드가-앱-수만큼-복제돼-있었다`,
            problem: '공통 기능 하나를 고칠 때마다 서비스 수만큼 같은 변경을 반복. 웹 레이어(React·Vue·Nuxt)는 그대로 살려야 하는 제약',
            action:
              'Flutter를 얇은 Shell로 두고 빌드 타깃(Flavor)만 바꿔 서비스별 앱을 생성하는 구조로 설계. 환경은 Dart 3 sealed class, 서비스는 enum으로 Flavor를 타입화해 분기 누락을 컴파일 에러로 만들고, JS Bridge로 웹과 네이티브 기능을 연결',
            result: '1차 마일스톤으로 유통사 앱·식봄 앱 두 서비스를 한 코드베이스로 통합 구현',
          },
          {
            title: '스토어 심사 없이 강제 업데이트·점검 모드를 전환',
            link: `${WORK}/hybrid-app-framework/#앱은-고치려면-심사를-기다려야-한다`,
            problem: '긴급 차단이 필요해도 앱 수정은 스토어 심사를 기다려야 함',
            action: 'Firebase Remote Config에 버전 게이팅 기준을 두고, Bitbucket Pipelines + Firebase App Distribution으로 테스트 배포를 자동화',
            result: '앱 배포 없이 강제 업데이트·점검 모드를 원격으로 전환하는 구조 확보',
          },
        ],
        techs: 'Flutter, Dart, iOS, Android, Firebase(Remote Config · App Distribution), Bitbucket Pipelines',
        link: { label: '포트폴리오', url: `${WORK}/hybrid-app-framework/` },
      },
      {
        name: '마켓봄 (구 마켓봄 프로) — 유통사 대상 B2B SaaS',
        range: '2020.10 - 2023.08',
        role: '프론트엔드 개발자 · 거래처 주문 앱 초기 개발, 유통사 앱 모니터링 도입',
        overview:
          '유통사가 거래처 관리·발주·정산을 처리하는 올인원 플랫폼입니다. 여러 저장소로 나뉜 에코시스템 중 유통사용 웹, WebView 하이브리드 앱 2종, 디자인 시스템의 개발과 코드 리뷰를 맡았습니다.',
        cases: [
          {
            title: '데스크탑에서 재현되지 않는 WebView 이슈를 실사용자 데이터로 추적',
            link: `${WORK}/marketbom-pro/#데스크탑에서는-재현되지-않는-이슈들`,
            problem: '유통사 담당자가 사무실 밖에서 쓰는 WebView 앱의 이슈가, 개발자가 확인하는 데스크탑 브라우저에서는 대부분 재현되지 않음',
            action: '유통사 앱에 Datadog RUM을 도입하고 모바일 전용 뷰를 분리해 성능·에러를 상시 수집. 재현을 시도하는 대신 실사용자 데이터에서 조건을 좁혀 감',
            result: '모바일 특이 이슈를 데이터로 좁힐 수 있게 됨. 같은 접근을 이후 식봄 장바구니 성능 문제에서 사용자군 특정까지 확장',
          },
        ],
        others: [
          '거래처 주문 앱: 프로젝트를 처음 세우고 주문하기·장바구니 화면과 수량·마감 검증, 주문앱 PC 버전(RealGrid)과 PC 배포 방식 변경을 개발',
          '마켓봄 웹: 거래전표 등록 화면 개발, 제가 작성한 로직의 반올림 순서 오류를 원인 특정 후 핫픽스, 세금계산서·거래금액 대조, 엑셀 자료 일괄 등록',
          '유통사 전용 앱: 수주 관리(발주 목록·출고 수량·단가 수정), 자동발주 대표 거래처 표시, 불안정한 네트워크를 고려한 Apollo 캐싱 정책',
          '디자인 시스템: Bottom Navigation·DatePicker·아이콘·로고 등 유통사 앱 공용 컴포넌트와 Storybook 스토리 작성',
          '백엔드와 협업해 단위 액션 평균 지연 300ms 이하로 개선',
        ],
        techs: 'Nuxt.js, Vue.js, React, TypeScript, GraphQL, Apollo Client, Recoil, Emotion, Storybook, Vite, RealGrid, Datadog RUM',
        link: { label: '포트폴리오', url: `${WORK}/marketbom-pro/` },
      },
    ],
  },
  {
    name: '(주) 코렌스',
    range: '2019.07 - 2020.10 (1년 4개월)',
    employment: '정규직',
    position: '프론트엔드 개발자',
    summary: '자동차 부품 제조사의 신설 소프트웨어 사업부에서 커리어를 시작해 초기 개발 환경과 프로세스 구축에 참여했습니다.',
    projects: [
      {
        name: '문서 공동 편집 협업 솔루션',
        range: '2019.07 - 2020.10',
        role: '프론트엔드 개발자',
        overview: 'Vue로 문서 공동 편집(웹 에디터)·채팅(SSE)·알림 UI와 비즈니스 로직을 설계·구현했습니다.',
        cases: [],
        others: [
          '별도 백엔드 서버 없이 운영하는 서버리스 방식을 검토해 AWS Amplify(AppSync)를 직접 채택하고 GraphQL API로 기능 완성',
          'CI/CD와 CloudFront 배포 인프라 구성',
        ],
        techs: 'Vue, Vuex, Quasar Framework, GraphQL, TypeScript, AWS Amplify',
      },
      {
        name: '공지/일정 관리 데스크탑 앱',
        range: '2019.07 - 2020.10',
        role: '프론트엔드 개발자',
        overview: 'Windows 데스크탑 앱을 0→1로 구축했습니다. 사내 첫 Vue·Electron 도입 사례입니다.',
        cases: [],
        others: ['Google Spreadsheet · Calendar API 연동으로 백엔드 없이 공지 작성·일정 수정 기능 구현'],
        techs: 'Vue, Quasar Framework, Electron, Google API',
      },
    ],
  },
];

/** 퇴사 후 개인 작업. 고용 경력과 구분해 별도 섹션으로 둔다. */
export const personal: CareerProject[] = [
  {
    name: '돌들의 숲 — 익명 위로 앱 (iOS · Android)',
    range: '2026.01 - 현재',
    role: '선함연구소 · 기획 · 설계 · 개발 · 배포 · 운영 1인',
    overview:
      '혼잣말에 AI 돌이 대답하고, 사람에게 하고 싶은 이야기는 돌탑으로 쌓아 서로 위로를 얹는 앱입니다. 2026.03 정식 출시 후 2.0.0 순수 React Native 재구현, 2.1.0 영어·일본어, 2.2.0 AI 대화를 출시했습니다.',
    cases: [
      {
        title: 'WebView 하이브리드를 사용자 플로우 단위로 순수 React Native 재구현',
        link: `${WORK}/doldeuls-forest/#webview-하이브리드는-사용성의-천장이-낮았다`,
        problem: 'WebView 하이브리드의 낮은 사용성 한계와, 계약처럼 굳어 바꾸기 어려운 브릿지',
        action: '화면을 옮기는 대신 사용자 플로우 단위로 다시 설계해 재구현하고, 구버전 앱은 업데이트 안내 페이지로 보호',
        result: '브릿지 코드를 걷어낸 2.0.0 출시. 업데이트하지 않은 사용자도 깨진 화면 대신 안내를 보도록 보호',
      },
      {
        title: '민감한 말을 받는 AI 대화의 개인정보·위기 대응 설계',
        link: `${WORK}/doldeuls-forest/#위로하는-ai는-대답보다-지우는-일이-먼저였다`,
        problem: '위로하는 AI는 민감한 이야기를 받고, 위기 신호는 절대 놓치면 안 됨. 모델도 가격만으로 고를 수 없음',
        action: '대화 원문은 종료 즉시 삭제, 위기 감지가 사용 한도보다 우선, 동의 버전 관리·긴급 정지 장치. 시나리오 평가 스크립트로 세 모델을 같은 조건에서 비교',
        result: '운영자도 원문을 볼 수 없는 구조로 2.2.0 출시. 주 모델 Gemini 3.1 Flash-Lite, 3개 언어 위기 감지 시나리오 30/30 통과',
      },
      {
        title: '운영 중 발견한 성능·안정성 문제를 측정으로 해결',
        link: `${WORK}/doldeuls-forest/#android에서만-모든-프레임이-150ms씩-걸렸다`,
        problem: 'Android에서만 모든 애니메이션 프레임이 150ms씩 걸림 / 출시 때부터 API 요청 약 0.4%가 503(exceededCpu)',
        action: '실기기 측정으로 GPU 텍스처 한도 초과를 찾아 SVG 텍스처 해상도 조정 / 요청마다 생성하던 PrismaClient를 isolate당 하나로 공유',
        result: '이미지 텍스처 148.7MB → 88.4MB, 전환 구간 프레임 38ms / 같은 부하에서 JS 힙 최대 302MB → 31MB',
      },
    ],
    others: ['Cloudflare Workers 기반 GraphQL 백엔드·실시간 구독, 어드민 콘솔, 3개 언어 랜딩 페이지, 스토어 배포 파이프라인 구성'],
    techs: 'React Native, Expo, TypeScript, Relay, Reanimated, Zustand, Cloudflare Workers, Hono, GraphQL(Pothos), Prisma, D1, Durable Objects, Gemini',
    link: { label: '포트폴리오', url: `${WORK}/doldeuls-forest/` },
  },
];

/** 사례 없이 한 줄로 소개하는 개인 작업·오픈소스 */
export const sideWorks: { name: string; range: string; body: string; url: string }[] = [
  {
    name: 'raphael',
    range: '2026.09 -',
    body: '집 서버의 작은 오픈소스 LLM(Ollama)으로 일정·할일·보안 점검을 맡는 Discord 비서. 모델이 틀리기 쉬운 수정·삭제는 명령·버튼 같은 코드 경로로 옮겨 설계',
    url: `${WORK}/raphael/`,
  },
  {
    name: 'Graph Man',
    range: '2024.06 -',
    body: 'GraphQL 요청 전송·환경 전환·Fragment 인라이닝을 에디터 안에서 끝내는 VS Code 확장 (Marketplace 게시)',
    url: `${WORK}/graph-man/`,
  },
  {
    name: '@gitsunmin/k-number',
    range: '2024.01 -',
    body: '정수를 한글 수사로 바꾸는 TypeScript 라이브러리. BigInt·세 가지 출력 포맷·예외 없는 에러 처리, ESM·CJS 이중 빌드로 npm 공개',
    url: `${WORK}/k-number/`,
  },
];

/** 원티드 "AI 활용 경험"은 항목당 50자(공백 포함) 제한이 있다. 넘으면 페이지 툴바에 경고가 뜬다. */
export const AI_EXPERIENCE_MAX_LENGTH = 50;

export const aiExperience: string[] = [
  '돌들의 숲 AI 대화 기능 기획·구현, 프롬프트·캐릭터 설계',
  '시나리오 평가 스크립트로 LLM 3종 비교, 3개 언어 위기 감지 30/30',
  'AI 대화 원문 즉시 삭제·위기 우선 처리 등 안전·개인정보 설계',
  '로컬 LLM(Ollama) 도구 호출 루프를 SDK 없이 구현한 개인 비서 운영',
  '코딩 에이전트로 앱·랜딩 페이지 1인 개발 및 업무 전반에 활용',
];

export const skills: string[] = [
  'React',
  'Next.js',
  'TypeScript',
  'GraphQL',
  'Relay',
  'Apollo Client',
  'Vue.js',
  'Nuxt.js',
  'React Native',
  'Expo',
  'Tailwind CSS',
  'Emotion',
  'Storybook',
  'Vite',
  'Datadog RUM',
  'GrowthBook',
  'Playwright',
  'Flutter',
  'Cloudflare Workers',
];

export const education = {
  school: '경희대학교',
  range: '2013.03 - 2023.08',
  detail: '졸업 · 학사 · 응용물리학과',
  notes: ['본과 외 컴퓨터공학과·수학과 수업 수강(웹/파이선 프로그래밍, 데이터 분석 코딩, 통계학 등)', '졸업논문 최우수상'],
};

export const certificates = [{ name: '정보처리기사', date: '2019.08', issuer: '한국산업인력공단' }];

export const links = [
  { label: 'GitHub', url: 'https://github.com/gitsunmin' },
  { label: '포트폴리오', url: 'https://gitsunmin.github.io/works/' },
  { label: '블로그', url: 'https://gitsunmin.github.io' },
];
