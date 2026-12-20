import type { ComponentType, SVGProps } from 'react';
import { CLINIC_INFO } from '@/constants/clinic-info';
import { CONTENT } from '@/constants/content';
import { InstagramIcon, TikTokIcon } from '@/components/icons';
import type { ClinicInfo } from '@/types';

type SocialNetwork = keyof ClinicInfo['social'];

const NETWORKS: Record<SocialNetwork, { name: string; Icon: ComponentType<SVGProps<SVGSVGElement>> }> = {
  instagram: { name: 'Instagram', Icon: InstagramIcon },
  tiktok: { name: 'TikTok', Icon: TikTokIcon },
};

interface SocialLinksProps {
  className?: string;
  linkClassName: string;
  iconClassName: string;
  showHandle?: boolean;
}

export function SocialLinks({ className, linkClassName, iconClassName, showHandle = false }: SocialLinksProps) {
  const entries = Object.entries(CLINIC_INFO.social) as [SocialNetwork, ClinicInfo['social'][SocialNetwork]][];

  return (
    <div className={className}>
      {entries.map(([network, profile]) => {
        const { name, Icon } = NETWORKS[network];
        return (
          <a
            key={network}
            href={profile.link}
            target="_blank"
            rel="noopener noreferrer"
            className={linkClassName}
            aria-label={`${CONTENT.social.followAriaPrefix} ${name}`}
          >
            <Icon className={iconClassName} />
            {showHandle && <span className="font-medium">{profile.handle}</span>}
          </a>
        );
      })}
    </div>
  );
}
