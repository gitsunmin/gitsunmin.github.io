/**
 * 포트폴리오 PDF에 싣는 사례.
 *
 * - 이 페이지는 `astro dev`에서만 /resume/portfolio/ 로 주입된다(astro.config.mjs의 devOnlyPages).
 * - 본문은 src/content/works의 MDX를 그대로 렌더한다. 여기서는 "어느 문서의 몇 번 문제"인지만 고른다.
 *   문구를 고치려면 works 문서를 고친다 — 이 페이지에 따로 적지 않는다.
 * - 배열 순서가 곧 PDF의 사례 순서다.
 */

export type PortfolioPick = {
  /** data/works.ts의 work id */
  work: string;
  /** 서브 레포(장) slug. 최상위 문서의 사례면 비운다. */
  chapter?: string;
  /** `## 문제 N.`의 N */
  case: number;
};

export const picks: PortfolioPick[] = [
  { work: 'sikbom', chapter: 'consumer-web', case: 1 },
  { work: 'sikbom', chapter: 'consumer-web', case: 2 },
  { work: 'sikbom', chapter: 'boronter-template', case: 1 },
  { work: 'marketbom-pro', chapter: 'macaron-front', case: 1 },
  { work: 'marketbom-pro', chapter: 'vendor-app', case: 1 },
  { work: 'hybrid-app-framework', case: 1 },
  { work: 'doldeuls-forest', case: 1 },
  { work: 'doldeuls-forest', case: 3 },
  { work: 'doldeuls-forest', case: 4 },
];

/** 담지 않은 사례를 마지막 쪽에 한 줄씩 소개할 때 훑는 프로젝트. 사이드 프로젝트의 절 요약은 사례가 아니라 뺀다. */
export const appendixWorks = ['sikbom', 'marketbom-pro', 'hybrid-app-framework', 'doldeuls-forest'];

export const SITE = 'https://gitsunmin.github.io';
