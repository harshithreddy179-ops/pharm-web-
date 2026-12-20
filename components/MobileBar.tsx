import { PhoneIcon, WhatsAppIcon, MapPinIcon } from "./Icons";
import { site, whatsappLink, defaultWhatsAppMessage, directionsUrl } from "@/lib/site";

export default function MobileBar() {
  const item =
    "flex flex-1 flex-col items-center justify-center gap-0.5 min-h-16 text-sm font-bold";
  return (
    <nav
      aria-label="Quick actions"
      className="fixed inset-x-0 bottom-0 z-50 flex border-t border-gray-200 bg-white pb-[env(safe-area-inset-bottom)] shadow-[0_-2px_10px_rgba(0,0,0,0.06)] md:hidden"
    >
      <a href={`tel:${site.phone.tel}`} className={`${item} text-brand-800`}>
        <PhoneIcon /> Call
      </a>
      <a
        href={whatsappLink(defaultWhatsAppMessage)}
        target="_blank"
        rel="noopener noreferrer"
        className={`${item} bg-brand-700 text-white`}
      >
        <WhatsAppIcon /> WhatsApp
      </a>
      <a href={directionsUrl} target="_blank" rel="noopener noreferrer" className={`${item} text-brand-800`}>
        <MapPinIcon /> Directions
      </a>
    </nav>
  );
}
