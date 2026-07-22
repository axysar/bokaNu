import { Asset, TYPE_CONFIG } from '@/lib/data';

export function AssetMark({ asset, size = 'md' }: { asset: Asset; size?: 'sm' | 'md' | 'lg' }) {
  const tc = TYPE_CONFIG[asset.type];
  const dim =
    size === 'lg' ? 'h-14 w-14 text-xl' : size === 'sm' ? 'h-10 w-10 text-sm' : 'h-12 w-12 text-base';
  return (
    <div
      className={`${dim} ${tc.bg} ${tc.color} flex flex-shrink-0 items-center justify-center rounded-xl font-display font-semibold tracking-wide`}
      aria-hidden
    >
      {asset.icon}
    </div>
  );
}
