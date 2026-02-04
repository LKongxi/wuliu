import { create } from 'zustand';
import { Language } from '../i18n';

interface LanguageState {
  language: Language;
  setLanguage: (lang: Language) => void;
}

// 从localStorage加载语言设置
const loadLanguage = (): Language => {
  try {
    const stored = localStorage.getItem('language-storage');
    if (stored) {
      const parsed = JSON.parse(stored);
      return parsed.state?.language || 'zh';
    }
  } catch (e) {
    console.error('Failed to load language', e);
  }
  return 'zh';
};

export const useLanguageStore = create<LanguageState>((set) => ({
  language: loadLanguage(),
  setLanguage: (lang) => {
    localStorage.setItem('language-storage', JSON.stringify({ state: { language: lang } }));
    set({ language: lang });
  },
}));
