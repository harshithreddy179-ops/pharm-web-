// Builds the WhatsApp messages sent from the order section.
// Pure function: no browser APIs, so both formats live (and can be checked) in one place.

export type OrderItem = { name: string; qty?: string };
export type Fulfilment = "pickup" | "delivery";

export type MessageRequest =
  | { kind: "availability"; items: OrderItem[] }
  | {
      kind: "order";
      items: OrderItem[];
      fulfilment: Fulfilment;
      address?: string;
      customerName?: string;
    };

const STORE = "Keerthy Medical Stores";
const FOOTER = "(Sent from your website)";

/** "1. Dolo 650 – 2 strips", or "1. Dolo 650" when there is no quantity. */
function itemLine(item: OrderItem, index: number): string {
  const qty = item.qty?.trim();
  return `${index + 1}. ${item.name.trim()}${qty ? ` – ${qty}` : ""}`;
}

/** Keeps a multi-line address on one line so the message layout stays fixed. */
const oneLine = (s?: string) => (s ?? "").trim().replace(/\s*[\r\n]+\s*/g, ", ");

export function buildWhatsAppMessage(req: MessageRequest): string {
  const items = req.items.map(itemLine);

  if (req.kind === "availability") {
    return [
      "*Availability check*",
      `Hi ${STORE}, please check if these are available:`,
      ...items,
      FOOTER,
    ].join("\n");
  }

  const lines = [
    "*New order*",
    `Hi ${STORE}, I'd like to order:`,
    ...items,
    req.fulfilment === "delivery" ? "Home delivery" : "Pickup from store",
  ];
  const address = req.fulfilment === "delivery" ? oneLine(req.address) : "";
  if (address) lines.push(`Address: ${address}`);
  const name = oneLine(req.customerName);
  if (name) lines.push(`Name: ${name}`);
  lines.push("I'll send my prescription photo here if needed.", FOOTER);
  return lines.join("\n");
}
