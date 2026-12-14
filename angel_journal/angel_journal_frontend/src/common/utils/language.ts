// src/utils/language.ts
const LANGUAGE_KEY = 'lang';

export const initLanguage = () => {
  const saved = localStorage.getItem(LANGUAGE_KEY);
  if (saved) {
    document.documentElement.lang = saved;
    return saved;
  }

  const browserLang = navigator.language.startsWith('ko') ? 'ko' : 'en';
  localStorage.setItem(LANGUAGE_KEY, browserLang);
  document.documentElement.lang = browserLang;
  return browserLang;
};
