import { supabase } from "@/lib/supabase";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request) {
  const body = await request.json();
  const { name, email, project, message } = body;

  // 1️⃣ Save to database
  const { error } = await supabase
    .from("Vision360")
    .insert([{ name, email, project, message }]);

  if (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }

  // 2️⃣ Send email
  await resend.emails.send({
    from: "Vision360 <onboarding@resend.dev>",
    to: "kristiqn.nankov@gmail.com",
    subject: "New Contact Request - Vision360",
    html: `
      <h2>New Contact Request</h2>
      <p><strong>Name:</strong> ${name}</p>
      <p><strong>Email:</strong> ${email}</p>
      <p><strong>Project:</strong> ${project}</p>
      <p><strong>Message:</strong> ${message}</p>
    `,
  });

  return Response.json({ success: true });
}