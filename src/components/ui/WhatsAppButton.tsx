import { WHATSAPP_URL } from '@/utils/whatsapp';
import { CONTENT } from '@/constants/content';
import { GLOBAL } from '@/design-system/classes';
import { WhatsAppIcon } from '@/components/icons';

interface WhatsAppButtonProps {
  label: string;
  className?: string;
  labelClassName?: string;
}

export function WhatsAppButton({ label, className = '', labelClassName }: WhatsAppButtonProps) {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${label} - ${CONTENT.whatsapp.channelName}`}
      className={`${GLOBAL.primaryButton} ${className}`}
    >
      <WhatsAppIcon className="w-5 h-5" />
      <span className={labelClassName}>{label}</span>
    </a>
  );
}
