import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const RESEND_API_KEY = Deno.env.get("RESEND_API_KEY");
const SUPABASE_URL = Deno.env.get("SUPABASE_URL");
const SUPABASE_SERVICE_ROLE_KEY = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");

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

    // Initialize Supabase client with service role for admin access
    const supabase = createClient(SUPABASE_URL!, SUPABASE_SERVICE_ROLE_KEY!);

    // STEP 1: Save to database FIRST (guaranteed backup)
    const { data: submissionData, error: dbError } = await supabase
      .from("contact_submissions")
      .insert({
        name,
        email,
        phone,
        details: details || null,
        email_sent: false,
      })
      .select()
      .single();

    if (dbError) {
      console.error("Failed to save submission to database:", dbError);
      // Continue anyway - we still want to try sending emails
    } else {
      console.log("Submission saved to database with ID:", submissionData?.id);
    }

    let emailSent = false;

    // STEP 2: Try to send notification email to Mira
    try {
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

      if (notificationRes.ok) {
        console.log("Notification email sent successfully");
        emailSent = true;
      } else {
        const errorData = await notificationRes.text();
        console.error("Failed to send notification email:", errorData);
      }
    } catch (emailError) {
      console.error("Error sending notification email:", emailError);
    }

    // STEP 3: Try to send confirmation email to the client
    try {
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

      if (confirmationRes.ok) {
        console.log("Confirmation email sent successfully");
      } else {
        const errorData = await confirmationRes.text();
        console.error("Failed to send confirmation email:", errorData);
      }
    } catch (emailError) {
      console.error("Error sending confirmation email:", emailError);
    }

    // STEP 4: Update database to mark email as sent (if it was)
    if (emailSent && submissionData?.id) {
      await supabase
        .from("contact_submissions")
        .update({ email_sent: true })
        .eq("id", submissionData.id);
    }

    // Always return success since we saved to DB
    return new Response(
      JSON.stringify({ 
        success: true, 
        message: "Submission received",
        emailSent 
      }),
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
