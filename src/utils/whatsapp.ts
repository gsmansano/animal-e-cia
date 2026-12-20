import { CLINIC_INFO } from '@/constants/clinic-info';
import { CONTENT } from '@/constants/content';

export const WHATSAPP_URL = `${CLINIC_INFO.whatsapp.link}?text=${encodeURIComponent(CONTENT.whatsapp.prefilledMessage)}`;
