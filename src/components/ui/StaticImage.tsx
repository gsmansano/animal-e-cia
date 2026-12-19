import type { ImgHTMLAttributes } from 'react';
import type { ImageAsset } from '@/types';

type StaticImageProps = Omit<ImgHTMLAttributes<HTMLImageElement>, 'src' | 'alt' | 'width' | 'height'> & {
  image: ImageAsset;
};

export function StaticImage({ image, ...props }: StaticImageProps) {
  return <img src={image.src} alt={image.alt} width={image.width} height={image.height} {...props} />;
}
