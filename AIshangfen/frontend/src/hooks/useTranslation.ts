import { useLanguageStore } from '../store/language';
import { t as translate, Translations } from '../i18n';

export function useTranslation() {
  const { language } = useLanguageStore();

  const t = (key: string, params?: Record<string, string>) => {
    return translate(key, language, params);
  };

  return { t, language };
}
