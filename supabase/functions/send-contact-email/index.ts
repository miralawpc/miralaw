import { serve } from "https://deno.land/std@0.190.0/http/server.ts";

const RESEND_API_KEY = Deno.env.get("RESEND_API_KEY");

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
};

interface ContactRequest {
  name: string;
  email: string;
  phone: string;
  details?: string;
}

const handler = async (req: Request): Promise<Response> => {
  // Handle CORS preflight requests
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { name, email, phone, details }: ContactRequest = await req.json();

    console.log("Received contact form submission:", { name, email, phone });

    // Send notification email to Mira
    const notificationRes = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${RESEND_API_KEY}`,
      },
      body: JSON.stringify({
        from: "Mira Law <mira@miralaw.ca>",
        to: ["mira@miralaw.ca"],
        reply_to: email,
        subject: `New Consultation Request: ${name}`,
        html: `
          <h2>New Consultation Request</h2>
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Phone:</strong> ${phone}</p>
          <p><strong>Details:</strong> ${details || 'No additional details provided.'}</p>
          <hr />
          <p><em>This message was sent from the Mira Law website contact form.</em></p>
        `,
      }),
    });

    if (!notificationRes.ok) {
      const errorData = await notificationRes.text();
      console.error("Failed to send notification email:", errorData);
      throw new Error(`Failed to send notification email: ${errorData}`);
    }

    console.log("Notification email sent successfully");

    // Send confirmation email to the client
    const confirmationRes = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${RESEND_API_KEY}`,
      },
      body: JSON.stringify({
        from: "Mira Law <mira@miralaw.ca>",
        to: [email],
        subject: "We've Received Your Inquiry - Mira Law",
        html: `
          <div style="font-family: Georgia, serif; max-width: 600px; margin: 0 auto; padding: 20px;">
            <h1 style="color: #C5A059; font-size: 24px;">Thank You for Contacting Mira Law</h1>
            <p style="color: #333; font-size: 16px; line-height: 1.6;">Dear ${name},</p>
            <p style="color: #333; font-size: 16px; line-height: 1.6;">
              Thank you for reaching out to Mira Law. We have received your inquiry and will review your information promptly.
            </p>
            <p style="color: #333; font-size: 16px; line-height: 1.6;">
              A member of our team will contact you within 24 hours to discuss your matter in confidence.
            </p>
            <p style="color: #333; font-size: 16px; line-height: 1.6;">
              If your matter is urgent, please call us directly at <a href="tel:+14379734680" style="color: #C5A059;">437-973-4680</a>. We are available 24 hours.
            </p>
            <hr style="border: none; border-top: 1px solid #C5A059; margin: 30px 0;" />
            <p style="color: #666; font-size: 14px;">
              <strong>Mira Law</strong><br />
              Criminal Defence<br />
              130 Queens Quay, Suite 922<br />
              Toronto, ON M5A 4J9<br />
              <a href="tel:+14379734680" style="color: #C5A059;">437-973-4680</a><br />
              <a href="mailto:mira@miralaw.ca" style="color: #C5A059;">mira@miralaw.ca</a>
            </p>
            <p style="color: #999; font-size: 12px; margin-top: 20px;">
              This email and any attachments are confidential and may be protected by solicitor-client privilege.
            </p>
          </div>
        `,
      }),
    });

    if (!confirmationRes.ok) {
      const errorData = await confirmationRes.text();
      console.error("Failed to send confirmation email:", errorData);
      // Don't throw here - notification was sent, so we can still succeed
    } else {
      console.log("Confirmation email sent successfully");
    }

    return new Response(
      JSON.stringify({ success: true, message: "Emails sent successfully" }),
      {
        status: 200,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      }
    );
  } catch (error: any) {
    console.error("Error in send-contact-email function:", error);
    return new Response(
      JSON.stringify({ success: false, error: error.message }),
      {
        status: 500,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      }
    );
  }
};

serve(handler);
