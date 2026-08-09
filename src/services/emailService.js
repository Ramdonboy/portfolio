import emailjs from '@emailjs/browser';

const RECIPIENT_EMAIL = 'adithkannur123@gmail.com';

/**
 * Sends contact message to adithkannur123@gmail.com and sends auto-reply thank you email to sender.
 * Uses EmailJS when VITE_EMAILJS_* env vars are configured (works on localhost + production).
 * Falls back to FormSubmit for production-only domains.
 */
export async function sendContactMessage(formData) {
  const { name, email, subject, message } = formData;

  const emailJsServiceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
  const emailJsTemplateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
  const emailJsPublicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;
  const emailJsAutoReplyTemplateId = import.meta.env.VITE_EMAILJS_AUTOREPLY_TEMPLATE_ID;

  // ─── Option 1: EmailJS (works on localhost & production) ─────────────────────
  if (emailJsServiceId && emailJsTemplateId && emailJsPublicKey) {
    console.log('[Contact] Sending via EmailJS...');
    try {
      // Send notification to Adith's Gmail
      await emailjs.send(
        emailJsServiceId,
        emailJsTemplateId,
        {
          from_name: name,
          from_email: email,
          to_email: RECIPIENT_EMAIL,
          subject: subject || 'New Portfolio Contact Message',
          message: message,
        },
        emailJsPublicKey
      );
      console.log('[Contact] ✅ Notification email sent to Adith.');

      // Send Auto-Reply / Thank You to Sender
      if (emailJsAutoReplyTemplateId) {
        await emailjs.send(
          emailJsServiceId,
          emailJsAutoReplyTemplateId,
          {
            to_name: name,
            to_email: email,
            subject_reply: subject || 'Your Message to Adith P',
            message_reply: message,
          },
          emailJsPublicKey
        );
        console.log(`[Contact] ✅ Thank-you auto-reply sent to ${email}.`);
      }

      return { success: true, method: 'EmailJS' };
    } catch (err) {
      console.error('[Contact] ❌ EmailJS error:', err?.text || err);
      return {
        success: false,
        error: `EmailJS error: ${err?.text || 'Check your Service ID, Template ID, and Public Key in the .env file.'}`,
      };
    }
  }

  // ─── Option 2: FormSubmit (production domains only, NOT localhost) ────────────
  const isLocalhost = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1';

  if (isLocalhost) {
    console.warn('[Contact] ⚠️ FormSubmit does not work on localhost. Please configure EmailJS via the .env file.');
    return {
      success: false,
      error: 'Email service is not configured for localhost. Please set up EmailJS in your .env file — see the setup guide in the project.',
    };
  }

  console.log('[Contact] Sending via FormSubmit...');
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
        _autoresponse: `Hi ${name},\n\nThank you for reaching out through my portfolio!\n\nI received your message about "${subject || 'your inquiry'}" and will get back to you at ${email} soon.\n\nBest regards,\nAdith P\nFull Stack & Flutter Developer\n${RECIPIENT_EMAIL}`,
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
      error: error.message || 'Unable to send message. Please try reaching out directly via email.',
    };
  }
}

