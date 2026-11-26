"use server";

import { site } from "@/content/site";

export type ContactState = {
  status: "idle" | "ok" | "error" | "unconfigured";
  message: string;
};

const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);

export async function sendMessage(
  _prev: ContactState,
  formData: FormData,
): Promise<ContactState> {
  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const kind = String(formData.get("kind") ?? "Mission");
  const message = String(formData.get("message") ?? "").trim();
  const honey = String(formData.get("company") ?? "");

  // honeypot : un robot remplit ce champ caché
  if (honey) return { status: "ok", message: "Message reçu." };

  if (name.length < 2) {
    return { status: "error", message: "Indiquez votre nom." };
  }
  if (!isEmail(email)) {
    return { status: "error", message: "L’adresse email ne semble pas valide." };
  }
  if (message.length < 20) {
    return {
      status: "error",
      message: "Quelques lignes de contexte suffisent — 20 caractères minimum.",
    };
  }

  const key = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO ?? site.email;

  if (!key) {
    // Pas de fournisseur configuré : on ne fait pas semblant d'avoir envoyé.
    console.warn("[contact] RESEND_API_KEY absent — message non envoyé", {
      name,
      email,
      kind,
    });
    return {
      status: "unconfigured",
      message: `Le formulaire n’est pas encore actif. Écrivez directement à ${site.email}.`,
    };
  }

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: `umbrella.dev <contact@${new URL(site.url).hostname}>`,
      to: [to],
      reply_to: email,
      subject: `[${kind}] ${name}`,
      text: `${name} <${email}>\nType : ${kind}\n\n${message}`,
    }),
  });

  if (!res.ok) {
    console.error("[contact] Resend error", res.status, await res.text());
    return {
      status: "error",
      message: "L’envoi a échoué. Réessayez ou écrivez directement par email.",
    };
  }

  return { status: "ok", message: "Message envoyé. Je réponds sous 48 h ouvrées." };
}
