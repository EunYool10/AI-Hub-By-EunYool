import React from 'react';
import { cn } from '../../lib/cn';

export function getPriceMeta(price: string, lang: string) {
  const isKo = lang !== 'en';
  if (price === '무료') return { label: isKo ? '무료' : 'Free', cls: 'text-brand' };
  if (price === '유료') return { label: isKo ? '유료' : 'Paid', cls: 'text-muted' };
  return { label: isKo ? '부분 무료' : 'Freemium', cls: 'text-fg-2' };
}

export const PriceBadge: React.FC<{ price: string; lang: string; className?: string }> = ({ price, lang, className }) => {
  const meta = getPriceMeta(price, lang);
  return (
    <span className={cn('inline-flex items-center h-6 text-xs font-semibold', meta.cls, className)}>
      {meta.label}
    </span>
  );
};
