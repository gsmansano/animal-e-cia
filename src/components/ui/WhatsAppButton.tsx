import { WHATSAPP_URL } from '@/utils/whatsapp';
import { GLOBAL } from '@/design-system/classes';
import { WhatsAppIcon } from '@/components/icons';

interface WhatsAppButtonProps {
  label: string;
  ariaLabel: string;
  className?: string;
  labelClassName?: string;
}

export function WhatsAppButton({ label, ariaLabel, className = '', labelClassName }: WhatsAppButtonProps) {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={ariaLabel}
      className={`${GLOBAL.primaryButton} !inline-flex flex-row items-center justify-center gap-2 whitespace-nowrap ${className}`}
    >
      <WhatsAppIcon className="w-5 h-5" />
      <span className={labelClassName}>{label}</span>
    </a>
  );
}
