/** 화면 언어: 고른 언어로 글자를 바꾼다. 사전은 i18n-msgs.ts */
import { MSG } from './i18n-msgs';

export type Lang = 'ko' | 'en' | 'ja' | 'zh';
export type LangSetting = Lang | 'auto';
export const LANGS: { id: Lang; name: string }[] = [
  { id: 'ko', name: '한국어' },
  { id: 'en', name: 'English' },
  { id: 'ja', name: '日本語' },
  { id: 'zh', name: '中文 (简体)' },
];
const IDX: Record<Lang, number> = { ko: 0, en: 1, ja: 2, zh: 3 };
const HTML_LANG: Record<Lang, string> = { ko: 'ko', en: 'en', ja: 'ja', zh: 'zh-Hans' };

/** 시스템 언어에서 고른다 (모르는 언어면 영어) */
export function systemLang(): Lang {
  const l = (navigator.language || 'ko').toLowerCase();
  if (l.startsWith('ko')) return 'ko';
  if (l.startsWith('ja')) return 'ja';
  if (l.startsWith('zh')) return 'zh';
  return 'en';
}

let cur: Lang = 'ko';
export const lang = () => cur;

export function t(key: string, vars?: Record<string, string | number>): string {
  const row = MSG[key];
  let s = row ? row[IDX[cur]] || row[0] : key;
  if (vars) for (const [k, v] of Object.entries(vars)) s = s.split(`{${k}}`).join(String(v));
  return s;
}

/** 요일: 메인이 보내는 '일'~'토' 한 글자를 고른 언어로 */
const DOW_KO = '일월화수목금토';
const DOW_SHORT: Record<Lang, string[]> = {
  ko: [...DOW_KO],
  en: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
  ja: [...'日月火水木金土'],
  zh: ['周日', '周一', '周二', '周三', '周四', '周五', '周六'],
};
const DOW_LONG: Record<Lang, string[]> = {
  ko: [...DOW_KO].map((d) => `${d}요일`),
  en: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
  ja: [...'日月火水木金土'].map((d) => `${d}曜日`),
  zh: ['周日', '周一', '周二', '周三', '周四', '周五', '周六'],
};
const dowIndex = (d: string | number) => (typeof d === 'number' ? d : DOW_KO.indexOf(d));
export const dowShort = (d: string | number) => DOW_SHORT[cur][dowIndex(d)] ?? String(d);
export const dowLong = (d: string | number) => DOW_LONG[cur][dowIndex(d)] ?? String(d);

/** 메인 프로세스가 한국어로 만든 이름(기기 · 앱 종류)을 고른 언어로 */
const DATA_WORDS: [string, string][] = [
  ['그 밖의 앱', 'd.otherApps'], ['이 Mac', 'd.thisMac'], ['이 PC', 'd.thisPc'], ['다른 기기', 'd.other'],
  ['음악', 'd.music'], ['영상', 'd.video'], ['게임', 'd.game'], ['통화', 'd.call'], ['브라우저', 'd.browser'], ['기타', 'd.etc'],
];
export function trData(s: string): string {
  if (cur === 'ko' || !s) return s;
  if (s.length === 1 && DOW_KO.includes(s)) return dowShort(s);
  let out = s;
  for (const [ko, key] of DATA_WORDS) if (out.includes(ko)) out = out.split(ko).join(t(key));
  return out;
}

/** 고정 글자 바꾸기: data-i18n(내용, <br><em> 허용), data-i18n-ph, data-i18n-aria, data-i18n-title */
export function applyDom(root: ParentNode = document): void {
  root.querySelectorAll<HTMLElement>('[data-i18n]').forEach((el) => { el.innerHTML = t(el.dataset.i18n!); });
  root.querySelectorAll<HTMLInputElement>('[data-i18n-ph]').forEach((el) => { el.placeholder = t(el.dataset.i18nPh!); });
  root.querySelectorAll<HTMLElement>('[data-i18n-aria]').forEach((el) => el.setAttribute('aria-label', t(el.dataset.i18nAria!)));
  root.querySelectorAll<HTMLElement>('[data-i18n-title]').forEach((el) => { el.title = t(el.dataset.i18nTitle!); });
}

/** 언어를 바꾼다. 바뀌었으면 true */
export function setLang(setting: LangSetting | undefined): boolean {
  const next = !setting || setting === 'auto' ? systemLang() : setting;
  if (next === cur && document.documentElement.lang === HTML_LANG[next]) return false;
  cur = next;
  document.documentElement.lang = HTML_LANG[next];
  applyDom();
  return true;
}
