import site from "@/data/site.json";

/** WhatsApp deep link with a prefilled first message. Renders null until the
 *  business number is set in site.json — no dead clicks (Prompt 2, QW2). */
export function waHref(): string {
  const num = (site as { whatsapp?: string }).whatsapp ?? "";
  return `https://wa.me/${num}?text=${encodeURIComponent("Hi TELES ADS! I found you on telesads.org.")}`;
}

export const hasWhatsApp = (): boolean => Boolean((site as { whatsapp?: string }).whatsapp);

/** Floating WhatsApp button, bottom-right, below the nav z-index. */
export function WhatsAppFloat() {
  if (!hasWhatsApp()) return null;
  return (
    <a className="wa-float" href={waHref()} target="_blank" rel="noopener" aria-label="Chat with TELES ADS on WhatsApp">
      <svg viewBox="0 0 32 32" aria-hidden="true"><path fill="currentColor" d="M16 3C9.4 3 4 8.3 4 14.9c0 2.1.6 4.1 1.6 5.9L4 29l8.4-1.6c1.7.9 3.6 1.4 5.6 1.4h.1c6.5 0 11.9-5.3 11.9-11.9C29.9 8.3 22.5 3 16 3zm0 21.8c-1.8 0-3.5-.5-5-1.4l-.4-.2-5 1 1.1-4.8-.3-.4c-1.1-1.6-1.7-3.5-1.7-5.4 0-5.4 4.6-9.8 10.3-9.8 5.7 0 10.3 4.4 10.3 9.8-.1 5.5-4.6 10.2-10.3 10.2zm5.7-7.6c-.3-.2-1.9-1-2.2-1.1-.3-.1-.5-.2-.8.2-.2.3-.9 1.1-1.1 1.3-.2.2-.4.3-.7.1-.3-.2-1.4-.5-2.6-1.6-1-.9-1.6-1.9-1.8-2.2-.2-.3 0-.5.1-.7l.5-.6c.2-.2.2-.3.3-.5.1-.2.1-.4 0-.6-.1-.2-.8-1.8-1-2.5-.3-.6-.6-.5-.8-.6h-.7c-.2 0-.6.1-.9.4-.3.3-1.2 1.2-1.2 2.9s1.3 3.4 1.4 3.6c.2.2 2.5 3.9 6.1 5.4.9.4 1.5.6 2 .7.9.3 1.7.3 2.3.2.7-.1 1.9-.8 2.2-1.6.3-.8.3-1.4.2-1.6-.1-.2-.3-.3-.6-.5z"/></svg>
    </a>
  );
}
