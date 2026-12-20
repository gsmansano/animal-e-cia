import type { ImgHTMLAttributes } from 'react';
import type { ImageAsset } from '@/types';

type StaticImageProps = Omit<ImgHTMLAttributes<HTMLImageElement>, 'src' | 'srcSet' | 'alt' | 'width' | 'height'> & {
  image: ImageAsset;
};

export function StaticImage({ image, sizes, ...props }: StaticImageProps) {
  const srcSet = image.variants
    ? [...image.variants, { src: image.src, width: image.width }].map(({ src, width }) => `${src} ${width}w`).join(', ')
    : undefined;

  return (
    <img
      src={image.src}
      srcSet={srcSet}
      sizes={srcSet ? sizes ?? '100vw' : undefined}
      alt={image.alt}
      width={image.width}
      height={image.height}
      {...props}
    />
  );
}
