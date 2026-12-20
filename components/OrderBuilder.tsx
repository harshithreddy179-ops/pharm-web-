"use client";

import { useEffect, useId, useRef, useState } from "react";
import { whatsappLink } from "@/lib/site";
import { buildWhatsAppMessage, type Fulfilment } from "@/lib/whatsappMessage";
import { addToList, editItem, parseSaved, splitNames, MAX_ITEMS, type ListItem, type AddResult } from "@/lib/orderList";
import { WhatsAppIcon, SearchIcon, PillIcon, PencilIcon, TrashIcon, StoreIcon, TruckIcon, ListIcon } from "./Icons";

const STORAGE_KEY = "keerthy-medicine-list-v1";

const input =
  "block w-full min-h-14 rounded-2xl border-2 border-gray-200 bg-white px-4 text-lg text-gray-900 placeholder:text-gray-400 focus:border-brand-600 focus:outline-none";
const label = "mb-1.5 block text-sm font-bold text-gray-700";
const btn =
  "inline-flex min-h-14 items-center justify-center gap-2 rounded-2xl px-6 text-lg font-bold transition-transform active:scale-[.98] disabled:cursor-not-allowed disabled:opacity-45 disabled:active:scale-100";
const iconBtn =
  "grid h-12 w-12 shrink-0 place-items-center rounded-full transition-colors";

const count = (n: number) => `${n} ${n === 1 ? "item" : "items"} in your list.`;

function describe(res: AddResult): string {
  const parts: string[] = [];
  if (res.added.length === 1) parts.push(`Added ${res.added[0]}.`);
  else if (res.added.length > 1) parts.push(`Added ${res.added.length} medicines.`);
  if (res.merged.length) parts.push(`${res.merged.join(", ")} ${res.merged.length === 1 ? "was" : "were"} already in your list.`);
  if (res.skipped.length) parts.push(`Your list can have up to ${MAX_ITEMS} items, so ${res.skipped.length} ${res.skipped.length === 1 ? "was" : "were"} not added.`);
  parts.push(count(res.list.length));
  return parts.join(" ");
}

export default function OrderBuilder() {
  const uid = useId();
  const [items, setItems] = useState<ListItem[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [name, setName] = useState("");
  const [qty, setQty] = useState("");
  const [nameError, setNameError] = useState("");
  const [status, setStatus] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editName, setEditName] = useState("");
  const [editQty, setEditQty] = useState("");
  const [orderOpen, setOrderOpen] = useState(false);
  const [fulfilment, setFulfilment] = useState<Fulfilment>("pickup");
  const [address, setAddress] = useState("");
  const [customerName, setCustomerName] = useState("");
  const [sent, setSent] = useState(false);

  const nameRef = useRef<HTMLInputElement>(null);
  const orderHeadingRef = useRef<HTMLHeadingElement>(null);
  const actionsRef = useRef<HTMLDivElement>(null);
  const [actionsVisible, setActionsVisible] = useState(true);

  // Floating "your list" bar appears only when the send buttons are off screen.
  useEffect(() => {
    const el = actionsRef.current;
    if (!el || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(([e]) => setActionsVisible(e.isIntersecting), { threshold: 0.2 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Restore the saved list after the page loads (static HTML starts empty).
  useEffect(() => {
    try {
      setItems(parseSaved(localStorage.getItem(STORAGE_KEY)));
    } catch {
      /* storage blocked: start with an empty list */
    }
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (!loaded) return;
    try {
      if (items.length) localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
      else localStorage.removeItem(STORAGE_KEY);
    } catch {
      /* storage full or blocked: the list still works for this visit */
    }
  }, [items, loaded]);

  useEffect(() => {
    if (orderOpen) orderHeadingRef.current?.focus();
  }, [orderOpen]);

  const update = (list: ListItem[], message: string) => {
    setItems(list);
    setStatus(message);
    setSent(false);
    if (!list.length) setOrderOpen(false);
  };

  const focusLater = (id: string) => setTimeout(() => document.getElementById(id)?.focus(), 0);

  function addFromFields() {
    const names = splitNames(name);
    if (!names.length) {
      setNameError("Enter a medicine name.");
      nameRef.current?.focus();
      return;
    }
    // A quantity only makes sense for a single medicine.
    const entries = names.map((n) => ({ name: n, qty: names.length === 1 ? qty : "" }));
    const res = addToList(items, entries);
    update(res.list, describe(res));
    setName("");
    setQty("");
    setNameError("");
    nameRef.current?.focus();
  }

  function onPasteName(e: React.ClipboardEvent<HTMLInputElement>) {
    const text = e.clipboardData.getData("text");
    if (!/[,\r\n]/.test(text)) return; // a single name pastes normally
    e.preventDefault();
    const res = addToList(items, splitNames(text).map((n) => ({ name: n })));
    update(res.list, describe(res));
    setNameError("");
  }

  function remove(item: ListItem) {
    const index = items.findIndex((it) => it.id === item.id);
    const list = items.filter((it) => it.id !== item.id);
    update(list, `Removed ${item.name}. ${count(list.length)}`);
    // Keep keyboard focus nearby: the next item's remove button, else the name field.
    const next = list[index] ?? list[index - 1];
    if (next) focusLater(`${uid}-remove-${next.id}`);
    else nameRef.current?.focus();
  }

  function startEdit(item: ListItem) {
    setEditingId(item.id);
    setEditName(item.name);
    setEditQty(item.qty ?? "");
    focusLater(`${uid}-edit-name`);
  }

  function cancelEdit(id: string) {
    setEditingId(null);
    focusLater(`${uid}-edit-${id}`);
  }

  function saveEdit(id: string) {
    if (!editName.trim()) {
      focusLater(`${uid}-edit-name`);
      setStatus("Enter a medicine name, or remove the item.");
      return;
    }
    const res = editItem(items, id, editName, editQty);
    setEditingId(null);
    if (res.mergedInto) {
      update(res.list, `${res.mergedInto} was already in your list, so the two were combined. ${count(res.list.length)}`);
      const target = res.list.find((it) => it.name === res.mergedInto);
      if (target) focusLater(`${uid}-edit-${target.id}`);
    } else {
      update(res.list, `Updated ${editName.trim()}.`);
      focusLater(`${uid}-edit-${id}`);
    }
  }

  function clearList() {
    if (!items.length) return;
    if (!window.confirm("Remove all medicines from your list?")) return;
    update([], "Your list is now empty.");
    setEditingId(null);
    nameRef.current?.focus();
  }

  function openWhatsApp(message: string) {
    window.open(whatsappLink(message), "_blank", "noopener,noreferrer");
    setSent(true);
  }

  const empty = items.length === 0;

  function goToActions() {
    actionsRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    setTimeout(() => (actionsRef.current?.querySelector("button:not(:disabled)") as HTMLButtonElement | null)?.focus({ preventScroll: true }), 400);
  }

  return (
    <div className="overflow-hidden rounded-[1.75rem] bg-white shadow-[0_24px_60px_-40px_rgba(21,128,61,.55)] ring-1 ring-brand-100">
      {/* ---------- Add bar ---------- */}
      <div className="bg-gradient-to-b from-brand-50 to-white px-4 pb-4 pt-5 sm:px-6 sm:pt-6">
        <form
          noValidate
          onSubmit={(e) => {
            e.preventDefault();
            addFromFields();
          }}
          className="grid grid-cols-[1fr_auto] gap-3 sm:grid-cols-[1fr_11rem_auto] sm:items-end"
        >
          <div className="col-span-2 sm:col-span-1">
            <label htmlFor={`${uid}-name`} className={label}>
              Medicine name <span className="font-semibold text-gray-500">(required)</span>
            </label>
            <div className="relative">
              <SearchIcon className="pointer-events-none absolute left-4 top-1/2 h-6 w-6 -translate-y-1/2 text-brand-700" />
              <input
                ref={nameRef}
                id={`${uid}-name`}
                type="text"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (nameError) setNameError("");
                }}
                onPaste={onPasteName}
                maxLength={300}
                autoComplete="off"
                enterKeyHint="done"
                required
                aria-invalid={nameError ? true : undefined}
                aria-describedby={`${uid}-name-hint${nameError ? ` ${uid}-name-error` : ""}`}
                placeholder="e.g. Dolo 650"
                className={`${input} pl-12 shadow-sm ${nameError ? "border-red-600" : ""}`}
              />
            </div>
          </div>
          <div>
            <label htmlFor={`${uid}-qty`} className={label}>
              Quantity <span className="font-semibold text-gray-500">(optional)</span>
            </label>
            <input
              id={`${uid}-qty`}
              type="text"
              value={qty}
              onChange={(e) => setQty(e.target.value)}
              maxLength={40}
              autoComplete="off"
              enterKeyHint="done"
              placeholder="e.g. 2 strips"
              className={`${input} shadow-sm`}
            />
          </div>
          <button type="submit" className={`${btn} self-end bg-brand-700 px-7 text-white shadow-md shadow-brand-700/25 hover:bg-brand-800`}>
            <span aria-hidden className="text-2xl leading-none">+</span> Add
          </button>
        </form>
        {nameError && (
          <p id={`${uid}-name-error`} className="mt-2 text-base font-bold text-red-700">
            {nameError}
          </p>
        )}
        <p id={`${uid}-name-hint`} className="mt-2 text-sm text-gray-600">
          Tip: paste several names separated by commas or new lines to add them all at once.
        </p>
        <p role="status" aria-live="polite" className="text-base font-semibold text-brand-800 empty:hidden [&:not(:empty)]:mt-2">
          {status}
        </p>
      </div>

      {/* ---------- List ---------- */}
      <div className="px-4 pb-2 pt-3 sm:px-6">
        <div className="flex items-center justify-between gap-3">
          <h3 className="flex items-center gap-2 text-lg font-extrabold text-gray-900">
            Your list
            <span className="rounded-full bg-brand-100 px-2.5 py-0.5 text-sm font-bold text-brand-800">
              {items.length} of {MAX_ITEMS}
            </span>
          </h3>
          {!empty && (
            <button type="button" onClick={clearList} className="min-h-12 rounded-xl px-2 text-base font-bold text-gray-600 underline underline-offset-4 hover:text-red-700">
              Clear list
            </button>
          )}
        </div>

        {empty ? (
          <div className="my-3 flex items-center gap-4 rounded-2xl bg-gray-50 px-4 py-5">
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-white text-brand-700 shadow-sm">
              <PillIcon />
            </span>
            <p className="text-base text-gray-600">Add the medicines you need. You can add as many as you like.</p>
          </div>
        ) : (
          <ol className="mt-1">
            {items.map((it, i) => (
              <li key={it.id} className="border-b border-gray-100 py-3 last:border-b-0">
                {editingId === it.id ? (
                  <div
                    className="grid grid-cols-[1fr_auto] gap-3 rounded-2xl bg-brand-50/60 p-3 sm:grid-cols-[1fr_10rem_auto] sm:items-end"
                    onKeyDown={(e) => {
                      if (e.key === "Escape") cancelEdit(it.id);
                      if (e.key === "Enter" && e.target instanceof HTMLInputElement) {
                        e.preventDefault();
                        saveEdit(it.id);
                      }
                    }}
                  >
                    <div className="col-span-2 sm:col-span-1">
                      <label htmlFor={`${uid}-edit-name`} className={label}>
                        Medicine {i + 1} name
                      </label>
                      <input id={`${uid}-edit-name`} value={editName} onChange={(e) => setEditName(e.target.value)} maxLength={100} autoComplete="off" className={input} />
                    </div>
                    <div className="col-span-2 sm:col-span-1">
                      <label htmlFor={`${uid}-edit-qty`} className={label}>
                        Quantity
                      </label>
                      <input id={`${uid}-edit-qty`} value={editQty} onChange={(e) => setEditQty(e.target.value)} maxLength={40} autoComplete="off" placeholder="e.g. 2 strips" className={input} />
                    </div>
                    <div className="col-span-2 grid grid-cols-2 gap-2 sm:col-span-1 sm:flex">
                      <button type="button" onClick={() => saveEdit(it.id)} className={`${btn} bg-brand-700 px-5 text-base text-white hover:bg-brand-800`}>
                        Save
                      </button>
                      <button type="button" onClick={() => cancelEdit(it.id)} className={`${btn} border-2 border-gray-200 bg-white px-5 text-base text-gray-800 hover:bg-gray-50`}>
                        Cancel
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="flex items-center gap-2 sm:gap-3">
                    <span aria-hidden className="relative mr-1 grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-700 sm:h-12 sm:w-12 sm:rounded-2xl">
                      <PillIcon className="h-5 w-5 sm:h-6 sm:w-6" />
                      <span className="absolute -left-1.5 -top-1.5 grid h-6 min-w-6 place-items-center rounded-full bg-brand-700 px-1 text-xs font-extrabold text-white ring-2 ring-white">
                        {i + 1}
                      </span>
                    </span>
                    <p className="min-w-0 flex-1 leading-snug">
                      <span className="block text-lg font-bold text-gray-900 break-words">{it.name}</span>
                      <span className={`block text-base ${it.qty ? "text-gray-600" : "text-gray-400"}`}>{it.qty || "No quantity"}</span>
                    </p>
                    <button
                      id={`${uid}-edit-${it.id}`}
                      type="button"
                      onClick={() => startEdit(it)}
                      aria-label={`Edit ${it.name}`}
                      title="Edit"
                      className={`${iconBtn} bg-brand-50 text-brand-800 hover:bg-brand-100`}
                    >
                      <PencilIcon />
                    </button>
                    <button
                      id={`${uid}-remove-${it.id}`}
                      type="button"
                      onClick={() => remove(it)}
                      aria-label={`Remove ${it.name}`}
                      title="Remove"
                      className={`${iconBtn} bg-gray-100 text-gray-700 hover:bg-red-50 hover:text-red-700`}
                    >
                      <TrashIcon />
                    </button>
                  </div>
                )}
              </li>
            ))}
          </ol>
        )}
      </div>

      {/* ---------- Send ---------- */}
      <div ref={actionsRef} className="border-t border-gray-100 bg-gray-50/70 px-4 pb-5 pt-4 sm:px-6">
        <div className="grid gap-3 sm:grid-cols-2">
          <button
            type="button"
            disabled={empty}
            onClick={() => openWhatsApp(buildWhatsAppMessage({ kind: "availability", items }))}
            className={`${btn} border-2 border-brand-700 bg-white text-brand-800 hover:bg-brand-50`}
          >
            Check availability
          </button>
          <button
            type="button"
            disabled={empty}
            aria-expanded={orderOpen && !empty}
            aria-controls={`${uid}-order`}
            onClick={() => setOrderOpen((o) => !o)}
            className={`${btn} bg-brand-700 text-white shadow-md shadow-brand-700/25 hover:bg-brand-800`}
          >
            <WhatsAppIcon /> Order on WhatsApp
          </button>
        </div>
        {empty && <p className="mt-2 text-center text-sm text-gray-500">Add at least one medicine to continue.</p>}

        {orderOpen && !empty && (
          <div id={`${uid}-order`} className="mt-4 rounded-2xl bg-white p-4 ring-1 ring-gray-200 sm:p-5">
            <h3 ref={orderHeadingRef} tabIndex={-1} className="text-lg font-extrabold text-gray-900">
              How would you like to get your order?
            </h3>
            <fieldset className="mt-3">
              <legend className="sr-only">Pickup or delivery</legend>
              <div className="grid grid-cols-2 gap-1 rounded-2xl bg-gray-100 p-1">
                {(
                  [
                    ["pickup", "Pickup from store", StoreIcon],
                    ["delivery", "Home delivery", TruckIcon],
                  ] as const
                ).map(([value, text, Icon]) => (
                  <label
                    key={value}
                    className={`relative flex min-h-16 cursor-pointer flex-col items-center justify-center gap-1 rounded-xl px-2 py-2 text-center text-base font-bold leading-tight sm:flex-row sm:gap-2 transition has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-brand-700 ${
                      fulfilment === value ? "bg-white text-brand-800 shadow-sm ring-2 ring-brand-600" : "text-gray-600"
                    }`}
                  >
                    <input
                      type="radio"
                      name={`${uid}-fulfilment`}
                      value={value}
                      checked={fulfilment === value}
                      onChange={() => setFulfilment(value)}
                      className="sr-only"
                    />
                    <Icon className="h-5 w-5 shrink-0" />
                    {text}
                  </label>
                ))}
              </div>
            </fieldset>

            {fulfilment === "delivery" && (
              <div className="mt-4">
                <label htmlFor={`${uid}-address`} className={label}>
                  Delivery address <span className="font-semibold text-gray-500">(optional)</span>
                </label>
                <textarea
                  id={`${uid}-address`}
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  rows={3}
                  maxLength={300}
                  autoComplete="street-address"
                  className={`${input} py-3`}
                />
              </div>
            )}

            <div className="mt-4">
              <label htmlFor={`${uid}-cname`} className={label}>
                Your name <span className="font-semibold text-gray-500">(optional)</span>
              </label>
              <input
                id={`${uid}-cname`}
                type="text"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                maxLength={60}
                autoComplete="name"
                className={input}
              />
            </div>

            <button
              type="button"
              onClick={() => openWhatsApp(buildWhatsAppMessage({ kind: "order", items, fulfilment, address, customerName }))}
              className={`${btn} mt-5 w-full bg-brand-700 px-3 text-white shadow-md shadow-brand-700/25 hover:bg-brand-800 sm:px-6`}
            >
              <WhatsAppIcon className="hidden h-6 w-6 sm:block" />
              <span className="whitespace-nowrap">Send order on WhatsApp</span>
            </button>
          </div>
        )}

        <div role="status" aria-live="polite">
          {sent && (
            <p className="mt-4 flex gap-3 rounded-2xl bg-brand-700 p-4 text-base font-semibold leading-relaxed text-white">
              <WhatsAppIcon className="mt-0.5 h-6 w-6 shrink-0" />
              <span>
                WhatsApp is open with your list ready. Tap send there, and our team will reply in the same chat to
                confirm what&apos;s in stock.
              </span>
            </p>
          )}
        </div>

        <ul className="mt-4 space-y-2 text-sm text-gray-600">
          <li className="flex gap-2">
            <span aria-hidden className="text-brand-700">✓</span>
            If something isn&apos;t in stock, we&apos;ll tell you in the chat and can arrange it for you.
          </li>
          <li className="flex gap-2">
            <span aria-hidden className="text-brand-700">✓</span>
            <span>
              <strong className="text-gray-800">Prescription medicines need a valid doctor&apos;s prescription.</strong> Send a photo of
              it in the chat.
            </span>
          </li>
        </ul>
      </div>

      {/* ---------- Floating list bar (like a cart bar) ---------- */}
      {!empty && !actionsVisible && (
        <div className="fixed inset-x-3 bottom-[calc(5rem_+_env(safe-area-inset-bottom))] z-40 md:inset-x-auto md:bottom-6 md:right-6 md:w-96">
          <button
            type="button"
            onClick={goToActions}
            className="flex min-h-16 w-full items-center gap-3 rounded-2xl bg-brand-700 px-4 text-left text-white shadow-xl shadow-brand-900/25 hover:bg-brand-800"
          >
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white/15">
              <ListIcon />
            </span>
            <span className="flex-1 leading-tight">
              <span className="block text-base font-extrabold">
                {items.length} {items.length === 1 ? "medicine" : "medicines"} in your list
              </span>
              <span className="block text-sm text-brand-100">Send it on WhatsApp</span>
            </span>
            <span className="text-base font-bold">
              View <span aria-hidden>›</span>
            </span>
          </button>
        </div>
      )}
    </div>
  );
}
