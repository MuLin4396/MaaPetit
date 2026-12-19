import clsx from 'clsx';
import { useTranslation } from 'react-i18next';
import { handbookName } from '@/utils/handbook';
import type { Creature } from '@/utils/handbookCreatures';
import { creatureCardInfo, creatureRankTagClass, creatureThumbClass } from './creatureCardInfo';
import { HandbookItemIcon } from './HandbookItemIcon';
import { CollectionCheck } from './CollectionCheck';

interface Props {
  item: Creature;
  checked: boolean;
  onOpen: (id: string) => void;
  onToggle: (id: string) => void;
  slot?: number;
  compact?: boolean;
}

/** Grid and game album share the same card. Only album slots carry a number and a missing marker. */
export function CreatureCard({ item, checked, onOpen, onToggle, slot, compact = false }: Props) {
  const { t, i18n } = useTranslation();
  const language = i18n.resolvedLanguage ?? i18n.language;
  const name = handbookName(item.names, language);
  const label = (key: string) => t(`handbook.labels.${key}`, { defaultValue: key });
  const album = slot !== undefined;
  const markLabel = `${t('handbook.markOwned')} · ${name}`;
  const number = album && (
    <span className="absolute -top-2 left-2 rounded-xs border border-border bg-bg-elevated px-1.5 text-xs font-semibold tabular-nums text-text-secondary">
      {String(slot).padStart(2, '0')}
    </span>
  );
  const { rankText, locText, seasonPart, timePart, isSeasonRestricted, isTimeRestricted } =
    creatureCardInfo(item, language, t);

  return (
    <article
      data-creature-card={item.id}
      className={clsx(
        'relative @container min-w-0 mp-surface hover:border-border-strong transition-colors flex flex-col gap-3',
        album ? 'pt-4 pb-2.5 px-2.5 @[1400px]:px-3.5' : 'py-3.5 px-[clamp(14px,5cqi,18px)]',
      )}
    >
      {album && !checked && (
        <span className="absolute right-7 -top-[5px] max-w-[calc(100cqi-38px)] truncate rounded-xs bg-bg-elevated px-1 text-caption font-semibold text-accent">
          {label('missing')}
        </span>
      )}
      <CollectionCheck
        checked={checked}
        label={markLabel}
        onToggle={() => onToggle(item.id)}
        className="absolute -top-[7px] -right-[7px] z-10"
      />
      {compact ? (
        <button type="button" onClick={() => onOpen(item.id)} className="flex flex-1 flex-col items-center gap-1 text-sm font-semibold text-text-primary [overflow-wrap:anywhere]">
          {number}
          <HandbookItemIcon name={item.names['zh-CN']} size={64} className="!bg-transparent" />
          {name}
          <span className="text-xs font-normal text-text-secondary">{label(item.habitat)}</span>
        </button>
      ) : (
        <>
          <div className="flex flex-col items-center gap-1.5 min-w-0 @[145px]:flex-row @[145px]:items-start @[145px]:gap-2 @[190px]:gap-2.5 @[250px]:gap-[clamp(16px,5.5cqi,20px)]">
            <div className={clsx(
              'w-[72px] h-[72px] rounded-panel p-1 border shrink-0 inline-flex items-center justify-center overflow-hidden',
              '@[145px]:@max-[190px]:size-[52px]',
              creatureThumbClass(item.rank),
            )}>
              <HandbookItemIcon name={item.names['zh-CN']} size={64} className="max-h-full max-w-full" />
            </div>
            <div className="flex-1 min-w-0 max-w-full min-h-[72px] pt-[1px] flex flex-col gap-[5px] items-center @[145px]:items-start [overflow-wrap:anywhere]">
              <button
                type="button"
                onClick={() => onOpen(item.id)}
                className={clsx(
                  'text-heading font-bold leading-6 text-text-primary max-w-full @[145px]:text-left after:absolute after:inset-0 after:rounded-panel',
                  album ? '@[145px]:@max-[190px]:text-sm' : 'pr-3.5 truncate',
                )}
              >
                {number}{name}
              </button>
              <div className="flex flex-wrap justify-center @[145px]:justify-start gap-1">
                <span className={clsx('mp-badge shrink-0', creatureRankTagClass(item.rank))}>
                  {rankText}
                </span>
                <span className="mp-badge mp-badge-neutral font-medium text-text-secondary shrink-0">
                  {label(item.kind)}
                </span>
              </div>
              <span className="min-h-[18px] text-caption text-text-secondary text-center @[145px]:text-left">{locText}</span>
            </div>
          </div>
          <div className="mt-auto pt-1.5 flex flex-wrap items-center justify-center @[145px]:justify-between gap-2 text-caption leading-4 text-text-muted tabular-nums [overflow-wrap:anywhere]">
            <span className="text-body font-semibold text-text-primary">
              {item.price !== null ? t('handbook.coinsAmount', { price: item.price }) : '—'}
            </span>
            <span className={clsx(
              'inline-flex items-center h-6 px-2 rounded-xs text-caption text-center',
              isSeasonRestricted || isTimeRestricted
                ? 'mp-chip-gold font-semibold'
                : 'bg-bg-panel text-text-secondary font-medium',
            )}>
              {seasonPart} · {timePart}
            </span>
          </div>
        </>
      )}
    </article>
  );
}
