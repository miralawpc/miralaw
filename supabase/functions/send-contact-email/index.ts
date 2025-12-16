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
    } else {
      console.log("Submission saved to database with ID:", submissionData?.id);
    }

    let emailSent = false;

    // STEP 2: Send notification email to Mira
    try {
      const notificationRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${RESEND_API_KEY}`,
        },
        body: JSON.stringify({
          from: "Mira Law <mira@miralaw.ca>",
          to: ["mira@miralaw.ca", "mridul2712@icloud.com"],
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

    // STEP 3: Send confirmation email to the client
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
          subject: "Thank You for Contacting Mira Law",
          html: `
            <h2>Thank You, ${name}</h2>
            <p>We have received your consultation request and will get back to you as soon as possible.</p>
            <p>If your matter is urgent, please call us directly at <strong>437-973-4680</strong> — we are available 24 hours a day.</p>
            <hr />
            <p><strong>Mira Law Professional Corporation</strong></p>
            <p>Criminal Defence</p>
            <p>Phone: 437-973-4680</p>
            <p>Email: mira@miralaw.ca</p>
          `,
        }),
      });

      if (confirmationRes.ok) {
        console.log("Confirmation email sent to client successfully");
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
