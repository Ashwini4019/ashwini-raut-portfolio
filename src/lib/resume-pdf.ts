import { education, experience, profile, resumeSummary, skillGroups } from "./site";

type Rgb = [number, number, number];

const PAGE_WIDTH = 595.28;
const PAGE_HEIGHT = 841.89;
const LEFT = 48;
const RIGHT = PAGE_WIDTH - 48;
const WIDTH = RIGHT - LEFT;

const INK: Rgb = [0.09, 0.12, 0.18];
const MUTED: Rgb = [0.33, 0.38, 0.46];
const ACCENT: Rgb = [0.12, 0.3, 0.68];
type FontName = "F1" | "F2";

type DrawOptions = {
  size: number;
  font?: FontName;
  color?: Rgb;
  x?: number;
  gap?: number;
};

function pdfAscii(value: string): string {
  return value
    .replace(/[–—]/g, "-")
    .replace(/[·•]/g, "|")
    .replace(/[’‘]/g, "'")
    .replace(/[“”]/g, '"')
    .replace(/[^\x20-\x7E]/g, "");
}

function escapePdf(value: string): string {
  return pdfAscii(value).replace(/\\/g, "\\\\").replace(/\(/g, "\\(").replace(/\)/g, "\\)");
}

function wrapText(value: string, size: number, width: number): string[] {
  const maxChars = Math.max(24, Math.floor(width / (size * 0.52)));
  const words = pdfAscii(value).split(/\s+/).filter(Boolean);
  const lines: string[] = [];
  let current = "";

  for (const word of words) {
    const next = current ? `${current} ${word}` : word;
    if (next.length > maxChars && current) {
      lines.push(current);
      current = word;
    } else {
      current = next;
    }
  }

  if (current) lines.push(current);
  return lines.length > 0 ? lines : [""];
}

class ResumeDocument {
  private pages: string[] = [];
  private commands: string[] = [];
  private y = 786;
  private breaking = false;

  private ensure(lineHeight: number) {
    if (this.breaking) return;
    if (this.y - lineHeight < 50) {
      this.breaking = true;
      this.breakPage();
      this.breaking = false;
    }
  }

  private breakPage() {
    this.pages.push(this.commands.join("\n"));
    this.commands = [];
    this.y = 786;
    this.draw("Ashwini Raut  |  Resume", { size: 9, font: "F2", color: MUTED, gap: 12 });
    this.rule();
  }

  private draw(value: string, options: DrawOptions) {
    const gap = options.gap ?? options.size + 3;
    this.ensure(gap);
    const font = options.font ?? "F1";
    const [red, green, blue] = options.color ?? INK;
    const x = options.x ?? LEFT;
    this.commands.push(
      `BT /${font} ${options.size} Tf ${red} ${green} ${blue} rg ${x.toFixed(2)} ${this.y.toFixed(2)} Td (${escapePdf(value)}) Tj ET`,
    );
    this.y -= gap;
  }

  private rule() {
    this.ensure(12);
    const y = this.y.toFixed(2);
    this.commands.push(`0.78 0.82 0.86 RG 0.7 w ${LEFT} ${y} m ${RIGHT} ${y} l S`);
    this.y -= 9;
  }

  private paragraph(value: string, size = 10, width = WIDTH) {
    for (const line of wrapText(value, size, width)) {
      this.draw(line, { size, gap: size + 2 });
    }
    this.y -= 1;
  }

  private section(title: string) {
    this.y -= 4;
    this.draw(title, { size: 11, font: "F2", color: ACCENT, gap: 6 });
    this.rule();
  }

  private bullet(value: string) {
    const lines = wrapText(value, 10, WIDTH - 16);
    lines.forEach((line, index) => {
      this.draw(index === 0 ? `- ${line}` : line, {
        size: 10,
        x: index === 0 ? LEFT : LEFT + 12,
        gap: 11.5,
      });
    });
  }

  render(): string[] {
    this.draw("ASHWINI RAUT", { size: 18, font: "F2", gap: 14 });
    this.draw(profile.role.toUpperCase(), { size: 10, font: "F2", color: ACCENT, gap: 12 });
    this.draw(`${profile.phoneDisplay}  |  ${profile.email}`, { size: 9, color: MUTED, gap: 11 });
    this.draw(profile.location, { size: 9, color: MUTED, gap: 11 });
    this.draw(profile.linkedinUrl, { size: 9, color: ACCENT, gap: 10 });
    this.rule();

    this.section("PROFESSIONAL SUMMARY");
    for (const paragraph of resumeSummary) {
      this.paragraph(paragraph);
    }

    this.section("TECHNICAL SKILLS");
    for (const group of skillGroups) {
      this.paragraph(`${group.title}: ${group.skills.join(", ")}`, 10);
    }

    this.section("PROFESSIONAL EXPERIENCE");
    for (const job of experience) {
      this.draw(job.role, { size: 11, font: "F2", gap: 12 });
      this.draw(job.organization, { size: 10, gap: 11 });
      this.draw(`${job.mode}  |  ${job.location}  |  ${job.period}`, {
        size: 9,
        color: MUTED,
        gap: 11,
      });
      for (const item of job.responsibilities) {
        this.bullet(item);
      }
      this.y -= 3;
    }

    this.section("EDUCATION AND CERTIFICATION");
    for (const item of education) {
      this.draw(item.title, { size: 11, font: "F2", gap: 12 });
      this.draw(item.organization, { size: 10, gap: 11 });
      this.draw(item.detail ? `${item.period}  |  ${item.detail}` : item.period, {
        size: 9,
        color: MUTED,
        gap: 12,
      });
    }

    this.pages.push(this.commands.join("\n"));
    return this.pages;
  }
}

function assemblePdf(pageStreams: string[]): Uint8Array {
  const encoder = new TextEncoder();
  const objects: string[] = [""];
  const firstContentId = 5;
  const kids = pageStreams.map((_, index) => `${firstContentId + index * 2 + 1} 0 R`).join(" ");

  objects[1] = "<< /Type /Catalog /Pages 2 0 R >>";
  objects[2] = `<< /Type /Pages /Kids [${kids}] /Count ${pageStreams.length} >>`;
  objects[3] = "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>";
  objects[4] = "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>";

  pageStreams.forEach((stream, index) => {
    const contentId = firstContentId + index * 2;
    const pageId = contentId + 1;
    const data = stream.endsWith("\n") ? stream : `${stream}\n`;
    objects[contentId] = `<< /Length ${encoder.encode(data).length} >>\nstream\n${data}endstream`;
    objects[pageId] =
      `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${PAGE_WIDTH} ${PAGE_HEIGHT}] /Contents ${contentId} 0 R /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> >>`;
  });

  let body = "%PDF-1.4\n";
  const offsets = [0];

  for (let id = 1; id < objects.length; id += 1) {
    const chunk = `${id} 0 obj\n${objects[id]}\nendobj\n`;
    offsets[id] = encoder.encode(body).length;
    body += chunk;
  }

  const xrefOffset = encoder.encode(body).length;
  let xref = `xref\n0 ${objects.length}\n0000000000 65535 f \n`;
  for (let id = 1; id < objects.length; id += 1) {
    xref += `${String(offsets[id]).padStart(10, "0")} 00000 n \n`;
  }
  xref += `trailer\n<< /Size ${objects.length} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`;

  return encoder.encode(body + xref);
}

export function buildResumePdf(): Uint8Array {
  const pages = new ResumeDocument().render();
  if (pages.length === 0) {
    throw new Error("Resume PDF did not produce any pages.");
  }
  return assemblePdf(pages);
}
