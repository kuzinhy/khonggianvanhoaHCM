import { BIO_CHAPTERS, CLASSIC_WORKS_15, OFFICIAL_ATTRIBUTION_SOURCES, VERIFIED_QUOTES_12 } from '../hcmCoreDataset';
import { DEEP_CHRONICLE_EVENTS_60, DEEP_ERA_MONOGRAPHS_8 } from '../data/hcmDeepChronicleData';
import { GENERAL_STORIES } from '../data/hcmGeneralStoriesData';
import { HCM_DISCOVERY_SOURCES } from '../data/hcmDiscoverySources';
import { HCM_DOMAINS } from './hcmNavigation';
import type { SpaceTab } from '../components/ProfessionalNavbar';

export type SmartKind = 'Chuyên mục' | 'Chuyện kể' | 'Tác phẩm' | 'Dấu mốc' | 'Lời dạy' | 'Nguồn mở';
export interface SmartDocument {
  id: string;
  kind: SmartKind;
  title: string;
  summary: string;
  source: string;
  tab: SpaceTab;
  url?: string;
}

export const normalizeSearch = (text: string) =>
  text
    .toLocaleLowerCase('vi')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

export const SMART_DOCUMENTS: SmartDocument[] = [
  ...Object.values(HCM_DOMAINS)
    .filter((d) => !d.isModal && d.key !== 'CMS')
    .map((d) => ({
      id: `page:${d.key}`,
      kind: 'Chuyên mục' as const,
      title: d.label,
      summary: d.title,
      source: 'Chuyên mục của website',
      tab: d.key as SpaceTab,
    })),
  ...BIO_CHAPTERS.map((c) => ({
    id: `bio:${c.id}`,
    kind: 'Chuyên mục' as const,
    title: c.title,
    summary: `${c.period}. ${c.summary}`,
    source: 'Kho tiểu sử 06 chương chuyên khảo',
    tab: 'BIO' as const,
  })),
  ...DEEP_ERA_MONOGRAPHS_8.map((m) => ({
    id: `era:${m.eraId}`,
    kind: 'Chuyên mục' as const,
    title: `${m.code} (${m.period}): ${m.title}`,
    summary: `${m.subtitle}. ${m.ideologicalBreakthrough}`,
    source: m.primarySources,
    tab: 'TIMELINE' as const,
  })),
  ...GENERAL_STORIES.map((s) => ({
    id: `story:${s.id}`,
    kind: 'Chuyện kể' as const,
    title: s.title,
    summary: `${s.subtitle}. ${s.mainLesson}`,
    source: s.witnessOrSource,
    tab: 'STORIES_LEARNING' as const,
  })),
  ...CLASSIC_WORKS_15.map((w) => ({
    id: `work:${w.id}`,
    kind: 'Tác phẩm' as const,
    title: w.title,
    summary: `${w.year}. ${w.summary}`,
    source: w.citation,
    tab: 'BOOKS' as const,
  })),
  ...DEEP_CHRONICLE_EVENTS_60.map((e) => ({
    id: `event:${e.id}`,
    kind: 'Dấu mốc' as const,
    title: e.title,
    summary: `${e.date} · ${e.location}. ${e.summary}`,
    source: e.citation,
    tab: 'TIMELINE' as const,
  })),
  ...VERIFIED_QUOTES_12.map((q) => ({
    id: `quote:${q.id}`,
    kind: 'Lời dạy' as const,
    title: q.theme,
    summary: q.quote,
    source: `${q.context} · ${q.source}`,
    tab: 'QUOTES' as const,
  })),
  ...HCM_DISCOVERY_SOURCES.map((s) => ({
    id: `source:${s.id}`,
    kind: 'Nguồn mở' as const,
    title: s.title,
    summary: s.summary,
    source: s.provider,
    tab: 'DISCOVERY' as const,
    url: s.url,
  })),
  ...OFFICIAL_ATTRIBUTION_SOURCES.map((s, idx) => ({
    id: `official:${idx}`,
    kind: 'Nguồn mở' as const,
    title: s.label,
    summary: s.description,
    source: s.agency,
    tab: 'OFFICIAL_PORTALS' as const,
    url: s.url,
  })),
];

const indexed = SMART_DOCUMENTS.map((document) => ({
  document,
  title: normalizeSearch(document.title),
  text: normalizeSearch(`${document.title} ${document.summary} ${document.source} ${document.kind}`),
}));

export function searchHeritage(query: string, kind: SmartKind | 'ALL' = 'ALL'): SmartDocument[] {
  const phrase = normalizeSearch(query);
  const terms = phrase.split(' ').filter(Boolean);
  return indexed
    .filter((item) => (kind === 'ALL' || item.document.kind === kind) && terms.every((term) => item.text.includes(term)))
    .map((item) => ({
      ...item,
      score: !phrase
        ? 0
        : (item.title === phrase ? 100 : 0) +
          (item.title.includes(phrase) ? 30 : 0) +
          terms.reduce((score, term) => score + (item.title.split(' ').includes(term) ? 8 : item.title.includes(term) ? 4 : 1), 0),
    }))
    .sort((a, b) => b.score - a.score || a.document.title.localeCompare(b.document.title, 'vi'))
    .map((item) => item.document);
}
