import { fillTemplate, getDictionary, type Locale } from "@/i18n";
import { emailLink, whatsappLink } from "@/lib/contact-links";

const getContactText = () => getDictionary(document.documentElement.lang as Locale).contact;

/** Isi formulir disusun jadi pesan, lalu dibuka di WhatsApp atau email milik pengunjung. */
export const initContactForm = (form: HTMLFormElement): void => {
  const text = getContactText();
  const whatsappButton = form.querySelector<HTMLAnchorElement>("[data-contact-whatsapp]")!;
  const emailButton = form.querySelector<HTMLAnchorElement>("[data-contact-email]")!;

  const composeMessage = (): string => {
    const values = new FormData(form);
    const readField = (field: string) => String(values.get(field) ?? "").trim();
    const name = readField("name");
    const need = readField("need");

    return [
      name ? fillTemplate(text.messageGreetingNamed, { name }) : text.messageGreeting,
      need && fillTemplate(text.messageNeed, { need }),
      readField("details"),
    ]
      .filter(Boolean)
      .join("\n\n");
  };

  const updateLinks = (): void => {
    const message = composeMessage();
    whatsappButton.href = whatsappLink(message);
    emailButton.href = emailLink(text.emailSubject, message);
  };

  form.addEventListener("input", updateLinks);
  form.addEventListener("submit", (event) => event.preventDefault());
  updateLinks();
};
