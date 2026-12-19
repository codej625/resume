export interface ProjectBullet {
  text: string;
  children?: string[];
}

export interface ProjectTask {
  title: string;
  bullets: Array<string | ProjectBullet>;
}

export interface ProjectLink {
  label: string;
  url: string;
}

export interface Project {
  title: string;
  company: string;
  summary: string;
  tasks: ProjectTask[];
  links?: ProjectLink[];
}

export interface Career {
  company: string;
  scale: string;
  domain: string;
  department: string;
  position: string;
  employmentType: string;
  period: string;
  summary: string;
  duties: string[];
  resignationReason?: string;
}

export interface Advisory {
  organization: string;
  period: string;
  description: string;
}

export interface ServiceLaunchItem {
  name: string;
  domain: string;
  role: string;
  period: string;
  summary: string;
  duties: string[];
}

export interface ProfileField {
  label: string;
  value: string;
  href?: string;
  external?: boolean;
  wideOnPrint?: boolean;
}

export interface SkillLine {
  text: string;
  emphasis?: boolean;
}

export interface SkillGroup {
  title: string;
  lines: SkillLine[];
}

export interface Award {
  title: string;
  details: string[];
}

export interface EducationItem {
  school: string;
  detail: string;
  period?: string;
}

export interface LabeledValue {
  label: string;
  value: string;
}

export const headerTitle = "경력기술서";

export const resumeHeaderTitle = "이력서";

export const footerCopyright = "All rights reserved.";

export const pageTitle = "개발자 이진우";

export const sectionTitles = {
  introduction: "간략 소개",
  selfIntroduction: "자기소개서",
  aiJudgment: "AI의 부속품이 아닌, AI를 도구로 사용하는 개발자",
  collaboration: "협업 및 소통 방식",
  career: "경력 사항",
  totalTenure: "총 재직기간",
  resignationReason: "이직 사유",
  serviceLaunch: "서비스 런칭",
  skills: "보유 기술",
  projects: "프로젝트",
  awards: "수상 경력 / 자격",
  advisory: "자문 / 컨설팅",
  education: "학력",
  military: "병역 사항",
} as const;

export const profile = {
  name: "이 진 우",
  englishName: "LEE JINWOO",
  photoAlt: "identification picture",
  fields: [
    { label: "연락처", value: "010-2269-5901", href: "tel:01022695901" },
    {
      label: "이메일",
      value: "dkwksla@naver.com",
      href: "mailto:dkwksla@naver.com",
    },
    { label: "주소", value: "경기도 군포시 금정동" },
    { label: "생년월일", value: "1991.06.25" },
    {
      label: "GitHub",
      value: "https://github.com/codej625",
      href: "https://github.com/codej625",
      external: true,
      wideOnPrint: true,
    },
  ] satisfies ProfileField[],
};

export const introductionParagraphs = [
  "기획부터 개발, 서버 환경 구축과 운영까지 전 과정을 아우르는 8년 차 풀스택 빌더 이진우입니다.",
  "현재 공급망 보안 기업 쿤텍에 재직 중이며, MD 업무 플랫폼 RAD. 서비스를 런칭해 운영하고 있습니다.",
  "이커머스, SI/SM, ERP, 키오스크, 공급망 보안 등 다양한 도메인 경험을 바탕으로 복잡한 비즈니스 요구사항을 정확히 조율하고 문제를 해결합니다.",
];

export const selfIntroduction = {
  headline: "안 되는 이유보다 해결 방법을 먼저 찾습니다.",
  paragraphs: [
    "개발을 시작하며 처음 접한 도메인은 이커머스였습니다. 수백 개의 테이블이 얽힌 주문과 재고 데이터를 다루고, 협력사의 WMS를 연동하며 DB 구조와 데이터 흐름에 대한 이해를 쌓았습니다. 이후 웹 에이전시와 키오스크 개발로 경험을 넓혀 고객사 요구사항 조율부터 기획, 구현, 배포까지 프로젝트의 전체 흐름을 이끌었습니다. 재직 중인 공급망 보안 회사에서는 취약점을 탐지하는 SBOM 엔진 개선과 국방 SI 프로젝트 리딩을 담당했습니다.",
    "이렇게 다양한 환경에서 문제를 해결하다 보니 도메인이나 기술 스택이 달라져도 변하지 않는 기준이 하나 생겼습니다. 기능을 구현하기 전에, 왜 이 문제가 생겼는지부터 파악하는 것입니다. 주어진 요청을 그대로 처리하기보다 무엇이 불편한지 먼저 확인했고, 그 과정에서 더 쉽고 빠른 해결책을 찾기도 했습니다. 장애나 성능 문제가 생겼을 때도 당장 보이는 증상만 막기보다, 원인을 찾고 운영 비용까지 함께 따져 구조를 개선했습니다.",
    "다만 문제를 끝까지 직접 확인하려는 성향 때문에, 업무가 몰릴 때 일을 위임하지 못하고 혼자 끌어안는 경우가 있었습니다. 결국 제가 일정의 병목이 되는 상황도 겪었습니다. 리드 역할을 맡으면서부터는 이 방식을 바꾸려 노력하고 있습니다. 작업을 시작하기 전에 업무를 작은 단위로 정리해 팀과 나누고, 중간 진행 상황을 수시로 공유하고 있습니다.",
    "최근에는 육아휴직 기간을 활용해 MD 업무를 자동화하는 웹 솔루션 RAD. Console을 개발했습니다. 서버를 구성하고 운영하면서, 아무리 좋은 서비스도 탄탄한 인프라가 받쳐주지 않으면 오래가기 어렵다는 것을 다시 한번 느꼈습니다. 그동안 쌓은 경험과 노하우를 바탕으로, 안정적이면서 효율적인 인프라 환경을 구축하겠습니다.",
  ],
};

export const aiJudgmentProcess = {
  context:
    "AI를 쓰는 사람은 많고 사용량도 빠르게 늘고 있지만, 토큰을 많이 쓴다고 해서 AI를 잘 활용하는 것은 아니라고 생각합니다. 만드는 속도는 빨라지는데 이해와 검증이 따라가지 못하면, 코드와 문제 해결 과정을 제대로 이해하지 못하는 인지적 부채가 쌓입니다. 이 상태가 반복되면 결국 스스로 판단하기 전에 AI의 답을 그대로 내 답으로 받아들이는 인지적 항복으로 이어집니다.",
  summary:
    "저는 AI를 잘 쓰는 것이 내 일을 조금 떼어 주고 지켜보는 데 그치지 않고, AI의 방대한 지식과 처리 능력을 활용해 더 넓은 영역과 복잡한 문제까지 해결하며 생산성을 높이는 것이라고 생각합니다. 다만 맡기는 범위가 넓어질수록 의도와 어긋난 결과가 섞일 수 있기 때문에, 제가 쌓아 온 도메인 지식을 바탕으로 질의응답하듯 근거를 짚어 가며 검증합니다. 그래서 작업은 과감히 맡기되, 판단과 책임까지 넘기지는 않습니다.",
  principles: [
    "AI에게 묻기 전에 문제의 원인과 방향에 대한 제 기준을 먼저 세웁니다.",
    "생성된 결과는 그대로 쓰지 않고, 틀릴 수 있는 지점과 근거를 직접 확인합니다.",
    "작업이 끝나면 어떤 판단과 수정이 있었는지 정리해 제가 설명할 수 있는 상태로 만듭니다.",
    "설계나 보안, 운영 리스크처럼 결과를 감당해야 하는 결정은 직접 판단합니다.",
  ],
  closing:
    "사람이 직접 검토하면 속도가 떨어진다는 의견도 있지만, 높아진 생산성만큼 결과에 책임을 지지 못한다면 실무에서는 그것만큼 치명적인 문제도 없다고 생각합니다. 직접 설명할 수 없는 코드는 배포하지 않는다는 기준으로, AI를 적극 활용하면서도 결과에 대한 책임을 끝까지 지킵니다.",
};

export const collaborationProcess = {
  summary:
    "요청을 받으면 바로 작업에 들어가지 않고, 제가 이해한 내용이 맞는지부터 확인합니다.",
  steps: [
    "문제를 파악하고 요청받은 작업의 목적을 확인합니다.",
    "이해한 내용을 상대방의 언어로 정리해 미팅이나 메신저로 설명합니다.",
    "버퍼를 반영해 기간을 산정하고, 조정이 필요하면 미리 협의합니다.",
    "합의한 범위와 일정은 메일이나 문서로 남겨 서로 확인합니다.",
  ],
  principlesIntro: "이 과정에서 세 가지를 지킵니다.",
  principles: [
    "문서 내용은 개발자가 아닌 읽는 사람 기준에 맞춰 작성합니다.",
    "정리한 내용은 미루지 않고 바로 공유합니다.",
    "중간에 바뀐 합의 내용도 기록해 둡니다.",
  ],
  closing:
    "이러한 과정을 거치면 돌발 상황에서도 우선순위를 빠르게 조율할 수 있고, 오해 없는 협업이 가능합니다.",
};

export const skillGroups: SkillGroup[] = [
  {
    title: "Language",
    lines: [
      { text: "Java / JavaScript / TypeScript" },
      { text: "Python / PHP (Legacy version 5.x)" },
    ],
  },
  {
    title: "Framework / Library",
    lines: [
      { text: "Back-end", emphasis: true },
      { text: "- Spring Boot / NestJS / FastAPI" },
      { text: "Front-end", emphasis: true },
      { text: "- React / Next.js / jQuery" },
    ],
  },
  {
    title: "Tool",
    lines: [
      { text: "Git / Postman / Apache JMeter / DBeaver" },
      { text: "Cursor / IntelliJ / VS Code" },
    ],
  },
  {
    title: "Web Publishing",
    lines: [
      { text: "HTML5 / CSS3 / JSP (Java Server Pages)" },
      { text: "Thymeleaf (Java Template Engine)" },
    ],
  },
  {
    title: "OS",
    lines: [{ text: "macOS / Linux (Ubuntu) / Windows" }],
  },
  {
    title: "Database",
    lines: [{ text: "Oracle / MySQL / PostgreSQL / AWS RDS" }],
  },
  {
    title: "Cloud / DevOps",
    lines: [
      { text: "AWS / Cloudflare / Nginx / Apache Tomcat" },
      { text: "Hyper-V (VM) / Kubernetes / Docker / Jenkins" },
    ],
  },
  {
    title: "ETC",
    lines: [{ text: "SEO / GEO / i18n / Harness Engineering" }],
  },
];

export const awards: Award[] = [
  {
    title: "애드테크 은상 (2022.12)",
    details: [
      "AI기술을 활용한 디지털마케팅플랫폼, KeyDig",
      "(사)한국디지털광고협회",
    ],
  },
  {
    title: "워드프로세서 (2014.05)",
    details: ["대한상공회의소"],
  },
];

export const educations: EducationItem[] = [
  {
    school: "서울디지털대학교",
    detail: "컴퓨터공학전공 / 학점 3.19 / 졸업",
    period: "2022.03 ~ 2024.02 졸업",
  },
  {
    school: "소사고등학교",
    detail: "인문 계열 / 졸업",
    period: "2007.03 ~ 2010.02 졸업",
  },
];

export const militaryService: LabeledValue[] = [
  { label: "병역구분", value: "필" },
  { label: "최종계급", value: "병장" },
  { label: "복무기간", value: "2012.12.06 ~ 2014.09.05" },
];

export const advisories: Advisory[] = [
  {
    organization: "프로원",
    period: "2026.02 ~ 2026.05",
    description: "온라인 전환 중개 플랫폼 운영",
  },
  {
    organization: "한국카본데이터",
    period: "2026.01 ~ 2026.01",
    description:
      "한국형 녹색분류체계 기반 환경개선효과 산정방법론 개발 관련 업무 수행",
  },
];

export const careers: Career[] = [
  {
    company: "쿤텍",
    scale: "중소기업",
    domain: "공급망 보안",
    department: "SCS 엔진 연구개발팀",
    position: "선임 연구원",
    employmentType: "정규직",
    period: "2025.01 ~ 재직 중",
    summary:
      "소프트웨어 구성 요소와 취약점을 SBOM 기반으로 분석하고 관리하는 공급망 보안 솔루션 AEZIZ와 SCS 엔진을 연구개발, 사이버작전사령부 탐색시제 프로젝트 PL과 보안 취약점 대응을 담당.",
    duties: [
      "사이버작전사령부 탐색시제 프로젝트 PL",
      "사이버작전사령부 탐색시제 프로젝트 보안 취약점 대응",
      "공급망 보안 관리 솔루션 AEZIZ 3.0 프론트엔드 개발",
      "자사 SBOM 엔진 정확도 개선",
    ],
  },
  {
    company: "앤로보틱스",
    scale: "중소기업",
    domain: "키오스크",
    department: "R&D 웹 개발팀",
    position: "대리",
    employmentType: "정규직",
    period: "2024.05 ~ 2024.10",
    summary:
      "키오스크 소프트웨어 개발, 사내 ERP 고도화, 사용자 매뉴얼 작성, 클라이언트 기술지원까지 제품 전 과정을 담당.",
    duties: [
      "Tech Lead",
      "키오스크 개발",
      "키오스크 사용자 매뉴얼 작성",
      "자사 ERP 고도화",
      "클라이언트 기술지원",
    ],
    resignationReason:
      "- 급성 녹내장 수술로 인한 건강상 사유 -> 수술 이후 회복완료",
  },
  {
    company: "엠플랜잇",
    scale: "중소기업",
    domain: "웹 에이전시",
    department: "기업부설연구소",
    position: "선임 연구원",
    employmentType: "정규직",
    period: "2022.01 ~ 2024.04",
    summary:
      "다양한 클라이언트의 솔루션과 웹사이트를 구축 및 유지보수, 프로젝트 PM으로 개발과 운영 전반을 이끌며 웹 접근성 개선, 보안 감사 대응, 서버 관리 수행.",
    duties: [
      "클라이언트 솔루션 및 웹사이트 SI / SM",
      "프로젝트 PM",
      "웹 접근성 개선",
      "보안 감사 대응",
      "클라우드 / 서버 관리",
    ],
    resignationReason: "- 근무 조건을 개선하기 위해",
  },
  {
    company: "컴퓨존",
    scale: "중견기업",
    domain: "이커머스",
    department: "전산팀",
    position: "사원",
    employmentType: "정규직",
    period: "2017.09 ~ 2021.01",
    summary:
      "자사 쇼핑몰과 ERP를 운영하며 협력업체 물류 시스템을 연동하고, 재고 데이터 정합성 관리, 쿼리 최적화, 배포 영향도 분석, 장애 복구를 담당.",
    duties: [
      "자사 이커머스 유지보수",
      "협력업체 기간계 시스템 (외부 WMS) 연동 및 미들웨어 개발",
      "ERP 재고 정합성 관리 및 이벤트 상품 조회 쿼리 최적화",
      "배포 점검 / 변경 영향도 분석",
      "장애 대응 및 시스템 상태 모니터링",
    ],
    resignationReason: "- 다양한 도메인 경험을 쌓기 위해",
  },
];

function careerMonths(period: string) {
  const match = period.match(/^(\d{4})\.(\d{2}) ~ (.+)$/);
  if (!match) return 0;
  const startYear = Number(match[1]);
  const startMonth = Number(match[2]);
  const endMatch = match[3].match(/^(\d{4})\.(\d{2})/);
  const now = new Date();
  const endYear = endMatch ? Number(endMatch[1]) : now.getFullYear();
  const endMonth = endMatch ? Number(endMatch[2]) : now.getMonth() + 1;
  return (endYear - startYear) * 12 + (endMonth - startMonth) + 1;
}

function formatMonths(months: number) {
  const years = Math.floor(months / 12);
  const rest = months % 12;
  if (years > 0 && rest > 0) return `${years}년 ${rest}개월`;
  if (years > 0) return `${years}년`;
  return `${rest}개월`;
}

export const totalTenure = formatMonths(
  careers.reduce((sum, career) => sum + careerMonths(career.period), 0)
);

export const serviceLaunches: ServiceLaunchItem[] = [
  {
    name: "RAD.",
    domain: "MD 플랫폼",
    role: "CTO",
    period: "2026.02 ~ 운영 중",
    summary:
      "상품 재고, 원가, 옵션을 한곳에서 관리하고 쇼핑몰 채널별 마진 계산과 스마트스토어 대량등록, 클라이언트 전자결재까지 한 흐름으로 처리하는 MD 업무 자동화 플랫폼.",
    duties: [
      "MD 업무 자동화 플랫폼 기획 (PM) 및 개발",
      "클라이언트 미팅 및 컨설팅",
      "베어메탈 서버 및 인프라 구축/운영",
      "데이터베이스 ERD 설계 및 정규화",
      "웹 퍼블리싱 및 UX 기획",
    ],
  },
];

export const projects: Project[] = [
  {
    title: "MD 업무 자동화 플랫폼 및 브랜드 사이트 개발",
    company: "RAD.",
    summary:
      "엑셀과 수작업으로 흩어져 있던 MD 업무(재고/원가 관리, 마진 계산, 대량등록, 전자결재)를 하나의 플랫폼으로 통합하고, 초기 인프라 비용 부담을 줄이면서 향후 클라우드 확장까지 대비한 구조로 브랜드 사이트와 함께 런칭.",
    links: [{ label: "RAD.", url: "https://www.raddot.co.kr" }],
    tasks: [
      {
        title: "프로젝트 기획 및 PM",
        bullets: [
          "헤드 MD 및 실무자와의 요구사항 인터뷰를 통해 업무 프로세스를 분석하고 플랫폼 기능 설계",
        ],
      },
      {
        title: "데이터베이스 ERD 설계 및 재고 일원화",
        bullets: [
          "옵션 및 추가상품도 각각 별도 상품으로 관리되는 스마트스토어 구조로 인한 재고 분산 문제를 해결하기 위해, 조합 판매 상품을 단품의 조합으로 구성하도록 ERD 설계",
          "조합/옵션/추가상품이 단품의 재고와 원가를 참조하고, 조합 상품 판매 시 연결된 단품 재고가 차감되도록 재고 일원화 구조 구현",
        ],
      },
      {
        title: "MD 업무 자동화 기능 개발",
        bullets: [
          "스마트스토어 대량등록용 엑셀 생성 및 일괄수정 파싱 기능 구현",
          "채널(쇼핑몰) 정책별 마진 자동 계산 로직 구현",
          "헤드 MD 및 실무 MD 대상 사전 테스트에서 기존 1인 1채널 운영 대비 숙련도에 따라 3~5개 채널까지 운영 가능함을 확인",
        ],
      },
      {
        title: "양방향 전자결재 동시성 제어",
        bullets: [
          "어드민과 클라이언트가 동시에 결재를 승인/반려할 때 처리 내용이 덮어씌워지거나 중복 처리되는 것을 막기 위해, 트랜잭션 내 행 잠금(SELECT ... FOR UPDATE)으로 동시성 제어 구현",
        ],
      },
      {
        title: "프론트엔드 개발 및 퍼블리싱",
        bullets: [
          "상품/재고 관리, 마진 계산, 대량등록, 전자결재 화면 프론트엔드 개발 및 웹 퍼블리싱",
        ],
      },
      {
        title: "Cloudflare 기반 브랜드 사이트 구축",
        bullets: [
          "Cloudflare Workers 기반 SSG/SSR 렌더링 구조로 구축해 Free-tier 기준 초기 트래픽 구간 호스팅 비용 0원으로 운영",
        ],
      },
      {
        title: "베어메탈 서버 및 Kubernetes 인프라 구축",
        bullets: [
          "Windows 11 Pro Hyper-V 기반 베어메탈 서버에 Kubernetes 클러스터 환경을 구축해 AWS(EKS, RDS, ELB 등) 운영 시 발생하는 최소 월 30~50만 원 이상의 초기 인프라 고정비를 절감하고, 향후 AWS(EKS)로 전환하기 쉬운 구조로 설계",
        ],
      },
    ],
  },
  {
    title: "프로원 중개 플랫폼 개발",
    company: "RAD.",
    summary:
      "상담 유입부터 대리점 배정, 견적, 수수료 정산까지 이어지는 중개 플랫폼을 구축. 대리점과 고객의 토큰 기반 비로그인 접근 제어와 수수료 스냅샷 기반의 정산 정합성을 확보.",
    links: [{ label: "프로원", url: "https://proone-home-doctor.com" }],
    tasks: [
      {
        title: "프로젝트 기획 및 PM",
        bullets: [
          "중개 비즈니스 흐름(상담 유입 -> 대리점 배정 -> 견적 -> 수수료 정산) 정의 및 요구사항 우선순위 조율",
        ],
      },
      {
        title: "비로그인 토큰 링크 인증 구현",
        bullets: [
          "대리점 배정 시 UUID 기반 workspaceToken을 발급해 비로그인 견적 작성을 지원하고, 대리점 변경 시 토큰 재발급으로 기존 링크 접근을 차단하며 수정 범위를 견적/정산 필드로 제한",
          "정산 완료 시 일회성 고객 평가용 reviewToken을 발급하고 제출 완료 후 중복 평가 차단",
        ],
      },
      {
        title: "봇/스팸 유입 차단",
        bullets: [
          "공개 상담 및 제휴 신청 API에 Cloudflare Turnstile 서버 검증(siteverify)을 연동해 봇, 스팸 DB 유입 차단",
        ],
      },
      {
        title: "수수료 스냅샷 기반 정산 정합성 보장",
        bullets: [
          "견적 저장 및 정산 완료 시점의 적용 수수료율을 마스터 정책 테이블과 분리된 스냅샷으로 DB에 저장해 추후 수수료 정책이 변경되더라도 과거 정산 내역 불일치 방지",
        ],
      },
      {
        title: "인증 및 역할 권한 체계 구축",
        bullets: [
          "HttpOnly Refresh Token 기반 인증과 3단계 역할 권한(SUPER, ADMIN, PARTNER) 분리로 운영 및 파트너 접근 통제",
        ],
      },
      {
        title: "프론트엔드 및 퍼블리싱",
        bullets: [
          "고객 상담 및 제휴 신청, 대리점 비로그인 견적 페이지, 어드민 운영 화면, 고객 평가 페이지 구현",
        ],
      },
      {
        title: "데이터베이스 설계",
        bullets: [
          "상담 유입, 대리점 배정, 견적, 수수료 스냅샷, 고객 평가 등 중개 도메인 전반의 DB 스키마 설계",
        ],
      },
      {
        title: "AWS EC2 및 K3s 기반 경량 인프라 구축",
        bullets: [
          "초기 예상 트래픽(동시접속 20명 미만)을 고려해 매니지드 클러스터(EKS) 대신 비용 대비 성능이 우수한 ARM 기반 EC2 Instance(t4g.large)에 경량 Kubernetes(K3s)와 Traefik 배포 환경을 구성하여, DB 포함 월 10만 원 초반대 비용으로 서비스 운영",
          "배포 전 ARM 아키텍처 환경에서 Node.js 런타임 호환성 테스트 진행",
        ],
      },
    ],
  },
  {
    title: "공급망 보안 관리 솔루션 AEZIZ 3.0",
    company: "쿤텍",
    summary:
      "단순 문자열 비교 방식의 SBOM 엔진에서 조건 매칭 실패로 발생하던 CVE 탐지 누락 및 오탐 문제를 개선하고, 대용량 보안 취약점 데이터를 안정적으로 탐색할 수 있는 관리 화면을 구축.",
    tasks: [
      {
        title: "자체 개발 SBOM 엔진 CVE 매칭 정확도 개선",
        bullets: [
          "단순 문자열 일치 기반 CPE 매칭에서 벤더/제품명 표기 차이(대소문자, 하이픈/언더스코어 등)로 발생하던 CVE 미탐을 개선하기 위해 정규화 처리 적용",
          "버전 범위 미반영으로 발생하던 오탐 및 미탐을 줄이기 위해 SemVer 기반 경계값(이상/이하/미만/초과) 비교 로직 구현 (문자열 비교로는 처리되지 않던 2.0.0-rc1 < 2.0.0 프리릴리스 판정 등)",
        ],
      },
      {
        title: "프론트엔드 개발",
        bullets: [
          "CVE / CWE / CPE / CAPEC 등 보안 취약점 정보를 그리드 형태로 시각화하는 UI 구현",
          "분석 대상 시스템 규모가 커질수록 취약점 목록이 방대해져 브라우저 메모리 부족(OOM)이 발생하던 문제를 해결하기 위해 커서 기반 서버 사이드 페이징 적용",
          "심각도(CVSS), 패키지 등 다중 조건 필터링 UI를 구현하고, 검색어 입력 시 디바운스(Debounce)를 적용해 불필요한 조회 요청 감소",
        ],
      },
    ],
  },
  {
    title: "사이버작전사령부 탐색시제",
    company: "쿤텍",
    summary:
      "인터넷이 차단된 국방 폐쇄망 환경에서 사령부 보안 심사 기준과 기관 데이터 표준을 충족하고, 통합 UI 및 SSO 연동 프론트엔드 개발과 폐쇄망 온프레미스 배포를 담당하며 프로젝트를 리딩.",
    tasks: [
      {
        title: "프로젝트 PL",
        bullets: [
          "LIG넥스원 PM과 요구사항 협의 및 기술 스택 선정, 프론트엔드 개발을 겸하며 총 6명(프론트엔드 1명, 백엔드 4명, DevOps 1명) 규모의 프로젝트 리딩",
        ],
      },
      {
        title: "통합 UI 연동 및 프론트엔드 개발",
        bullets: [
          "통합 UI 시스템과의 SSO 인증 연동 및 iframe 화면 연동",
          "통합 UI 기준 해상도에 맞춰 레이아웃을 조정하고, LIG넥스원에서 제공한 컴포넌트 규격에 맞춰 버튼, 인풋 등 UI 요소 제작",
        ],
      },
      {
        title: "국방 폐쇄망 온프레미스 배포 환경 구축",
        bullets: [
          "인터넷이 차단된 국방 폐쇄망 VM 환경에 Podman 기반 rootless 컨테이너 배포 환경 구축",
          "외부망에서 컨테이너 이미지를 tar 파일로 패키징해 CD로 반입 후 배포",
        ],
      },
      {
        title: "보안 심사 대응",
        bullets: [
          "사령부 보안 점검 가이드라인에 따라 컨테이너 root 권한 실행 제거, 취약 버전 DB 패치 등 지적된 보안 취약점을 조치해 보안 심사 통과",
        ],
      },
      {
        title: "기관 데이터 표준화",
        bullets: [
          "기관 DBA 데이터 표준(테이블, 컬럼 명명 규칙 등)에 맞춰 스키마 및 연동 데이터 구조 정비",
        ],
      },
    ],
  },
  {
    title: "자사 ERP 고도화 작업",
    company: "앤로보틱스",
    summary:
      "기존 Oracle DB 구조를 유지한 채 노후화된 .NET 레거시 ERP와 DB 프로시저 로직을 Java/React 기반으로 단계적 전환하고, 화면 분리와 비동기 조회로 조회 지연을 해결했으며 Docker 및 Jenkins CI/CD 배포 환경을 구축.",
    tasks: [
      {
        title: "레거시 분석 및 마이그레이션 (.NET -> Java)",
        bullets: [
          "기존 Oracle DB 스키마를 유지한 상태에서 사내 우선순위에 따라 .NET 레거시 핵심 도메인(AS 관리, 회원 정보, 모델 등록 등)을 Java 기반으로 단계적 전환",
          "Oracle 프로시저와 함수에 분산되어 있던 비즈니스 로직을 제거하고 Java 애플리케이션 레이어로 이관",
        ],
      },
      {
        title: "인증 및 부서/직급별 권한 제어 구현",
        bullets: [
          "Spring Security 세션 인증과 부서, 직급에 따른 메뉴 및 API 접근 권한 제어 구현",
        ],
      },
      {
        title: "AS 게시판 조회 성능 개선",
        bullets: [
          "단일 화면에서 다중 조인과 대량 데이터를 일괄 조회해 타임아웃까지 발생하던 자사 AS 게시판을 기능별 화면으로 분리하고, 필요한 데이터만 비동기 조회하도록 개선해 2초 이내 화면 로딩 완료",
        ],
      },
      {
        title: "React 기반 프론트엔드 공통화 및 반응형 UI",
        bullets: [
          "React 기반 그리드 테이블 컴포넌트 모듈화로 중복 코드를 줄이고, 모바일/태블릿/데스크탑 대응 반응형 UI 구현",
        ],
      },
      {
        title: "Docker 및 Jenkins CI/CD 파이프라인 구축",
        bullets: [
          "Ubuntu 서버 환경에 Docker 기반 개발/운영 서버를 분리 구축하고, Jenkins CI/CD 파이프라인으로 빌드 및 배포 자동화",
        ],
      },
    ],
  },
  {
    title: "질병관리청 국립의과학지식센터 좌석 예약 키오스크 개발 및 유지보수",
    company: "앤로보틱스",
    summary:
      "기관의 추가 요구사항을 선/후 작업으로 나누어 조율함으로써 납기를 준수했으며, 내부 회원 인증과 RFID 리더기 실시간 연동을 통해 예약 충돌 없이 동작하는 좌석 예약 키오스크 시스템을 구축.",
    tasks: [
      {
        title: "프로젝트 기획 (PM) 및 클라이언트 커뮤니케이션",
        bullets: [
          "기관 요구사항 분석 및 추가 요청의 선/후 작업 분리를 통해 납기 내 기본 요구사항과 핵심 추가 기능(약 90%)을 우선 개발하고, 잔여 10%는 후속 패치로 완료",
          "프로그램 기능 리뷰 및 사용자 매뉴얼 작성",
        ],
      },
      {
        title: "기관 회원 인증 API 연동 및 권한 제어",
        bullets: [
          "기관 내부 회원 인증 API 연동 및 좌석 예약 권한 검증 로직 구현",
        ],
      },
      {
        title: "RFID 리더기 실시간 WebSocket 연동",
        bullets: [
          "키오스크 로컬 RFID 리더기 태깅 이벤트를 WebSocket 양방향 통신으로 연동해 인증, 좌석 배정, 반납 상태 실시간 동기화",
        ],
      },
      {
        title: "데이터베이스 ERD 설계 및 동시 예약 제어",
        bullets: [
          "열람실, 좌석, 시간대별 예약 및 RFID 출입 로그 스키마 설계",
          "키오스크 2대 환경의 접속 규모를 고려해 과도한 분산 락 대신 DB 행 잠금(Row Lock)을 적용해 중복 예약 방지",
        ],
      },
      {
        title: "키오스크 UI 퍼블리싱",
        bullets: [
          "키오스크 터치 환경에 맞춘 좌석 현황, 예약 및 반납 화면 UI 퍼블리싱",
          "실제 키오스크 터치패널 장비에서 조작 테스트를 진행해 화면 구성과 터치 인터랙션 점검",
        ],
      },
      {
        title: "기관 내부망 현장 세팅 및 배포 트러블슈팅",
        bullets: [
          "기관 내부망 방화벽 및 서버실 네트워크 환경에 맞춘 단말기-서버 통신 세팅 및 하드웨어 연동",
          "기존 서버실에 Java 1.7 기반 서비스가 운영 중인 환경에서 전역 설정 충돌 없이 Java 11 실행 경로를 별도 지정해 JAR 애플리케이션 독립 구동",
        ],
      },
    ],
  },
  {
    title: "천재교육 모바일 광고 솔루션 / CRM 개발 및 유지보수",
    company: "엠플랜잇",
    summary:
      "고정 단독 호스팅의 트래픽 한계와 비용 문제를 해결하기 위해 AWS 클라우드 환경으로 전환하고, 단기 집중 트래픽과 선착순 쿠폰 발급 시의 동시성을 제어했으며, 카카오 싱크 연동과 매체별 성과 분석 CRM을 구축.",
    links: [{ label: "천재", url: "https://ad-milkt.com" }],
    tasks: [
      {
        title: "AWS 클라우드 전환 및 대규모 트래픽 대응",
        bullets: [
          "네이버 스페셜 DA 광고(2시간 집행)에 대비해 기존 단독 호스팅에서 Scale-up 대신 EC2 Auto Scaling Group(ASG) Scale-out 구조로 전환, 점심시간 직후 집중된 트래픽 구간(약 30분) 약 230,000 Request 처리",
          "유입 로그 적재, 카카오 싱크 콜백, 이벤트 신청, 선착순 쿠폰 발급 API 등 이벤트 참여 흐름의 연쇄 요청으로 서버 확장 시 DB 커넥션이 급증하는 병목을 Apache JMeter 부하 테스트로 확인하고, 최대 서버 대수를 고려한 커넥션 풀 재조정과 RDS Aurora 도입",
          "AWS CloudWatch 모니터링 기준 스페셜 DA 광고 집행(2시간) 동안 서비스 중단 및 5xx 장애 없이 운영, 평상시 소형 인스턴스 운영으로 월 인프라 비용 약 40% 절감 (월 110만 원 -> 65만 원)",
        ],
      },
      {
        title: "선착순 쿠폰 발급 동시성 이슈 대응",
        bullets: [
          "다수 요청이 동시에 같은 잔여 수량을 조회해 쿠폰이 초과 발급되는 문제를 방지하기 위해 수량 확인과 차감을 단일 UPDATE 문으로 처리하고, 차감에 성공한 경우에만 동일 트랜잭션 내에서 쿠폰을 발급하도록 구현",
        ],
      },
      {
        title: "카카오 싱크 간편 동의 연동",
        bullets: [
          "카카오 싱크 도입을 위한 디벨로퍼스 앱 설정, 개인정보 동의 항목 구성 및 검수 승인 절차 대응",
          "기존 수동 입력 폼을 카카오 싱크 간편 동의로 전환해 입력 이탈을 줄이고, 동일 스페셜 DA 캠페인 기준 DB 신청 증가에 따라 최종 전환 건수 약 20% 이상 개선 (약 33건 -> 40여 건)",
        ],
      },
      {
        title: "매체별 유입 및 전환 성과 분석 CRM 구축",
        bullets: [
          "Google Tag Manager(GTM)와 UTM 파라미터를 연동해 광고 매체, 캠페인별 유입 및 상담 전환 성과 수집",
        ],
      },
      {
        title: "데이터베이스 ERD 설계",
        bullets: [
          "캠페인, 매체 유입 로그, 고객 상담 데이터 간 테이블 관계 설계 및 기간, 매체별 집계 인덱스 설계",
        ],
      },
      {
        title: "모바일 반응형 템플릿 및 크로스 브라우징",
        bullets: [
          "HTML/CSS/JavaScript 공통 템플릿 기반 모바일 반응형 화면 제작 및 디자인팀 협업 UI/UX 개선",
          "주요 인앱 및 모바일 브라우저 호환성 확보",
        ],
      },
    ],
  },
  {
    title: "키움에셋플래너 DB Gathering 사이트 / CRM 개발 및 유지보수",
    company: "엠플랜잇",
    summary:
      "랜딩 페이지를 통해 접수된 고객 상담 데이터를 금융권 보안 기준에 맞춰 기간계 CRM으로 실시간 연계하고, 매체별 전환 성과 측정과 검색 노출 개선을 수행.",
    links: [{ label: "키움", url: "https://www.kiwoomapmall.com" }],
    tasks: [
      {
        title: "클라이언트 CRM API 연동",
        bullets: [
          "클라이언트가 제공한 API 문서 규격에 맞춰 연동 구조를 설계하고, 랜딩 페이지를 통해 접수된 고객 개인정보를 암호화해 유입 매체 파라미터와 함께 기간계 CRM 서버로 실시간 전송",
        ],
      },
      {
        title: "매체별 유입 및 전환 성과 분석 CRM 구축",
        bullets: [
          "Google Tag Manager(GTM) 전환 트리거와 유입 채널 파라미터를 연동해 매체별 전환 성과 분석 CRM 구현",
        ],
      },
      {
        title: "보안 감사 대응",
        bullets: [
          "개인정보 암호화와 SQL Injection, XSS 등 주요 웹 취약점 차단 조치로 보안 감사 대응",
        ],
      },
      {
        title: "데이터베이스 ERD 설계",
        bullets: [
          "유입 매체, 상담 신청, 외부 전송 결과 이력을 분리 설계해 데이터 정합성 확보",
        ],
      },
      {
        title: "SEO 최적화",
        bullets: [
          "메타태그, 사이트맵, 시맨틱 마크업 정비로 PageSpeed(pagespeed.web.dev) 기준 검색엔진 최적화(SEO) 92점 달성 (메리츠화재 공식 보험상품몰 등 동종 보험사 주요 사이트 평균 85점대 대비 상회)",
        ],
      },
      {
        title: "반응형 UI/UX 퍼블리싱",
        bullets: ["디자인팀과 협업해 PC/모바일 UI/UX 개선"],
      },
    ],
  },
  {
    title: "Offerwall API Server 개발",
    company: "엠플랜잇",
    summary:
      "현대해상 등 광고주와 외부 매체사(NBT) 간 API 연동을 중계하며, 리다이렉트 전 참여 키 트래킹과 비인가 콜백 차단, 리워드 중복 적립 방지, 연동 실패 이력 관리 구조를 구축.",
    links: [
      {
        label: "Offerwall",
        url: "https://ofw.adison.co/u/naverpay/ads/1238638",
      },
    ],
    tasks: [
      {
        title: "오퍼월 API 중계 서버 개발",
        bullets: [
          "사용자가 매체사에서 광고주(현대해상 등) 페이지로 리다이렉트되기 직전 전달되는 참여 고유 키(Click ID)를 수신해 참여 이력을 선기록하고, 참여 완료 콜백(Postback)을 연동 대상 API 규격에 맞게 매핑 및 전달",
          "상대방 API 호출 실패 시 요청 데이터와 실패 사유를 별도 이력으로 적재해 누락 없이 추적하고, 제휴 담당자가 엑셀로 추출해 후속 처리할 수 있도록 관리",
        ],
      },
      {
        title: "비인가 요청 차단 및 리워드 중복 방지",
        bullets: [
          "매체사별 발급 토큰과 허용 IP 화이트리스트 검증으로 비인가 콜백 요청 차단",
          "콜백 재전송이나 동시 호출 시 발생할 수 있는 중복 적립을 막기 위해 트랜잭션과 Click ID 유니크 제약을 적용해 리워드 1회 지급 멱등성 보장",
        ],
      },
      {
        title: "데이터베이스 설계 및 관리 (AWS RDS)",
        bullets: [
          "참여 트래킹, 리워드 지급 이력, API 호출 실패 이력 테이블을 분리 설계하고, Click ID 유니크 제약과 캠페인 및 기간 기준 조회 인덱스를 적용해 정합성과 조회 성능 확보",
        ],
      },
    ],
  },
  {
    title:
      "주요 보험사 공식 다이렉트몰 웹 서비스 운영 및 보안 SM 업무\n(흥국생명 / 한화손보 / 롯데손보)",
    company: "엠플랜잇",
    summary:
      "금융권 보안 기준이 적용되는 주요 보험사 다이렉트몰 3곳을 안정적으로 운영하며, 정기 보안 감사 및 악성 트래픽 대응과 웹 접근성, 검색 노출, 신청 전환율 개선을 수행.",
    links: [
      { label: "흥국생명", url: "https://www.heungkukdirect.com" },
      { label: "한화손보", url: "https://www.hwgi.kr" },
      { label: "롯데손보", url: "https://www.lotteinsumall.com" },
    ],
    tasks: [
      {
        title: "웹 보안 및 취약점 점검",
        bullets: [
          "Proxy 서버 기반 트래픽 필터링으로 비정상 및 악성 요청 차단",
          "흥국생명, 한화손보, 롯데손보 정기 웹 보안 취약점 점검 및 조치",
        ],
      },
      {
        title: "금융권 보안 감사 및 사내 보안 관리",
        bullets: [
          "출입통제대장, 장비 및 매체 반출입대장, 개인정보 파기 관리대장 등 금융권 보안 감사 필수 대장 관리",
          "사내 전체 PC 대상 에스원 PS(DLP) 보안 솔루션 설치 및 운영 관리로 내부 정보 유출 통제",
        ],
      },
      {
        title: "클라우드 및 IDC 인프라 운영",
        bullets: [
          "누리호스팅 IDC(한화손보)와 AWS(흥국생명, 롯데손보) 인프라 운영, 정기 백업 및 SSL 인증서 갱신 관리",
        ],
      },
      {
        title: "클라이언트 운영 및 데이터 지원",
        bullets: [
          "클라이언트 요청사항 일정 관리 및 타 부서 월간보고용 맞춤형 쿼리 데이터 가공",
        ],
      },
      {
        title: "검색엔진 최적화 (SEO)",
        bullets: [
          "메타태그, Open Graph, Canonical, robots.txt, sitemap.xml 정비 및 시맨틱 마크업 개선을 통해 Google Search Console 및 네이버 서치어드바이저 주요 진단 항목 통과",
        ],
      },
      {
        title: "전환율 개선 UI/UX 작업",
        bullets: [
          "전환율 하락 구간마다 신청 화면 레이아웃, 버튼, 안내 문구를 개편하고 A/B 테스트로 전환율 비교 검증",
        ],
      },
      {
        title: "웹 접근성 개선",
        bullets: [
          "tabindex 기반 키보드 포커스 이동 제어 및 시맨틱 마크업 정비를 통한 웹 접근성 개선",
        ],
      },
    ],
  },
  {
    title: "자사 홈페이지 리뉴얼 / 어드민 개발",
    company: "엠플랜잇",
    summary:
      "수기 엑셀로 취합하던 매출/실적 보고와 메신저, 구두로 흩어져 누락되던 사내 업무 요청을 어드민 시스템으로 일원화하고, 기업 브랜드 리뉴얼에 맞춰 자사 홈페이지를 개편.",
    links: [{ label: "엠플랜잇", url: "https://www.mplanit.co.kr" }],
    tasks: [
      {
        title: "매출/실적 통계 대시보드 개발",
        bullets: [
          "광고주, 캠페인, 팀 단위 기간별 매출 및 실적 통계 대시보드 구축으로 수기 엑셀 취합 및 월간 보고 업무 자동화",
        ],
      },
      {
        title: "사내 업무 일정 관리 시스템 개발",
        bullets: [
          "메신저와 구두로 오가던 업무 요청을 사내 일정 관리 캘린더(요청 -> 진행 -> 검수 -> 완료)로 일원화하고 마감 알림을 도입해 업무 누락과 일정 지연 감소",
        ],
      },
      {
        title: "홈페이지 리뉴얼 및 반응형 UI 구축",
        bullets: [
          "기업 브랜드 리뉴얼에 맞춘 반응형 UI 구축 및 주요 브라우저 호환성 확보",
        ],
      },
      {
        title: "문의 게시판 메일 발송 연동",
        bullets: [
          "홈페이지 문의 게시판에 외부 메일 발송 서비스를 연동해 고객 문의 접수 시 담당자 메일로 자동 발송되도록 구현",
        ],
      },
    ],
  },
  {
    title: "키딕 (KeyDig) 키워드 분석 솔루션 개발",
    company: "엠플랜잇",
    summary:
      "네이버 API와 검색 결과 크롤링 데이터를 수집해 통합하는 파이프라인을 구축하고, 배치 작업의 서버 비용과 유지보수 비용을 줄이기 위해 서버리스 구조(AWS Lambda)를 적용.",
    links: [{ label: "키딕", url: "https://keydig.io/" }],
    tasks: [
      {
        title: "네이버 Open API 및 검색광고 API 연동",
        bullets: [
          "네이버 검색 Open API와 검색광고 API를 연동해 검색 결과, 검색량, 연관 키워드 데이터를 수집하고 각 API의 응답 포맷을 내부 스키마로 변환 및 통합",
        ],
      },
      {
        title: "키워드 수집 파이프라인 구축",
        bullets: [
          "스케줄링 배치로 네이버 검색 결과를 수집하고, 호출 간격 조절과 재시도 처리로 차단 위험을 줄이며 일자별 연관 검색어 및 노출 순위 이력을 적재",
        ],
      },
      {
        title: "서버리스 시스템 구축 (AWS Lambda)",
        bullets: [
          "배치 및 요청 시점에만 리소스가 구동되도록 AWS Lambda 기반 서버리스 환경을 구성해 상시 유휴 서버 비용과 유지보수 비용 절감",
        ],
      },
      {
        title: "키워드 분석 대시보드 퍼블리싱",
        bullets: [
          "연관 검색어 및 순위 변동 추이를 시각화하는 반응형 대시보드 UI 구현",
          "키워드 데이터 조회 시 화면 블로킹 없이 데이터를 렌더링하도록 React 비동기 클라이언트 컴포넌트 적용",
        ],
      },
    ],
  },
  {
    title: "용인공원 아너스톤 유지보수",
    company: "엠플랜잇",
    summary:
      "Windows(IIS) 기반 웹 서비스 운영과 외부 CRM 실시간 API 연동을 담당하며, 신규 콘텐츠 퍼블리싱 및 PC/모바일 UI 유지보수를 수행.",
    links: [{ label: "용인공원", url: "https://www.yongin-park.com" }],
    tasks: [
      {
        title: "외부 CRM API 연동",
        bullets: [
          "상담 신청 시 외부 CRM 업체가 제공한 REST API 규격에 맞춰 고객 데이터를 실시간 전송하도록 API 연동",
        ],
      },
      {
        title: "윈도우(IIS) 서버 운영 및 관리",
        bullets: [
          "IIS 웹 서버 모니터링, SSL 인증서 갱신, 정기 백업 관리를 통해 안정적으로 서비스 운영",
        ],
      },
      {
        title: "PC/모바일 UI 퍼블리싱 및 유지보수",
        bullets: [
          "클라이언트 요청에 따른 신규 페이지, 배너, 안내 콘텐츠 퍼블리싱 및 기존 화면 UI 수정",
        ],
      },
    ],
  },
  {
    title: "자사 이커머스 및 ERP/WMS 운영/유지보수",
    company: "컴퓨존",
    summary:
      "자사 쇼핑몰과 ERP를 운영하며 외부 협력사 WMS 연동 미들웨어를 개발하고, 이벤트 상품 조회 쿼리 최적화와 이벤트 페이지 템플릿화, 트래픽 급증 시 장애 복구로 주문/재고 데이터 정합성과 운영 안정성을 확보.",
    links: [{ label: "컴퓨존", url: "https://www.compuzone.co.kr" }],
    tasks: [
      {
        title: "외부 WMS 연동 미들웨어 개발",
        bullets: [
          "자사 ERP와 외부 협력사 WMS 간 주문, 출고, 재고 상태를 동기화하는 연동 미들웨어 구축 (협력사마다 다른 JSON/XML 포맷 및 상품, 송장 코드 사내 규격 매핑)",
        ],
      },
      {
        title: "DB 쿼리 최적화",
        bullets: [
          "이벤트 상품 목록 조회 쿼리의 실행계획을 점검해 목록 노출에 불필요한 옵션, 재고 상세 테이블 조인을 제거하고 필요한 컬럼만 조회하도록 개선",
          "복합 인덱스(이벤트 번호, 노출 상태) 적용으로 풀 스캔을 인덱스 조회로 전환, DBeaver 쿼리 반복 실행 기준 평균 3초 -> 평균 1초대로 단축",
        ],
      },
      {
        title: "이벤트 페이지 템플릿 개발",
        bullets: [
          "반복되는 배너, 상품 진열, 탭 영역의 HTML/CSS/JavaScript 구조를 공통 템플릿으로 표준화",
          "신규 이벤트 페이지 제작 기간 단축 (평균 2~3일 -> 1일)",
        ],
      },
      {
        title: "시스템 장애 대응 및 ERP 재고 정합성 관리",
        bullets: [
          "업데이트 배포 전 변경 영향도 점검과 유저 테스트로 실사용 흐름 검증",
          "추석이나 대형 이벤트 등 트래픽 급증으로 ERP 서버가 다운됐을 때, 서버 응답을 점검한 뒤 이커머스 송신 API 로그와 ERP 수신 로그를 대조해 연동이 끊긴 시점을 파악",
          "서버 재부팅 후 누락 구간의 배치 작업으로 이커머스 DB와 ERP 간 주문, 출고, 재고 데이터를 동기화하고 최종 재고 정합성 확인",
        ],
      },
      {
        title: "SEO 최적화",
        bullets: [
          "상품, 이벤트 페이지 기반 동적 메타태그(title, description, keywords, Open Graph), robots.txt 및 사이트맵(XML) 정비로 검색 노출 강화",
        ],
      },
      {
        title: "UI 및 퍼블리싱 유지보수",
        bullets: [
          "이벤트 페이지, 상품 상세 화면의 PC/모바일 마크업 구현 및 UI 유지보수",
        ],
      },
    ],
  },
];
