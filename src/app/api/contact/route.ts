import { NextRequest, NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { isAdminAuthenticated } from '@/lib/adminAuth';
import {
  formatPhoneFields,
  getContactData,
  getKvCredentials,
  saveContactData,
} from '@/lib/contactStore';

export const dynamic = 'force-dynamic';

export async function GET() {
  const data = await getContactData();
  const kvConfigured = Boolean(getKvCredentials());
  return NextResponse.json({ success: true, kvConfigured, data });
}

async function handleUpdate(request: NextRequest) {
  if (!isAdminAuthenticated()) {
    return NextResponse.json(
      { success: false, error: 'Unauthorized. Please log in to admin first.' },
      { status: 401 }
    );
  }

  try {
    const body = await request.json().catch(() => ({}));
    const current = await getContactData();

    const rawPhone = typeof body.phone === 'string' ? body.phone.trim() : '';
    const digitsOnly = rawPhone.replace(/\D/g, '');
    if (!rawPhone || digitsOnly.length < 10) {
      return NextResponse.json(
        { success: false, error: 'Please enter a valid 10-digit phone number.' },
        { status: 400 }
      );
    }

    const rawWhatsapp =
      typeof body.whatsapp === 'string' && body.whatsapp.trim() ? body.whatsapp.trim() : rawPhone;

    const formatted = formatPhoneFields(rawPhone, rawWhatsapp);

    const updated = {
      ...current,
      phoneDisplay: formatted.phoneDisplay,
      phoneHref: formatted.phoneHref,
      whatsappNumber: formatted.whatsappNumber,
      hours: typeof body.hours === 'string' && body.hours.trim() ? body.hours.trim() : current.hours,
      address:
        typeof body.address === 'string' && body.address.trim()
          ? body.address.trim()
          : current.address,
      defaultWhatsappMessage:
        typeof body.defaultWhatsappMessage === 'string' && body.defaultWhatsappMessage.trim()
          ? body.defaultWhatsappMessage.trim()
          : current.defaultWhatsappMessage,
    };

    const { savedToDisk, persisted } = await saveContactData(updated);

    try {
      revalidatePath('/');
    } catch {
      // Ignore revalidation errors in dynamic environments
    }

    return NextResponse.json({
      success: true,
      savedToDisk,
      persisted,
      data: updated,
    });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Failed to update contact details.';
    return NextResponse.json({ success: false, error: message }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  return handleUpdate(request);
}

export async function PUT(request: NextRequest) {
  return handleUpdate(request);
}
