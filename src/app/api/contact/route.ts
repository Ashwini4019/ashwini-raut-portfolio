import { NextResponse } from "next/server";
import {
  hasContactErrors,
  validateContact,
  type ContactPayload,
  type ContactResponse,
} from "@/lib/contact";
import { profile } from "@/lib/site";

export const dynamic = "force-dynamic";

function json(body: ContactResponse, status: number) {
  return NextResponse.json(body, {
    status,
    headers: { "Cache-Control": "no-store" },
  });
}

function configuredEndpoint(): string | null {
  const value = process.env.CONTACT_FORM_ENDPOINT?.trim();
  if (!value) return null;
  try {
    const url = new URL(value);
    return url.protocol === "https:" ? url.toString() : null;
  } catch {
    return null;
  }
}

export async function POST(request: Request) {
  const length = Number(request.headers.get("content-length") ?? 0);
  if (Number.isFinite(length) && length > 20_000) {
    return json({ ok: false, message: "That message is too large to send." }, 413);
  }

  let body: Partial<ContactPayload>;
  try {
    body = (await request.json()) as Partial<ContactPayload>;
  } catch {
    return json({ ok: false, message: "The form could not be read." }, 400);
  }

  if (typeof body.company === "string" && body.company.trim()) {
    return json({ ok: true }, 200);
  }

  const errors = validateContact(body);
  if (hasContactErrors(errors)) {
    return json({ ok: false, errors, message: "Please correct the highlighted fields." }, 422);
  }

  const endpoint = configuredEndpoint();
  if (!endpoint) {
    return json(
      {
        ok: false,
        configured: false,
        message: `The form is not connected to a delivery service yet. Please email ${profile.email}.`,
      },
      503,
    );
  }

  try {
    const upstream = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        name: body.name?.trim(),
        email: body.email?.trim(),
        subject: body.subject?.trim(),
        message: body.message?.trim(),
      }),
      signal: AbortSignal.timeout(10000),
    });

    if (!upstream.ok) {
      return json(
        {
          ok: false,
          configured: true,
          message: `The message could not be sent. Please email ${profile.email}.`,
        },
        502,
      );
    }
  } catch {
    return json(
      {
        ok: false,
        configured: true,
        message: `The message could not be sent. Please email ${profile.email}.`,
      },
      502,
    );
  }

  return json({ ok: true, configured: true }, 200);
}
