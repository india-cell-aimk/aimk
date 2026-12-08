import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  description: string;
  breadcrumbCurrent: string;
}

export const PageHeader: React.FC<PageHeaderProps> = ({
  eyebrow,
  title,
  description,
  breadcrumbCurrent,
}) => {
  const { t } = useLanguage();

  return (
    <section className="bg-[#F5F7FA] border-b border-[#E5E9EF]">
      <div className="institutional-container py-10 sm:py-12 lg:py-14">
        <nav aria-label="Breadcrumb" className="text-xs text-[#657181] mb-4 flex items-center gap-2">
          <Link to="/" className="hover:text-[#142D4E] font-medium transition-colors">
            {t('Home', 'முகப்பு')}
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-[#142D4E] font-semibold">{breadcrumbCurrent}</span>
        </nav>

        <div className="max-w-3xl space-y-3">
          <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#55A9DC]">
            {eyebrow}
          </p>
          <h1 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#142D4E] leading-tight">
            {title}
          </h1>
          <p className="text-sm sm:text-base text-[#657181] leading-relaxed">
            {description}
          </p>
        </div>
      </div>
    </section>
  );
};
