import React from 'react';
import { Star, Trash2, ArrowUpRight } from 'lucide-react';
import { AITool } from '../types';
import { getCategoryLabel, getToolDescription, Language } from '../lib/translations';
import { getCategoryVisual } from '../lib/categories';
import { getToolFeatureTags } from '../lib/toolTags';
import { cn } from '../lib/cn';
import { AIFavicon } from './AIFavicon';
import { PriceBadge } from './ui/Badges';

interface AICardProps {
  tool: AITool;
  isBookmarked: boolean;
  onToggleBookmark: (id: number) => void;
  onDeleteCustomTool?: (id: number) => void;
  onOpenDetail?: (tool: AITool) => void;
  index: number;
  lang?: Language;
}

export const AICard: React.FC<AICardProps> = ({
  tool, isBookmarked, onToggleBookmark, onDeleteCustomTool, onOpenDetail, lang = 'ko',
}) => {
  const isKo = lang === 'ko';
  const { Icon, text } = getCategoryVisual(tool.category);
  const featureTags = getToolFeatureTags(tool, lang);
  const bookmarkLabel = isBookmarked
    ? (isKo ? '북마크 해제' : 'Remove bookmark')
    : (isKo ? '북마크 추가' : 'Add bookmark');

  return (
    <article
      data-tool-card
      className="group relative flex h-full flex-col rounded-lg border border-line bg-surface p-4 transition-colors hover:border-line-strong sm:p-5"
    >
      <div className="flex items-start gap-3">
        <AIFavicon
          url={tool.url}
          name={tool.name}
          customIcon={tool.icon || tool.iconUrl || tool.logoUrl}
          className="h-10 w-10 shrink-0 rounded-lg"
        />
        <div className="min-w-0 flex-1">
          <h3 className="text-base font-semibold leading-snug text-fg break-keep [overflow-wrap:anywhere]">
            <button
              type="button"
              data-open
              onClick={() => onOpenDetail?.(tool)}
              className="text-left focus-visible:outline-none after:absolute after:inset-0 after:rounded-lg focus-visible:after:outline-2 focus-visible:after:outline-accent focus-visible:after:outline-offset-2"
            >
              {tool.name}
              <span className="sr-only">{isKo ? ' 자세히 보기' : ' — view details'}</span>
            </button>
          </h3>
          <p className="mt-1 flex items-center gap-1.5 text-xs text-muted">
            <Icon className={cn('h-3.5 w-3.5 shrink-0', text)} aria-hidden="true" />
            {getCategoryLabel(tool.category, lang)}
          </p>
        </div>
        <button
          type="button"
          onClick={() => onToggleBookmark(tool.id)}
          aria-pressed={isBookmarked}
          aria-label={bookmarkLabel}
          title={bookmarkLabel}
          className={cn(
            'relative z-10 -mr-1 -mt-1 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg transition-colors',
            isBookmarked ? 'text-amber-400 hover:bg-amber-400/10' : 'text-subtle hover:bg-fg/[0.06] hover:text-amber-400'
          )}
        >
          <Star className={cn('h-[18px] w-[18px]', isBookmarked && 'fill-amber-400')} />
        </button>
      </div>

      <p className="mt-3 text-sm leading-relaxed text-fg-2 break-keep [overflow-wrap:anywhere]">
        {getToolDescription(tool, lang)}
      </p>

      {featureTags.length > 0 && (
        <ul className="mt-3 flex flex-wrap gap-1.5" aria-label={isKo ? '특징' : 'Features'}>
          {featureTags.map((tag) => (
            <li key={tag} className="rounded-md bg-fg/[0.05] px-2 py-1 text-xs text-muted">{tag}</li>
          ))}
        </ul>
      )}

      <div className="mt-auto flex items-center justify-between gap-2 pt-4">
        <PriceBadge price={tool.price} lang={lang} />
        <div className="relative z-10 flex items-center gap-1">
          {tool.isCustom && onDeleteCustomTool && (
            <button
              type="button"
              onClick={() => onDeleteCustomTool(tool.id)}
              aria-label={isKo ? `${tool.name} 삭제` : `Delete ${tool.name}`}
              title={isKo ? '삭제' : 'Delete'}
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-subtle hover:bg-rose-500/10 hover:text-rose-400"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          )}
          <a
            href={tool.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-8 items-center gap-1 rounded-lg px-2 text-xs font-semibold text-muted hover:bg-fg/[0.07] hover:text-fg"
          >
            {isKo ? '바로가기' : 'Visit'}
            <ArrowUpRight className="h-3.5 w-3.5" />
            <span className="sr-only">{isKo ? '(새 창)' : '(opens in new tab)'}</span>
          </a>
        </div>
      </div>
    </article>
  );
};
