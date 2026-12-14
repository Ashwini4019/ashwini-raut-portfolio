import { buildResumePdf } from "@/lib/resume-pdf";

export function GET() {
  const pdf = buildResumePdf();

  return new Response(Buffer.from(pdf), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": 'attachment; filename="Ashwini-Raut-Resume.pdf"',
      "Cache-Control": "public, max-age=86400",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
