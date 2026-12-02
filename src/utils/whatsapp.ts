import type { Language } from '@/types';

export const QANAVALLE_WHATSAPP_NUMBER = '6281386979137';
export const QANAVALLE_WHATSAPP_DISPLAY = '+62 813-8697-9137';

export const DEFAULT_WHATSAPP_MESSAGE: Record<Language, string> = {
  id: 'Halo Qanavalle! Saya tertarik untuk membuat website dan ingin berkonsultasi mengenai kebutuhan project saya.',
  en: 'Halo Qanavalle! Saya tertarik untuk membuat website dan ingin berkonsultasi mengenai kebutuhan project saya.',
};

export function buildWhatsAppUrl(customMessage?: string, lang: Language = 'id'): string {
  const message = customMessage?.trim() || DEFAULT_WHATSAPP_MESSAGE[lang];
  return `https://wa.me/${QANAVALLE_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export interface InquiryFormPayload {
  name: string;
  organization?: string;
  projectType?: string;
  budgetRange?: string;
  message?: string;
}

export function formatInquiryWhatsAppMessage(
  payload: InquiryFormPayload,
  lang: Language
): string {
  const lines: string[] = [];

  if (lang === 'id') {
    lines.push('Halo Qanavalle! Saya ingin berkonsultasi mengenai pembuatan website.');
    lines.push('');
    lines.push(`• Nama: ${payload.name.trim()}`);
    if (payload.organization?.trim()) {
      lines.push(`• Bisnis / Organisasi: ${payload.organization.trim()}`);
    }
    if (payload.projectType?.trim()) {
      lines.push(`• Jenis Project: ${payload.projectType.trim()}`);
    }
    if (payload.budgetRange?.trim()) {
      lines.push(`• Estimasi Budget: ${payload.budgetRange.trim()}`);
    }
    if (payload.message?.trim()) {
      lines.push(`• Detail Kebutuhan: ${payload.message.trim()}`);
    }
  } else {
    lines.push('Hello Qanavalle! I would like to consult about building a website.');
    lines.push('');
    lines.push(`• Name: ${payload.name.trim()}`);
    if (payload.organization?.trim()) {
      lines.push(`• Business / Organization: ${payload.organization.trim()}`);
    }
    if (payload.projectType?.trim()) {
      lines.push(`• Project Type: ${payload.projectType.trim()}`);
    }
    if (payload.budgetRange?.trim()) {
      lines.push(`• Budget Range: ${payload.budgetRange.trim()}`);
    }
    if (payload.message?.trim()) {
      lines.push(`• Project Brief: ${payload.message.trim()}`);
    }
  }

  return lines.join('\n');
}
