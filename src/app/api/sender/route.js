import { NextResponse } from 'next/server';

export async function POST(req) {
  try {
    const formData = await req.formData();

    const data = {
      name: formData.get('name') || '-',
      email: formData.get('email'),
      phone: formData.get('phone') || '-',
      comment: formData.get('comment') || '-',
      program: formData.get('program') || '-',
      location: formData.get('location') || '-',
      adminEmail: formData.get('adminEmail') || 'grandrhythmics@gmail.com',
    };

    const scriptUrl = `https://script.google.com/macros/s/${process.env.APP_SCRIPT_ID}/exec`;

    const response = await fetch(scriptUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });

    const result = await response.json();

    if (result.success) {
      return NextResponse.json({ success: true });
    } else {
      return NextResponse.json(
        { success: false, error: result.error },
        { status: 400 }
      );
    }
  } catch (error) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}
