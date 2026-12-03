import React, { useState } from "react";
import emailjs from "@emailjs/browser";
import Section from "./Section";
import { EMAIL, LINKEDIN, Locale } from "./content";

type Status = "idle" | "sending" | "sent" | "error";

const field =
  "w-full rounded-md border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary";
const link = "underline underline-offset-4 hover:text-primary";

const ContactSection = ({ locale }: { locale: Locale }) => {
  const fr = locale === "fr";
  const [status, setStatus] = useState<Status>("idle");

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    // Champ piège : invisible pour un visiteur, souvent rempli par un robot.
    if (new FormData(form).get("website")) return;

    setStatus("sending");
    try {
      await emailjs.sendForm(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID!,
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID!,
        form,
        process.env.NEXT_PUBLIC_EMAILJS_USER_ID!
      );
      form.reset();
      setStatus("sent");
    } catch (error) {
      console.error("EmailJS error:", error);
      setStatus("error");
    }
  };

  const fields = [
    { name: "name", type: "text", label: fr ? "Nom" : "Name", autoComplete: "name" },
    { name: "email", type: "email", label: "E-mail", autoComplete: "email" },
    { name: "subject", type: "text", label: fr ? "Sujet" : "Subject", autoComplete: "off" },
  ];

  return (
    <Section id="contact" title="Contact">
      <p className="mb-8">
        {fr ? "Écrivez-moi à " : "Email me at "}
        <a href={`mailto:${EMAIL}`} className={link}>{EMAIL}</a>
        {fr ? " ou via " : " or reach me on "}
        <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" className={link}>LinkedIn</a>
        {fr ? ". Vous pouvez aussi utiliser ce formulaire." : ". You can also use this form."}
      </p>
      <form onSubmit={handleSubmit} className="max-w-xl space-y-4">
        {fields.map((item) => (
          <label key={item.name} className="block">
            <span className="block mb-1">{item.label}</span>
            <input name={item.name} type={item.type} autoComplete={item.autoComplete} required className={field} />
          </label>
        ))}
        <label className="block">
          <span className="block mb-1">Message</span>
          <textarea name="message" rows={5} required className={field} />
        </label>
        <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
        <button type="submit" disabled={status === "sending"} className="rounded-md bg-emerald-700 px-5 py-2.5 font-medium text-white hover:bg-emerald-800 disabled:opacity-60">
          {status === "sending" ? (fr ? "Envoi en cours…" : "Sending…") : fr ? "Envoyer le message" : "Send message"}
        </button>
        <p role="status">
          {status === "sent" && (fr ? "Votre message a été envoyé." : "Your message has been sent.")}
          {status === "error" && (fr ? "L'envoi a échoué. Écrivez-moi directement par e-mail." : "Sending failed. Please email me directly.")}
        </p>
      </form>
    </Section>
  );
};

export default ContactSection;
