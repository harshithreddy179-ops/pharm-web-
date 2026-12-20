// TODO(client): placeholder logo. Replace with the real Keerthy Medical Stores logo
// (drop an SVG/PNG into /public and swap this component's contents).
export default function Logo() {
  return (
    <span className="flex items-center gap-2.5">
      <svg viewBox="0 0 40 40" className="h-9 w-9 shrink-0 min-[375px]:h-10 min-[375px]:w-10" aria-hidden>
        <rect width="40" height="40" rx="10" fill="#15803d" />
        <path d="M16 8h8v8h8v8h-8v8h-8v-8H8v-8h8z" fill="#fff" />
      </svg>
      <span className="leading-tight">
        <span className="block whitespace-nowrap text-base font-extrabold text-brand-800 min-[375px]:text-lg sm:text-xl">
          Keerthy Medical
        </span>
        <span className="block whitespace-nowrap text-xs font-semibold text-gray-600 min-[375px]:text-sm">
          Karimnagar · 24 hours
        </span>
      </span>
    </span>
  );
}
