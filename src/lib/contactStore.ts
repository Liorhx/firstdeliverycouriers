import fs from 'fs/promises';
import path from 'path';
import { siteConfig } from '@/data/siteConfig';

export interface ContactData {
  phoneDisplay: string;
  phoneHref: string;
  whatsappNumber: string;
  defaultWhatsappMessage: string;
  email: string;
  address: string;
  hours: string;
}

const CONTACT_FILE_PATH = path.join(process.cwd(), 'src', 'data', 'contact.json');

export function formatPhoneFields(rawPhone: string, rawWhatsapp?: string) {
  const digits = rawPhone.replace(/\D/g, '');
  let normalized = digits;

  // Normalize 10-digit Indian numbers to 91XXXXXXXXXX
  if (digits.length === 10) {
    normalized = `91${digits}`;
  } else if (digits.length === 11 && digits.startsWith('0')) {
    normalized = `91${digits.slice(1)}`;
  }

  let phoneDisplay = rawPhone.trim();
  if (normalized.length === 12 && normalized.startsWith('91')) {
    const local = normalized.slice(2);
    phoneDisplay = `+91 ${local.slice(0, 5)} ${local.slice(5)}`;
  } else if (normalized.length > 0 && !phoneDisplay.startsWith('+')) {
    phoneDisplay = `+${normalized}`;
  }

  const phoneHref = normalized ? `tel:+${normalized}` : siteConfig.contact.phoneHref;

  let waDigits = (rawWhatsapp || '').replace(/\D/g, '');
  if (!waDigits) {
    waDigits = normalized;
  } else if (waDigits.length === 10) {
    waDigits = `91${waDigits}`;
  } else if (waDigits.length === 11 && waDigits.startsWith('0')) {
    waDigits = `91${waDigits.slice(1)}`;
  }

  return {
    phoneDisplay,
    phoneHref,
    whatsappNumber: waDigits || siteConfig.contact.whatsappNumber,
  };
}

export async function getContactData(): Promise<ContactData> {
  try {
    const raw = await fs.readFile(CONTACT_FILE_PATH, 'utf-8');
    const parsed = JSON.parse(raw) as Partial<ContactData>;
    return {
      phoneDisplay: parsed.phoneDisplay || siteConfig.contact.phoneDisplay,
      phoneHref: parsed.phoneHref || siteConfig.contact.phoneHref,
      whatsappNumber: parsed.whatsappNumber || siteConfig.contact.whatsappNumber,
      defaultWhatsappMessage:
        parsed.defaultWhatsappMessage || siteConfig.contact.defaultWhatsappMessage,
      email: parsed.email || siteConfig.contact.email,
      address: parsed.address || siteConfig.contact.address,
      hours: parsed.hours || siteConfig.contact.hours,
    };
  } catch {
    return {
      phoneDisplay: siteConfig.contact.phoneDisplay,
      phoneHref: siteConfig.contact.phoneHref,
      whatsappNumber: siteConfig.contact.whatsappNumber,
      defaultWhatsappMessage: siteConfig.contact.defaultWhatsappMessage,
      email: siteConfig.contact.email,
      address: siteConfig.contact.address,
      hours: siteConfig.contact.hours,
    };
  }
}

export async function saveContactData(next: ContactData): Promise<{ savedToDisk: boolean }> {
  try {
    await fs.writeFile(CONTACT_FILE_PATH, JSON.stringify(next, null, 2) + '\n', 'utf-8');
    return { savedToDisk: true };
  } catch (err) {
    console.warn('Could not write contact.json to disk (read-only fs?):', err);
    return { savedToDisk: false };
  }
}
