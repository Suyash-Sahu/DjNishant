import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, email, inquiryType, message } = body;

    // Validate required fields
    if (!name || !email || !message) {
      return NextResponse.json(
        { success: false, message: 'Missing required fields' },
        { status: 400 }
      );
    }

    // TODO: Implement actual email sending (Resend/SendGrid)
    // For now, log and return success
    
    console.log('Contact form submission:', {
      name,
      email,
      inquiryType,
      message,
      timestamp: new Date().toISOString(),
    });

    // In production:
    // 1. Save to database
    // 2. Send email via Resend/SendGrid
    // 3. Optionally send confirmation email to user

    return NextResponse.json({
      success: true,
      message: 'Message sent successfully!',
    });
  } catch (error) {
    console.error('Contact form error:', error);
    return NextResponse.json(
      { success: false, message: 'Failed to send message' },
      { status: 500 }
    );
  }
}
