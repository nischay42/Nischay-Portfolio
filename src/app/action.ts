"use server";

import { Resend } from "resend";

export type ContactState = {
  ok: boolean;
  message: string;
  fields?: Record<string, string>;
};

export async function sendMessage(
  _prev: ContactState,
  formData: FormData
): Promise<ContactState> {
  // Hidden "website" field: real people leave it empty, bots fill it in
  if (formData.get("website")) return { ok: true, message: "Message sent." };

  const fields = {
    name: String(formData.get("name") ?? "").trim(),
    phone: String(formData.get("phone") ?? "").trim(),
    email: String(formData.get("email") ?? "").trim(),
    message: String(formData.get("message") ?? "").trim(),
  };

  if (
    !fields.name ||
    !/^\S+@\S+\.\S+$/.test(fields.email) ||
    fields.message.length < 10
  ) {
    return {
      ok: false,
      message: "Enter your name, a valid email and a message of at least 10 characters.",
      fields,
    };
  }

  try {
    const resend = new Resend(process.env.RESEND_API_KEY);
    const { error } = await resend.emails.send({
      from: "Portfolio <onboarding@resend.dev>",
      to: process.env.CONTACT_TO_EMAIL!,
      replyTo: fields.email,
      subject: `Portfolio message from ${fields.name}`,
      text: `Name: ${fields.name}\nEmail: ${fields.email}\nPhone: ${fields.phone || "-"}\n\n${fields.message}`,
    });
    if (error) throw error;
    return { ok: true, message: "Thanks, your message was sent." };
  } catch {
    return {
      ok: false,
      message: "Something went wrong. Please email me directly instead.",
      fields,
    };
  }
}