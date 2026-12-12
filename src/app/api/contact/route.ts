import { NextRequest, NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { isAdminAuthenticated } from '@/lib/adminAuth';
import { formatPhoneFields, getContactData, saveContactData } from '@/lib/contactStore';

export async function GET() {
  const data = await getContactData();
  return NextResponse.json({ success: true, data });
}

export async function PUT(request: NextRequest) {
  if (!isAdminAuthenticated()) {
    return NextResponse.json(
      { success: false, error: 'Unauthorized. Please log in to admin first.' },
      { status: 401 }
    );
  }

  try {
    const body = await request.json();
    const current = await getContactData();

    const rawPhone = typeof body.phone === 'string' ? body.phone.trim() : '';
    if (!rawPhone || rawPhone.replace(/\D/g, '').length < 7) {
      return NextResponse.json(
        { success: false, error: 'Please enter a valid phone number (at least 7 digits).' },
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

    const { savedToDisk } = await saveContactData(updated);
    revalidatePath('/');

    return NextResponse.json({
      success: true,
      savedToDisk,
      data: updated,
    });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Failed to update contact details.';
    return NextResponse.json({ success: false, error: message }, { status: 500 });
  }
}
