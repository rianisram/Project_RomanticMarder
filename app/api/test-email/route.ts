import { sendEmail } from "@/lib/mailer";

export async function GET() {
  try {
    await sendEmail("emailtujuan@gmail.com", "Test Email", "<p>Berhasil!</p>");
    return Response.json({ success: true });
  } catch (err) {
    console.log(err);
    return Response.json({ error: err }, { status: 500 });
  }
}
