import Header from "@/components/Header";
import MobileBar from "@/components/MobileBar";
import OpenDial from "@/components/OpenDial";
import OrderBuilder from "@/components/OrderBuilder";
import {
  PhoneIcon, WhatsAppIcon, MapPinIcon, ClockIcon, TruckIcon, TagIcon, StarIcon, ArrowIcon,
} from "@/components/Icons";
import { reviews } from "@/lib/reviews";
import {
  site, whatsappLink, defaultWhatsAppMessage, directionsUrl, mapEmbedUrl, fullAddress,
} from "@/lib/site";

const ico = {
  xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor",
  strokeWidth: 1.8, strokeLinecap: "round" as const, strokeLinejoin: "round" as const,
  className: "h-7 w-7", "aria-hidden": true,
};

// TODO(client): confirm the categories and examples they actually stock.
const categories = [
  { t: "Prescription medicines", d: "Dispensed only against a valid doctor's prescription.",
    i: <svg {...ico}><rect x="5" y="3" width="14" height="18" rx="2" /><path d="M9 8h6M9 12h6M9 16h3" /></svg> },
  { t: "Fever, cold & pain", d: "Everyday over-the-counter relief for the whole family.",
    i: <svg {...ico}><path d="M10.5 20.5 3.5 13.5a5 5 0 0 1 7-7l7 7a5 5 0 0 1-7 7z" /><path d="m8.5 8.5 7 7" /></svg> },
  { t: "Diabetes care", d: "Medicines, glucometers, test strips and lancets.",
    i: <svg {...ico}><path d="M12 2.7S6 9.5 6 14a6 6 0 0 0 12 0c0-4.5-6-11.3-6-11.3z" /></svg> },
  { t: "BP & heart care", d: "Regular medicines and BP monitors.",
    i: <svg {...ico}><path d="M19 14c1.5-1.5 3-3.2 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.8 0-3 .5-4.5 2-1.5-1.5-2.7-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4 3 5.5l7 7z" /><path d="M3.5 12h5l1.5-3 3 6 1.5-3h6" /></svg> },
  { t: "Baby & mother care", d: "Baby food, diapers, feeding and mother care.",
    i: <svg {...ico}><circle cx="12" cy="8" r="5" /><path d="M10 7.5h.01M14 7.5h.01M10.5 10a2 2 0 0 0 3 0M6 21a6 6 0 0 1 12 0" /></svg> },
  { t: "Vitamins & supplements", d: "Multivitamins, calcium, protein and more.",
    i: <svg {...ico}><rect x="3" y="8" width="18" height="8" rx="4" transform="rotate(-45 12 12)" /><path d="m9 9 6 6" /></svg> },
  { t: "First aid & surgical", d: "Bandages, antiseptics, syringes and dressings.",
    i: <svg {...ico}><rect x="3" y="6" width="18" height="14" rx="2" /><path d="M8 6V4h8v2M12 10v6M9 13h6" /></svg> },
  { t: "Personal care & devices", d: "Hygiene essentials, thermometers, nebulisers.",
    i: <svg {...ico}><path d="M14 4v10.5a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0z" /><circle cx="12" cy="17.5" r="1.5" /></svg> },
];

const steps = [
  { t: "Send your prescription", d: "Take a clear photo of your prescription (or type the medicine names) and send it to us on WhatsApp.", i: <WhatsAppIcon className="h-7 w-7" /> },
  { t: "We confirm price & stock", d: "Our pharmacist checks availability and replies with the price, with 20% off on medicines already applied.", i: <TagIcon className="h-7 w-7" /> },
  { t: "Pick up or get it delivered", d: "Collect from the store any time, day or night, or get free door delivery.", i: <TruckIcon className="h-7 w-7" /> },
];

const faqs = [
  { q: "Are you really open at night?", a: `Yes. ${site.name} on Ambedkar Road is open 24 hours a day, 7 days a week, including Sundays and holidays. You can walk in or call at any hour.` },
  { q: "Do I need a prescription?", a: "Prescription medicines are dispensed only against a valid doctor's prescription. Over-the-counter products like pain balms, ORS or vitamins don't need one." },
  { q: "How do I order on WhatsApp?", a: `Use the "Order or check your medicines" list at the top of this page: add your medicines, then tap "Check availability" or "Order on WhatsApp". WhatsApp opens with your list ready to send, and we reply in the same chat. You can also message us directly on ${site.whatsapp.display}.` },
  { q: "Is delivery really free?", a: `Yes. Door delivery is free on every order, with no minimum order value. For delivery, call ${site.deliveryPhones.map((p) => p.display).join(" or ")}.` },
  // TODO(client): confirm the delivery area.
  { q: "Which areas do you deliver to?", a: `${site.deliveryArea} Call or WhatsApp us with your address and we'll confirm.` },
  { q: "Does the 20% discount apply to everything?", a: "No. The 20% discount is on medicines only." },
  // TODO(client): confirm accepted payment methods.
  { q: "How can I pay?", a: "You can pay at the store or on delivery. Ask us about UPI and card options when you order." },
];

function Section({ id, eyebrow, title, intro, children, tint = false }: {
  id: string; eyebrow: string; title: string; intro?: string; children: React.ReactNode; tint?: boolean;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`relative py-12 sm:py-20 lg:py-24 ${tint ? "bg-brand-50/60" : ""}`}>
      <div className="mx-auto max-w-6xl px-4">
        <div className="max-w-2xl" data-reveal>
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-brand-700">{eyebrow}</p>
          <h2 id={`${id}-title`} className="mt-2 text-[1.7rem] font-extrabold leading-tight tracking-tight text-gray-900 sm:text-4xl">{title}</h2>
          {intro && <p className="mt-3 text-base text-gray-600 sm:text-lg">{intro}</p>}
        </div>
        <div className="mt-7 sm:mt-10">{children}</div>
      </div>
    </section>
  );
}

const btnBase = "inline-flex min-h-14 items-center justify-center gap-3 rounded-2xl px-6 text-lg font-bold transition-transform active:scale-[.98]";

export default function Home() {
  const wa = whatsappLink(defaultWhatsAppMessage);
  const offerItems = ["Open 24 hours", "20% off on medicines", "Free door delivery", "No minimum order", "Order on WhatsApp"];

  return (
    <>
      <Header />
      <main id="main" className="pb-20 md:pb-0">
        {/* HERO */}
        <section id="top" className="relative overflow-hidden">
          <div aria-hidden className="pointer-events-none absolute inset-0">
            <div className="float-a absolute -right-24 -top-24 h-96 w-96 rounded-full bg-brand-100 blur-3xl" />
            <div className="float-b absolute -left-32 top-1/2 h-80 w-80 rounded-full bg-brand-50 blur-2xl" />
            <svg className="absolute right-[8%] top-16 h-10 w-10 text-brand-200 float-b" viewBox="0 0 24 24" fill="currentColor"><path d="M9 2h6v7h7v6h-7v7H9v-7H2V9h7z" /></svg>
            <svg className="absolute bottom-16 left-[46%] h-6 w-6 text-brand-200 float-a" viewBox="0 0 24 24" fill="currentColor"><path d="M9 2h6v7h7v6h-7v7H9v-7H2V9h7z" /></svg>
          </div>

          <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 pb-14 pt-6 sm:pt-16 md:grid-cols-[1.15fr_1fr] md:pb-20">
            <div>
              <p data-reveal className="inline-flex items-center gap-2.5 rounded-full border border-brand-200 bg-white px-4 py-2 text-sm font-bold sm:text-base text-brand-800 shadow-sm">
                <span className="pulse-dot relative inline-block h-2.5 w-2.5 rounded-full bg-brand-500 text-brand-500" />
                Open right now, day and night
              </p>
              <h1 data-reveal style={{ "--d": "80ms" } as React.CSSProperties} className="mt-4 text-[2.6rem] font-extrabold leading-[1.05] tracking-tight text-gray-900 sm:text-6xl lg:text-7xl">
                Open <span className="relative whitespace-nowrap text-brand-700">24&nbsp;hours<svg aria-hidden viewBox="0 0 300 12" className="absolute -bottom-2 left-0 w-full text-brand-200" preserveAspectRatio="none"><path d="M2 9c60-6 180-8 296-3" stroke="currentColor" strokeWidth="6" fill="none" strokeLinecap="round" /></svg></span>,
                <br className="hidden sm:block" /> every day.
                <span className="mt-4 flex w-fit items-center gap-2 rounded-2xl bg-brand-700 px-4 py-2 text-[1.6rem] leading-tight text-white shadow-lg shadow-brand-700/25 sm:mt-5 sm:text-4xl lg:text-5xl">
                  20% off on medicines
                </span>
              </h1>
              <p data-reveal style={{ "--d": "160ms" } as React.CSSProperties} className="mt-4 max-w-xl text-lg leading-relaxed text-gray-600 sm:mt-6 sm:text-xl">
                <span className="hidden sm:inline">{site.legalName}, {site.branch}. </span>Medicines when you need them, at 2 PM or 2 AM, with <strong className="text-gray-900">20% off on medicines</strong> and <strong className="text-gray-900">free door delivery</strong>.
              </p>
              <div data-reveal style={{ "--d": "240ms" } as React.CSSProperties} className="mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row">
                <a href={`tel:${site.phone.tel}`} className={`${btnBase} bg-brand-700 text-white shadow-lg shadow-brand-700/25 hover:bg-brand-800`}>
                  <PhoneIcon /> Call {site.phone.display}
                </a>
                <a href="#order" className={`${btnBase} border-2 border-brand-700 bg-white text-brand-800 hover:bg-brand-50`}>
                  <WhatsAppIcon /> Order on WhatsApp
                </a>
              </div>
              <p data-reveal style={{ "--d": "320ms" } as React.CSSProperties} className="mt-5 flex items-start gap-2 text-base text-gray-600">
                <MapPinIcon className="mt-0.5 h-5 w-5 shrink-0 text-brand-700" />
                <span>{site.address.line1}, {site.address.line2}, {site.address.city}</span>
              </p>
            </div>

            <div data-reveal="zoom" style={{ "--d": "200ms" } as React.CSSProperties} className="relative">
              <div className="rounded-[2rem] border border-brand-100 bg-white/80 p-5 sm:rounded-[2.5rem] sm:p-6 shadow-[0_30px_80px_-40px_rgba(21,128,61,.45)] backdrop-blur">
                <OpenDial />
                <div className="mt-4 grid grid-cols-2 gap-3 text-center">
                  <div className="rounded-2xl bg-brand-50 px-3 py-4">
                    <p className="text-3xl font-extrabold text-brand-700">20%</p>
                    <p className="text-sm font-semibold text-gray-700">off on medicines</p>
                  </div>
                  <div className="rounded-2xl bg-brand-50 px-3 py-4">
                    <p className="text-3xl font-extrabold text-brand-700">Free</p>
                    <p className="text-sm font-semibold text-gray-700">door delivery</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ORDER / AVAILABILITY CHECK */}
        <Section id="order" tint eyebrow="Order on WhatsApp" title="Order or check your medicines"
          intro="Make a list of what you need, then send it to us on WhatsApp with one tap. No app, no sign-up.">
          <div className="mx-auto max-w-4xl" data-reveal>
            <OrderBuilder />
          </div>
        </Section>

        {/* OFFERS TICKER */}
        <div className="ticker-wrap overflow-hidden border-y border-brand-100 bg-brand-700 py-3.5 text-white" aria-label="Offers">
          <ul className="sr-only">{offerItems.map((o) => <li key={o}>{o}</li>)}</ul>
          <div aria-hidden className="ticker flex w-max gap-10 whitespace-nowrap text-lg font-bold">
            {[...offerItems, ...offerItems, ...offerItems, ...offerItems].map((o, i) => (
              <span key={i} className="flex items-center gap-10">{o}<span className="text-brand-200">✚</span></span>
            ))}
          </div>
        </div>

        {/* OFFERS */}
        <section aria-label="Our offers" className="mx-auto max-w-6xl px-4 pt-10 sm:pt-20">
          <div className="grid gap-3 sm:gap-4 md:grid-cols-3">
            {[
              { i: <ClockIcon className="h-8 w-8" />, t: "Open 24 × 7", d: site.hours + ", including Sundays and holidays." },
              { i: <TagIcon className="h-8 w-8" />, t: site.offers.discount, d: site.offers.discountNote },
              { i: <TruckIcon className="h-8 w-8" />, t: site.offers.delivery, d: site.offers.deliveryNote },
            ].map((o, k) => (
              <div key={o.t} data-reveal style={{ "--d": `${k * 100}ms` } as React.CSSProperties}
                className="group flex items-start gap-4 rounded-2xl border border-gray-200 bg-white p-4 transition sm:rounded-3xl sm:p-6 hover:-translate-y-1 hover:border-brand-200 hover:shadow-xl hover:shadow-brand-700/10">
                <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-brand-50 text-brand-700 transition group-hover:bg-brand-700 group-hover:text-white">{o.i}</span>
                <div>
                  <h3 className="text-lg font-extrabold text-gray-900 sm:text-xl">{o.t}</h3>
                  <p className="mt-1 text-sm text-gray-600 sm:text-base">{o.d}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* STOCK */}
        <Section id="stock" eyebrow="What we stock" title="Everything your family needs, under one roof"
          intro="From daily medicines to baby care and health devices. Not sure if we have something? Just ask on WhatsApp.">
          <ul className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {categories.map((c, k) => (
              <li key={c.t} data-reveal style={{ "--d": `${(k % 4) * 80}ms` } as React.CSSProperties}
                className="group relative overflow-hidden rounded-2xl border border-gray-200 bg-white p-4 transition duration-300 sm:rounded-3xl sm:p-6 hover:-translate-y-1 hover:border-brand-200 hover:shadow-xl hover:shadow-brand-700/10">
                <span aria-hidden className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-brand-50 transition-transform duration-500 group-hover:scale-[2.2]" />
                <span className="relative grid h-11 w-11 place-items-center rounded-xl bg-brand-100 text-brand-800 sm:h-14 sm:w-14 sm:rounded-2xl">{c.i}</span>
                <h3 className="relative mt-3 text-base font-extrabold leading-snug text-gray-900 sm:mt-5 sm:text-lg">{c.t}</h3>
                <p className="relative mt-1 text-sm text-gray-600 sm:mt-1.5 sm:text-base">{c.d}</p>
              </li>
            ))}
          </ul>
          <p data-reveal className="mt-8 rounded-2xl border-l-4 border-brand-600 bg-brand-50 p-5 text-base text-gray-800">
            <strong>Please note:</strong> prescription medicines are dispensed only against a valid doctor&apos;s prescription.
          </p>
        </Section>

        {/* HOW TO ORDER */}
        <Section id="how-to-order" eyebrow="How to order" title="Order in three simple steps"
          intro="No app to download. If you can send a photo on WhatsApp, you can order from us.">
          <ol className="relative grid gap-6 md:grid-cols-3 md:gap-8">
            <span aria-hidden className="draw-line absolute left-8 top-8 h-[calc(100%-4rem)] w-1 rounded bg-brand-200 md:left-[16%] md:right-[16%] md:top-8 md:h-1 md:w-auto" />
            {steps.map((s, k) => (
              <li key={s.t} data-reveal style={{ "--d": `${k * 180}ms` } as React.CSSProperties} className="relative flex gap-5 md:flex-col md:items-center md:text-center">
                <span className="relative z-10 grid h-16 w-16 shrink-0 place-items-center rounded-full border-4 border-white bg-brand-700 text-white shadow-lg shadow-brand-700/30">
                  {s.i}
                  <span className="absolute -right-1 -top-1 grid h-7 w-7 place-items-center rounded-full bg-white text-sm font-extrabold text-brand-800 shadow">{k + 1}</span>
                </span>
                <div className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-gray-200 md:mt-2">
                  <h3 className="text-xl font-extrabold text-gray-900">{s.t}</h3>
                  <p className="mt-2 text-base text-gray-600">{s.d}</p>
                </div>
              </li>
            ))}
          </ol>
          <div data-reveal className="mt-12 flex flex-col items-start gap-6 rounded-3xl bg-white p-6 ring-1 ring-brand-200 sm:p-8 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-2xl font-extrabold text-gray-900">Ready to order?</p>
              <p className="mt-1 text-base text-gray-600">
                WhatsApp {site.whatsapp.display}. For door delivery, call{" "}
                {site.deliveryPhones.map((p, i) => (
                  <span key={p.tel}>{i > 0 && " or "}<a className="inline-block py-2.5 font-bold text-brand-800 underline underline-offset-4" href={`tel:${p.tel}`}>{p.display}</a></span>
                ))}.
              </p>
            </div>
            <a href={wa} target="_blank" rel="noopener noreferrer" className={`${btnBase} w-full bg-brand-700 text-white hover:bg-brand-800 md:w-auto`}>
              <WhatsAppIcon /> Send prescription <ArrowIcon />
            </a>
          </div>
        </Section>

        {/* VISIT */}
        <Section id="visit" eyebrow="Visit us" title="Find us on Ambedkar Road">
          <div className="grid gap-6 lg:grid-cols-[1fr_1.3fr]">
            <div data-reveal="left" className="flex flex-col gap-4">
              <div className="rounded-3xl border border-gray-200 p-6">
                <div className="flex gap-4">
                  <MapPinIcon className="h-7 w-7 shrink-0 text-brand-700" />
                  <div>
                    <h3 className="text-lg font-extrabold text-gray-900">Address</h3>
                    <address className="mt-1 text-lg not-italic leading-relaxed text-gray-700">
                      {site.legalName}<br />{site.address.line1}<br />{site.address.line2}<br />
                      {site.address.city}, {site.address.state} {site.address.pin}
                    </address>
                  </div>
                </div>
              </div>
              <div className="rounded-3xl border border-gray-200 p-6">
                <div className="flex gap-4">
                  <ClockIcon className="h-7 w-7 shrink-0 text-brand-700" />
                  <div>
                    <h3 className="text-lg font-extrabold text-gray-900">Hours</h3>
                    <p className="mt-1 text-lg text-gray-700">Open 24 hours, all 7 days</p>
                    <p className="text-base text-gray-500">Monday to Sunday, including holidays</p>
                  </div>
                </div>
              </div>
              <div className="rounded-3xl border border-gray-200 p-6">
                <div className="flex gap-4">
                  <PhoneIcon className="h-7 w-7 shrink-0 text-brand-700" />
                  <div>
                    <h3 className="text-lg font-extrabold text-gray-900">Phone</h3>
                    <a href={`tel:${site.phone.tel}`} className="mt-1 inline-block py-2.5 text-lg font-bold text-brand-800 underline underline-offset-4">{site.phone.display}</a>
                    <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex min-h-11 items-center gap-2 text-lg font-bold text-brand-800 underline underline-offset-4">
                      <WhatsAppIcon className="h-5 w-5" /> Chat on WhatsApp
                    </a>
                    <p className="mt-1 text-base text-gray-600">
                      Door delivery: {site.deliveryPhones.map((p, i) => (
                        <span key={p.tel}>{i > 0 && ", "}<a className="inline-block py-2.5 font-semibold text-brand-800 underline underline-offset-4" href={`tel:${p.tel}`}>{p.display}</a></span>
                      ))}
                    </p>
                  </div>
                </div>
              </div>
              <a href={directionsUrl} target="_blank" rel="noopener noreferrer" className={`${btnBase} bg-brand-700 text-white hover:bg-brand-800`}>
                <MapPinIcon /> Get directions
              </a>
            </div>
            <div data-reveal="right" className="overflow-hidden rounded-3xl border border-gray-200 bg-brand-50 shadow-sm">
              <iframe
                title={`Map showing ${site.name}, ${fullAddress}`}
                src={mapEmbedUrl}
                className="h-80 w-full sm:h-[28rem] lg:h-full lg:min-h-[32rem]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </Section>

        {/* REVIEWS */}
        <section aria-labelledby="reviews-title" className="mx-auto max-w-6xl px-4 pb-4">
          <div data-reveal="zoom" className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-brand-50 via-white to-brand-100 p-8 text-center ring-1 ring-brand-200 sm:p-12">
            <StarIcon className="mx-auto h-10 w-10 text-brand-700" />
            <h2 id="reviews-title" className="mt-3 text-3xl font-extrabold text-gray-900">See what customers say</h2>
            <p className="mx-auto mt-2 max-w-xl text-lg text-gray-600">Read genuine reviews from our customers on Google, or leave one after your visit.</p>
            {reviews.length > 0 && (
              <ul className="mt-8 grid gap-4 text-left md:grid-cols-3">
                {reviews.map((r, k) => (
                  <li key={r.name + k} data-reveal style={{ "--d": `${(k % 3) * 100}ms` } as React.CSSProperties}
                    className="flex flex-col rounded-3xl bg-white p-6 shadow-sm ring-1 ring-gray-200">
                    <p className="flex gap-0.5 text-brand-600" aria-label={`${r.rating} out of 5 stars`}>
                      {Array.from({ length: 5 }, (_, i) => (
                        <svg key={i} aria-hidden viewBox="0 0 24 24" className="h-5 w-5" fill={i < r.rating ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.5"><path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z" /></svg>
                      ))}
                    </p>
                    <blockquote className="mt-3 flex-1 whitespace-pre-line text-base leading-relaxed text-gray-700">&ldquo;{r.text}&rdquo;</blockquote>
                    <p className="mt-4 flex flex-col text-sm">
                      <span className="font-bold text-gray-900">{r.name}</span>
                      <span className="text-gray-500">Review on Google</span>
                    </p>
                  </li>
                ))}
              </ul>
            )}
            <a href={site.googleReviewsUrl} target="_blank" rel="noopener noreferrer" className={`${btnBase} mt-6 border-2 border-brand-700 bg-white text-brand-800 hover:bg-brand-50`}>
              Read our Google reviews <ArrowIcon />
            </a>
          </div>
        </section>

        {/* FAQ */}
        <Section id="faq" eyebrow="FAQ" title="Questions people often ask">
          <div className="mx-auto max-w-3xl divide-y divide-gray-200 rounded-3xl border border-gray-200 bg-white">
            {faqs.map((f, k) => (
              <details key={f.q} data-reveal style={{ "--d": `${k * 50}ms` } as React.CSSProperties} className="group">
                <summary className="flex min-h-16 items-center justify-between gap-4 px-6 py-5 text-lg font-bold text-gray-900 hover:text-brand-800">
                  {f.q}
                  <span aria-hidden className="faq-icon grid h-9 w-9 shrink-0 place-items-center rounded-full bg-brand-50 text-2xl leading-none text-brand-700 transition-transform duration-300">+</span>
                </summary>
                <p className="px-6 pb-6 text-base leading-relaxed text-gray-700">{f.a}</p>
              </details>
            ))}
          </div>
        </Section>
      </main>

      {/* FOOTER */}
      <footer className="border-t border-gray-200 bg-white pb-24 md:pb-0">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:grid-cols-3">
          <div>
            <p className="text-xl font-extrabold text-brand-800">{site.name}</p>
            <p className="mt-1 text-base text-gray-600">{site.legalName}, {site.branch} branch. {site.hours}.</p>
          </div>
          <div>
            <p className="font-bold text-gray-900">Contact</p>
            <ul className="mt-2 space-y-1.5 text-base">
              <li><a className="text-brand-800 underline underline-offset-4" href={`tel:${site.phone.tel}`}>Call {site.phone.display}</a></li>
              <li><a className="text-brand-800 underline underline-offset-4" href={wa} target="_blank" rel="noopener noreferrer">WhatsApp {site.whatsapp.display}</a></li>
              <li className="text-gray-600">Delivery: {site.deliveryPhones.map((p) => p.display).join(", ")}</li>
            </ul>
          </div>
          <div>
            <p className="font-bold text-gray-900">Address</p>
            <p className="mt-2 text-base text-gray-600">{fullAddress}</p>
            <a className="mt-2 inline-block text-base text-brand-800 underline underline-offset-4" href={directionsUrl} target="_blank" rel="noopener noreferrer">Get directions</a>
          </div>
        </div>
        <div className="border-t border-gray-100 py-5 text-center text-sm text-gray-500">
          Prescription medicines are dispensed only against a valid doctor&apos;s prescription. © {new Date().getFullYear()} {site.legalName}.
        </div>
      </footer>

      <MobileBar />
    </>
  );
}
