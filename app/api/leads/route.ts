import { z } from "zod";

import { isValidPhone, phoneDigits } from "@/app/lib/phone";

/**
 * POST /api/leads: salva o lead do formulário no Supabase (tabela site_leads).
 *
 * - Valida os dados com zod; o campo oculto "website" (honeypot) preenchido = robô:
 *   responde ok sem salvar, para o robô não aprender a desviar.
 * - Grava com a service role key, que só existe no servidor (nunca NEXT_PUBLIC).
 * - O formulário redireciona para o WhatsApp mesmo se esta rota falhar.
 *
 * Variáveis: SUPABASE_URL e SUPABASE_SERVICE_ROLE_KEY. Tabela: supabase/leads.sql.
 */

const optionalText = (max: number) =>
  z
    .string()
    .trim()
    .max(max)
    .optional()
    .transform((value) => value || null);

const LeadSchema = z.object({
  nome: z.string().trim().min(2).max(80),
  whatsapp: z
    .string()
    .refine(isValidPhone, "whatsapp inválido")
    .transform(phoneDigits),
  // Opcional: o formulário curto da página /google-meu-negocio pede só nome e WhatsApp.
  negocio: optionalText(80),
  instagram: optionalText(80).transform((value) =>
    value
      ? value
          .replace(/^https?:\/\/(www\.)?instagram\.com\//i, "")
          .replace(/^@/, "")
          .replace(/\/.*$/, "")
          .slice(0, 60) || null
      : null
  ),
  origem_botao: optionalText(80),
  utm_source: optionalText(200),
  utm_medium: optionalText(200),
  utm_campaign: optionalText(200),
  utm_term: optionalText(200),
  gclid: optionalText(300),
  fbclid: optionalText(300),
  landing_page: optionalText(500),
  // Honeypot: pessoas não veem este campo; robôs costumam preencher.
  website: z.string().optional(),
});

const MAX_BODY = 10_000;

export async function POST(request: Request) {
  const raw = await request.text();
  if (raw.length > MAX_BODY) {
    return Response.json({ ok: false, error: "too_large" }, { status: 413 });
  }

  let body: unknown;
  try {
    body = JSON.parse(raw);
  } catch {
    return Response.json({ ok: false, error: "invalid_json" }, { status: 400 });
  }

  const parsed = LeadSchema.safeParse(body);
  if (!parsed.success) {
    return Response.json({ ok: false, error: "invalid" }, { status: 400 });
  }

  const { website, ...lead } = parsed.data;
  if (website) {
    // Robô: descarta em silêncio.
    return Response.json({ ok: true });
  }

  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) {
    console.error("[api/leads] SUPABASE_URL ou SUPABASE_SERVICE_ROLE_KEY não configuradas");
    return Response.json({ ok: false, error: "not_configured" }, { status: 503 });
  }

  try {
    const res = await fetch(`${url.replace(/\/$/, "")}/rest/v1/site_leads`, {
      method: "POST",
      headers: {
        apikey: key,
        Authorization: `Bearer ${key}`,
        "Content-Type": "application/json",
        Prefer: "return=minimal",
      },
      body: JSON.stringify(lead),
      signal: AbortSignal.timeout(8000),
      cache: "no-store",
    });

    if (!res.ok) {
      console.error("[api/leads] Supabase respondeu", res.status, await res.text());
      return Response.json({ ok: false, error: "storage" }, { status: 502 });
    }
  } catch (error) {
    console.error("[api/leads] falha ao gravar no Supabase", error);
    return Response.json({ ok: false, error: "storage" }, { status: 502 });
  }

  return Response.json({ ok: true });
}
