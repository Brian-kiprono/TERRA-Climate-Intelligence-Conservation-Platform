import { useState } from 'react';
import { Mountain } from 'lucide-react';
import { getMediaAsset } from '@/src/data/mediaAssets';

interface ResponsivePictureProps {
  imageId: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  showCaption?: boolean;
}

export function ResponsivePicture({
  imageId,
  className = '',
  imgClassName = '',
  priority = false,
  showCaption = false,
}: ResponsivePictureProps) {
  const asset = getMediaAsset(imageId);
  const [failed, setFailed] = useState(false);

  return (
    <figure className={`m-0 overflow-hidden ${className}`}>
      {failed ? (
        <div
          role="img"
          aria-label={asset.alt}
          className="flex h-full w-full flex-col items-center justify-center gap-2 bg-[var(--terra-bg-elevated)] p-6 text-center text-[var(--terra-ink-secondary)]"
          style={{ aspectRatio: asset.aspectRatio === '16:9' ? '16 / 9' : '4 / 3' }}
        >
          <Mountain className="h-7 w-7 text-[var(--terra-forest-deep)]" aria-hidden="true" />
          <span className="text-sm font-medium">{asset.title}</span>
        </div>
      ) : (
        <img
          src={asset.url}
          alt={asset.alt}
          width={asset.width}
          height={asset.height}
          loading={priority ? 'eager' : 'lazy'}
          decoding={priority ? 'sync' : 'async'}
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className={`block h-full w-full object-cover ${imgClassName}`}
        />
      )}
      {showCaption && (
        <figcaption className="mt-2 text-xs italic text-[var(--terra-ink-muted)]">
          {asset.caption}
        </figcaption>
      )}
    </figure>
  );
}
