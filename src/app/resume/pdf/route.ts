import { readFile } from "node:fs/promises";
import path from "node:path";
import { resumeDownloadName } from "@/lib/site";

const resumeFile = path.join(process.cwd(), "src", "assets", "Ashwini Raut FrontEnd Engineer QA.pdf");

export async function GET() {
  const pdf = await readFile(resumeFile);
  const encodedName = encodeURIComponent(resumeDownloadName);

  return new Response(pdf, {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename="${resumeDownloadName}"; filename*=UTF-8''${encodedName}`,
      "Cache-Control": "public, max-age=0, must-revalidate",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
