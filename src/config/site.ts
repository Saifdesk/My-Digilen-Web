/**
 * Centralized site & contact configuration for DIGILAN.
 *
 * All contact channels and external integrations read from environment variables
 * (or remain blank until configured). When a channel is blank, UI buttons/links
 * for that channel are hidden automatically so no fake details or broken links appear.
 */

export interface SocialLink {
  label: string;
  url: string;
}

export interface SiteConfig {
  brandName: string;
  brandDescriptor: string;
  websiteDomain: string;
  businessEmail: string;
  whatsappNumber: string;
  whatsappPrefillMessage: string;
  phoneNumber: string;
  businessLocation: string;
  socialLinks: {
    linkedin: string;
    instagram: string;
    x: string;
  };
}

function cleanEnv(value: string | undefined): string {
  return (value ?? '').trim();
}

export const siteConfig: SiteConfig = {
  brandName: 'DIGILENZERA',
  brandDescriptor: 'Website Design & Digital Solutions Studio',
  websiteDomain: cleanEnv(import.meta.env.PUBLIC_SITE_URL) || 'https://digilenzera.example',
  businessEmail: cleanEnv(import.meta.env.PUBLIC_CONTACT_EMAIL) || 'saifshaikh.tech@gmail.com',
  whatsappNumber: cleanEnv(import.meta.env.PUBLIC_WHATSAPP_NUMBER) || '+91 74987 84483',
  whatsappPrefillMessage:
    'Hello DIGILENZERA, I would like to discuss a website project for my business.',
  phoneNumber: cleanEnv(import.meta.env.PUBLIC_PHONE_NUMBER) || '+91 74987 84483',
  businessLocation:
    cleanEnv(import.meta.env.PUBLIC_BUSINESS_LOCATION) ||
    'Remote collaboration for Indian & international clients',
  socialLinks: {
    linkedin: cleanEnv(import.meta.env.PUBLIC_LINKEDIN_URL),
    instagram: cleanEnv(import.meta.env.PUBLIC_INSTAGRAM_URL),
    x: cleanEnv(import.meta.env.PUBLIC_X_URL),
  },
};

export function hasConfiguredEmail(): boolean {
  return siteConfig.businessEmail.length > 0;
}

export function hasConfiguredPhone(): boolean {
  return siteConfig.phoneNumber.length > 0;
}

export function getWhatsAppDigits(): string {
  return siteConfig.whatsappNumber.replace(/[^\d]/g, '');
}

export function getWhatsAppUrl(customMessage?: string): string | null {
  const digits = getWhatsAppDigits();
  if (!digits) return null;
  const message = encodeURIComponent(customMessage || siteConfig.whatsappPrefillMessage);
  return `https://wa.me/${digits}?text=${message}`;
}

export function getActiveSocialLinks(): SocialLink[] {
  const candidates: SocialLink[] = [
    { label: 'LinkedIn', url: siteConfig.socialLinks.linkedin },
    { label: 'Instagram', url: siteConfig.socialLinks.instagram },
    { label: 'X', url: siteConfig.socialLinks.x },
  ];
  return candidates.filter((item) => item.url.length > 0);
}
