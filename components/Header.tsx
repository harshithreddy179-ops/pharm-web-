import Logo from "./Logo";
import { WhatsAppIcon } from "./Icons";

const nav = [
  { href: "#order", label: "Order medicines", short: "Order" },
  { href: "#stock", label: "What we stock", short: "Medicines" },
  { href: "#visit", label: "Visit us", short: "Location" },
  { href: "#faq", label: "FAQ", short: "FAQ" },
];

export default function Header() {
  return (
    <header className="site-header sticky top-0 z-40 border-b border-gray-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-2.5">
        <a href="#top" aria-label="Keerthy Medical Stores, back to top" className="rounded-lg">
          <Logo />
        </a>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {nav.map((n) => (
              <li key={n.href}>
                <a
                  href={n.href}
                  className="whitespace-nowrap rounded-lg px-3 py-2.5 text-base font-semibold text-gray-700 hover:bg-brand-50 hover:text-brand-800"
                >
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <a
          href="#order"
          className="inline-flex min-h-12 shrink-0 items-center gap-2 whitespace-nowrap rounded-xl bg-brand-700 px-4 text-base font-bold text-white shadow-sm hover:bg-brand-800"
        >
          <WhatsAppIcon className="h-5 w-5" />
          <span className="hidden sm:inline">Order on WhatsApp</span>
          <span className="sm:hidden">Order</span>
        </a>
      </div>

      {/* Mobile nav: short, always visible, big enough to tap */}
      <nav aria-label="Sections" className="border-t border-gray-100 lg:hidden">
        <ul className="grid grid-cols-4 text-center">
          {nav.map((n) => (
            <li key={n.href}>
              <a
                href={n.href}
                className="flex min-h-11 items-center justify-center px-1 text-sm font-semibold leading-tight text-gray-700 hover:bg-brand-50 hover:text-brand-800"
              >
                {n.short}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
