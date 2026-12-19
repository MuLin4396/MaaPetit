import { useCallback, type ComponentPropsWithoutRef, type ReactNode } from 'react';
import clsx from 'clsx';

type PageFrameProps = ComponentPropsWithoutRef<'div'> & {
  as?: 'div' | 'section';
  split?: boolean;
  scrollKey?: string;
};

/** A single scroll surface by default. Split views keep independent pane scroll positions. */
export function PageFrame({ as: Root = 'div', split, scrollKey, className, ...props }: PageFrameProps) {
  const resetScroll = useCallback((frame: HTMLElement | null) => {
    if (scrollKey !== undefined && frame) frame.scrollTop = 0;
  }, [scrollKey]);

  return (
    <Root
      ref={resetScroll}
      className={clsx('mp-page', split && 'mp-page-split', className)}
      {...props}
    />
  );
}

interface PageHeaderProps {
  title: ReactNode;
  /** Optional control placed before the title, such as a back button. */
  leading?: ReactNode;
  /** Page-level view navigation. It always gets its own consistent strip below the title row. */
  navigation?: ReactNode;
  /** Read-only status, progress, account context, or other compact metadata. */
  context?: ReactNode;
  /** Page-level commands. Keep at most one primary action. */
  actions?: ReactNode;
  backBanner?: ReactNode;
  className?: string;
}

export function PageHeader({
  title,
  leading,
  navigation,
  context,
  actions,
  backBanner,
  className,
}: PageHeaderProps) {
  // Tauri stops at the nearest drag attribute. A bare attribute on a layout
  // wrapper would mask "deep" for its descendants. Buttons and tabs opt out automatically.
  return (
    <>
      <header data-tauri-drag-region="deep" className={clsx('mp-page-header', className)}>
        <div className="mp-page-header-row">
          <div className="mp-page-header-left">
            {backBanner && (
              <span className="hidden md:inline-flex shrink-0">{backBanner}</span>
            )}
            {leading}
            <h1 className="mp-page-title">{title}</h1>
          </div>
          {(context || actions) && (
            <div className="mp-page-header-right">
              {context && <div className="mp-page-header-context">{context}</div>}
              {actions && <div className="mp-page-header-actions">{actions}</div>}
            </div>
          )}
        </div>
        {navigation && <div className="mp-page-header-navigation">{navigation}</div>}
      </header>
      {backBanner && (
        <div className="mp-page-header-back-banner md:hidden shrink-0 h-[34px] px-3 bg-[var(--mp-accent-soft)] flex items-center">
          {backBanner}
        </div>
      )}
    </>
  );
}

type PageToolbarProps = ComponentPropsWithoutRef<'div'> & {
  as?: 'div' | 'nav' | 'section';
};

/** Optional second-level page tools. It shares the page header gutter and wraps before crowding. */
export function PageToolbar({
  as: Root = 'div',
  className,
  ...props
}: PageToolbarProps) {
  return <Root className={clsx('mp-page-toolbar', className)} {...props} />;
}
