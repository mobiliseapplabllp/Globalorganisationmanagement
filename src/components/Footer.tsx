import { useLanguage } from '../contexts/LanguageContext';

export function Footer() {
  const currentYear = new Date().getFullYear();
  const { t } = useLanguage();

  return (
    <footer className="border-t bg-neutral-50 px-6 py-1.5 relative z-0">
      <div className="flex items-center justify-center text-xs text-neutral-500">
        <p>{t('footer.copyright').replace('2024', String(currentYear))}</p>
      </div>
    </footer>
  );
}