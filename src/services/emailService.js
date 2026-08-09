import emailjs from '@emailjs/browser';

const RECIPIENT_EMAIL = 'adithkannur123@gmail.com';

/**
 * Sends contact message to adithkannur123@gmail.com.
 * Auto thank-you reply to sender is handled by EmailJS template's built-in Auto-Reply tab.
 * Uses EmailJS when VITE_EMAILJS_* env vars are configured (works on localhost + production).
 * Falls back to FormSubmit for production-only domains (no auto-reply on fallback).
 */
export async function sendContactMessage(formData) {
  const { name, email, subject, message } = formData;

  const emailJsServiceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
  const emailJsTemplateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
  const emailJsPublicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

  // ─── Option 1: EmailJS (works on localhost & production) ─────────────────────
  // Auto-reply thank-you email to sender is configured inside the EmailJS
  // template's "Auto-Reply" tab — no second API call needed.
  if (emailJsServiceId && emailJsTemplateId && emailJsPublicKey) {
    console.log('[Contact] Sending via EmailJS...');
    try {
      await emailjs.send(
        emailJsServiceId,
        emailJsTemplateId,
        {
          from_name: name,
          from_email: email,
          subject: subject || 'New Portfolio Contact Message',
          message: message,
        },
        emailJsPublicKey
      );
      console.log(`[Contact] ✅ Message sent to Adith. Auto-reply dispatched to ${email} via EmailJS template.`);
      return { success: true, method: 'EmailJS' };
    } catch (err) {
      console.error('[Contact] ❌ EmailJS error:', err?.text || err);
      return {
        success: false,
        error: `EmailJS error: ${err?.text || 'Check your Service ID, Template ID, and Public Key in Vercel environment variables.'}`,
      };
    }
  }

  // ─── Option 2: FormSubmit (production domains only, NOT localhost) ────────────
  const isLocalhost =
    window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1';

  if (isLocalhost) {
    console.warn('[Contact] ⚠️ EmailJS is not configured. Add VITE_EMAILJS_* to your .env file for localhost testing.');
    return {
      success: false,
      error: 'Email service is not configured. Please set up EmailJS — follow the setup guide in the project docs.',
    };
  }

  // FormSubmit fallback for production (delivers to Adith only; auto-reply unreliable via AJAX)
  console.log('[Contact] No EmailJS config found. Sending via FormSubmit (no auto-reply)...');
  try {
    const response = await fetch(`https://formsubmit.co/ajax/${RECIPIENT_EMAIL}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
      body: JSON.stringify({
        name,
        email,
        subject: subject ? `[Portfolio Inquiry] ${subject}` : `[Portfolio Inquiry] Message from ${name}`,
        message,
        _template: 'table',
        _subject: `New Portfolio Message from ${name} (${email})`,
      }),
    });

    if (response.ok) {
      console.log('[Contact] ✅ Message delivered via FormSubmit.');
      return { success: true, method: 'FormSubmit' };
    }

    const data = await response.json();
    throw new Error(data.message || 'FormSubmit delivery failed.');
  } catch (error) {
    console.error('[Contact] ❌ FormSubmit error:', error);
    return {
      success: false,
      error: error.message || 'Unable to send message. Please reach out directly via email.',
    };
  }
}


