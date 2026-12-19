import { existsSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const read = (path: string) => readFileSync(new URL(path, import.meta.url), 'utf8');

describe('unified page header contract', () => {
  it('requires a stable title and exposes separate navigation, context, and action slots', () => {
    const source = read('../src/components/ui/PageFrame.tsx');
    expect(source).toContain('title: ReactNode;');
    expect(source).toContain('navigation?: ReactNode;');
    expect(source).toContain('context?: ReactNode;');
    expect(source).toContain('actions?: ReactNode;');
    expect(source).toMatch(/<h1 className="mp-page-title">\{title\}<\/h1>/);
    expect(source).toContain('<div className="mp-page-header-navigation">{navigation}</div>');
    expect(source).not.toContain('children: ReactNode;');
  });

  it('routes every root page either directly through PageHeader or through HandbookModal', () => {
    const rootPages = [
      '../src/components/shell/DesktopMainWorkspace.tsx',
      '../src/components/SettingsPage.tsx',
      '../src/components/TaskStatsPage.tsx',
      '../src/components/AggregatorPage.tsx',
      '../src/components/CropWorkbenchModal.tsx',
      '../src/components/FlowerWorkbenchModal.tsx',
      '../src/components/CookingWorkbenchModal.tsx',
      '../src/components/NeighborWorkbenchModal.tsx',
      '../src/components/CreatureWorkbenchModal.tsx',
      '../src/components/StarseaWorkbenchModal.tsx',
      '../src/components/ResidentAssistModal.tsx',
      '../src/components/photoAlbum/PhotoAlbumHeader.tsx',
    ];
    for (const path of rootPages) {
      const source = read(path);
      expect(
        source.includes('<PageHeader') || source.includes('<HandbookModal'),
        path,
      ).toBe(true);
    }
    expect(read('../src/components/handbook/HandbookUI.tsx')).toContain(
      'title={title}',
    );
  });

  it('keeps one page-navigation implementation and one segmented-control component', () => {
    expect(
      existsSync(
        new URL('../src/components/aggregator/AggregatorTabRail.tsx', import.meta.url),
      ),
    ).toBe(false);
    expect(read('../src/components/ui/FeaturePage.tsx')).not.toContain(
      'export function Segmented',
    );
    expect(read('../src/components/ui/TabRail.tsx')).toContain(
      "overflowMode?: 'scroll' | 'menu'",
    );
  });
});
