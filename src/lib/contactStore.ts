import fs from 'fs/promises';
import os from 'os';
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
const TMP_CONTACT_FILE_PATH = path.join(os.tmpdir(), 'fdc-contact.json');
const KV_KEY = 'fdc_contact_data';

declare global {
  // eslint-disable-next-line no-var
  var __fdcContactCache: { data: ContactData; updatedAt: number } | undefined;
}

function getDefaultContactData(): ContactData {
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

/**
 * Resolves Upstash Redis / Vercel KV REST credentials across standard and custom Vercel prefixes.
 */
export function getKvCredentials(): { url: string; token: string } | null {
  const directUrl =
    process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL || '';
  const directToken =
    process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN || '';

  if (directUrl && directToken) {
    return { url: directUrl.replace(/\/$/, ''), token: directToken };
  }

  // Fallback: detect prefixed Vercel Marketplace Upstash vars (e.g. MYDB_KV_REST_API_URL)
  for (const [key, value] of Object.entries(process.env)) {
    if (!value) continue;
    if (key.endsWith('_REST_API_URL')) {
      const prefix = key.slice(0, -'_REST_API_URL'.length);
      const token = process.env[`${prefix}_REST_API_TOKEN`];
      if (token) return { url: value.replace(/\/$/, ''), token };
    }
    if (key.endsWith('_REDIS_REST_URL')) {
      const prefix = key.slice(0, -'_REDIS_REST_URL'.length);
      const token = process.env[`${prefix}_REDIS_REST_TOKEN`];
      if (token) return { url: value.replace(/\/$/, ''), token };
    }
  }

  return null;
}

/**
 * Formats phone number strictly as plain digits without '+91' or spaces (e.g. 1234567890).
 * WhatsApp wa.me links use 91 + 10 digits for reliable routing.
 */
export function formatPhoneFields(rawPhone: string, rawWhatsapp?: string) {
  let digits = rawPhone.replace(/\D/g, '');

  if (digits.length === 12 && digits.startsWith('91')) {
    digits = digits.slice(2);
  } else if (digits.length === 11 && digits.startsWith('0')) {
    digits = digits.slice(1);
  }

  const phoneDisplay = digits || siteConfig.contact.phoneDisplay;
  const phoneHref = `tel:${phoneDisplay}`;

  let waDigits = (rawWhatsapp || '').replace(/\D/g, '');
  if (!waDigits) {
    waDigits = digits;
  }
  if (waDigits.length === 10) {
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

function normalizeContactObject(parsed: Partial<ContactData>): ContactData {
  const defaults = getDefaultContactData();
  const formatted = parsed.phoneDisplay
    ? formatPhoneFields(parsed.phoneDisplay, parsed.whatsappNumber)
    : {
        phoneDisplay: defaults.phoneDisplay,
        phoneHref: defaults.phoneHref,
        whatsappNumber: defaults.whatsappNumber,
      };

  return {
    phoneDisplay: formatted.phoneDisplay,
    phoneHref: formatted.phoneHref,
    whatsappNumber: formatted.whatsappNumber,
    defaultWhatsappMessage: parsed.defaultWhatsappMessage || defaults.defaultWhatsappMessage,
    email: parsed.email || defaults.email,
    address: parsed.address || defaults.address,
    hours: parsed.hours || defaults.hours,
  };
}

async function readFromKv(): Promise<ContactData | null> {
  const creds = getKvCredentials();
  if (!creds) return null;

  try {
    const res = await fetch(creds.url, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${creds.token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(['GET', KV_KEY]),
      cache: 'no-store',
    });
    if (!res.ok) return null;
    const json = (await res.json()) as { result?: unknown };
    if (!json.result) return null;

    let parsed: unknown = json.result;
    if (typeof parsed === 'string') {
      parsed = JSON.parse(parsed);
    }
    if (typeof parsed === 'string') {
      parsed = JSON.parse(parsed);
    }
    if (!parsed || typeof parsed !== 'object') return null;

    return normalizeContactObject(parsed as Partial<ContactData>);
  } catch {
    return null;
  }
}

async function writeToKv(data: ContactData): Promise<boolean> {
  const creds = getKvCredentials();
  if (!creds) return false;

  try {
    const res = await fetch(creds.url, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${creds.token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(['SET', KV_KEY, JSON.stringify(data)]),
      cache: 'no-store',
    });
    if (!res.ok) return false;
    const json = (await res.json()) as { result?: string; error?: string };
    return json.result === 'OK';
  } catch {
    return false;
  }
}

async function writeToGitHub(data: ContactData): Promise<boolean> {
  const token = process.env.GITHUB_TOKEN;
  const repo = process.env.GITHUB_REPO || 'Liorhx/firstdeliverycouriers';
  if (!token) return false;

  try {
    const apiUrl = `https://api.github.com/repos/${repo}/contents/src/data/contact.json`;
    const getRes = await fetch(apiUrl, {
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: 'application/vnd.github+json',
      },
      cache: 'no-store',
    });
    let sha: string | undefined;
    if (getRes.ok) {
      const existing = (await getRes.json()) as { sha?: string };
      sha = existing.sha;
    }

    const contentBase64 = Buffer.from(JSON.stringify(data, null, 2) + '\n', 'utf-8').toString(
      'base64'
    );

    const putRes = await fetch(apiUrl, {
      method: 'PUT',
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: 'application/vnd.github+json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        message: `chore(admin): update contact phone to ${data.phoneDisplay}`,
        content: contentBase64,
        sha,
      }),
    });
    return putRes.ok;
  } catch {
    return false;
  }
}

export async function getContactData(): Promise<ContactData> {
  // 1. External persistent KV store (Upstash / Vercel KV)
  const kvData = await readFromKv();
  if (kvData) return kvData;

  // 2. Runtime memory cache (if updated in active server process)
  if (global.__fdcContactCache?.data) {
    return global.__fdcContactCache.data;
  }

  // 3. Compare bundled src/data/contact.json vs os.tmpdir() fallback
  let repoData: ContactData | null = null;
  let repoMtime = 0;
  try {
    const [raw, stat] = await Promise.all([
      fs.readFile(CONTACT_FILE_PATH, 'utf-8'),
      fs.stat(CONTACT_FILE_PATH),
    ]);
    repoData = normalizeContactObject(JSON.parse(raw) as Partial<ContactData>);
    repoMtime = stat.mtimeMs;
  } catch {
    // Ignore missing file
  }

  let tmpData: ContactData | null = null;
  let tmpMtime = 0;
  try {
    const [raw, stat] = await Promise.all([
      fs.readFile(TMP_CONTACT_FILE_PATH, 'utf-8'),
      fs.stat(TMP_CONTACT_FILE_PATH),
    ]);
    tmpData = normalizeContactObject(JSON.parse(raw) as Partial<ContactData>);
    tmpMtime = stat.mtimeMs;
  } catch {
    // Ignore missing tmp file
  }

  if (tmpData && tmpMtime > repoMtime) {
    return tmpData;
  }
  if (repoData) {
    return repoData;
  }

  return getDefaultContactData();
}

export async function saveContactData(
  next: ContactData
): Promise<{ savedToDisk: boolean; persisted: 'kv' | 'github' | 'disk' | 'tmp' | 'memory' }> {
  global.__fdcContactCache = { data: next, updatedAt: Date.now() };

  // 1. Try Upstash / Vercel KV store if configured
  if (await writeToKv(next)) {
    return { savedToDisk: true, persisted: 'kv' };
  }

  // 2. Try GitHub repo commit if GITHUB_TOKEN is configured
  if (await writeToGitHub(next)) {
    return { savedToDisk: true, persisted: 'github' };
  }

  // 3. Try local/VPS disk write
  const jsonText = JSON.stringify(next, null, 2) + '\n';
  try {
    await fs.writeFile(CONTACT_FILE_PATH, jsonText, 'utf-8');
    return { savedToDisk: true, persisted: 'disk' };
  } catch {
    // 4. Fallback to OS tmpdir
    try {
      await fs.writeFile(TMP_CONTACT_FILE_PATH, jsonText, 'utf-8');
      return { savedToDisk: false, persisted: 'tmp' };
    } catch {
      return { savedToDisk: false, persisted: 'memory' };
    }
  }
}
