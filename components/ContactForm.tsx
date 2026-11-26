"use client";

import { useActionState } from "react";
import { sendMessage, type ContactState } from "@/app/actions";

const initial: ContactState = { status: "idle", message: "" };

export default function ContactForm() {
  const [state, action, pending] = useActionState(sendMessage, initial);

  return (
    <form className="form" action={action}>
      <div className="field">
        <label htmlFor="name">Nom</label>
        <input id="name" name="name" type="text" placeholder="Votre nom" required />
      </div>

      <div className="field">
        <label htmlFor="email">Email</label>
        <input
          id="email"
          name="email"
          type="email"
          placeholder="vous@entreprise.com"
          required
        />
      </div>

      <div className="field">
        <label htmlFor="kind">Type de demande</label>
        <select id="kind" name="kind" defaultValue="Mission">
          <option>Mission</option>
          <option>Collaboration</option>
          <option>Autre</option>
        </select>
      </div>

      <div className="field">
        <label htmlFor="message">Message</label>
        <textarea
          id="message"
          name="message"
          placeholder="Contexte, objectif, échéance…"
          required
        />
      </div>

      {/* honeypot */}
      <div style={{ position: "absolute", left: "-9999px" }} aria-hidden="true">
        <label htmlFor="company">Société</label>
        <input id="company" name="company" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="form-foot">
        <button className="btn btn--solid" type="submit" disabled={pending}>
          {pending ? "Envoi…" : "Envoyer le message"}
        </button>
        <span className="form-note">Réponse sous 48 h ouvrées</span>
      </div>

      {state.message ? (
        <p
          className="form-status"
          data-error={state.status === "error" || state.status === "unconfigured"}
          role="status"
        >
          {state.message}
        </p>
      ) : null}
    </form>
  );
}
