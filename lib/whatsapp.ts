import { siteConfig } from "@/data/config";

export function buildWhatsAppUrl(message: string): string {
  return (
    "https://wa.me/" +
    siteConfig.whatsappNumber +
    "?text=" +
    encodeURIComponent(message)
  );
}

export function openWhatsApp(message: string): void {
  window.open(buildWhatsAppUrl(message), "_blank", "noopener,noreferrer");
}

/** Reemplaza {clave} en un mensaje por los valores indicados. */
export function fillMessage(
  template: string,
  values: Record<string, string>
): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) =>
    key in values ? values[key] : match
  );
}
