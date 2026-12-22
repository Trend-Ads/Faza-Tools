"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type FormEvent } from "react";
import {
  SERVICE_BENEFITS,
  UPCOMING_EVENTS,
  type ServiceBenefit,
  type UpcomingEvent,
} from "./storefrontData";

function BenefitIcon({ icon }: { icon: ServiceBenefit["icon"] }) {
  switch (icon) {
    case "shipping":
      return (
        <svg viewBox="0 0 28 22" fill="none" className="h-6 w-7 text-[#1a1a1a]" aria-hidden="true">
          <path d="M2 5h14v11H2V5Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M16 9h5l3 3.5V16h-8V9Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
          <circle cx="7" cy="17.5" r="2.2" fill="#eceef0" stroke="currentColor" strokeWidth="1.8" />
          <circle cx="20.5" cy="17.5" r="2.2" fill="#eceef0" stroke="currentColor" strokeWidth="1.8" />
        </svg>
      );
    case "genuine":
      return (
        <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6 text-[#1a1a1a]" aria-hidden="true">
          <path d="M12 2.5 4.5 5.8v5.9c0 4.8 3.2 8.9 7.5 10.3 4.3-1.4 7.5-5.5 7.5-10.3V5.8L12 2.5Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="m8.8 12.2 2.3 2.3 4.4-4.6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "service":
      return (
        <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6 text-[#1a1a1a]" aria-hidden="true">
          <path d="M14.5 4.5a4 4 0 0 0-3.6 5.6L5.2 15.8a1.8 1.8 0 0 0 2.6 2.5l5.7-5.7a4 4 0 0 0 5.6-3.6l-2.3 2.3-2-.5-.5-2 2.2-2.3a4 4 0 0 0-2-.5Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M4.5 5.5 9 10M15 14l4.5 4.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case "returns":
      return (
        <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6 text-[#1a1a1a]" aria-hidden="true">
          <path d="M4 9.5a8 8 0 0 1 13.7-4L20 7.5M20 14.5a8 8 0 0 1-13.7 4L4 16.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M20 3.5v4h-4M4 20.5v-4h4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "expert":
      return (
        <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6 text-[#1a1a1a]" aria-hidden="true">
          <path d="M4.5 13v-1.5a7.5 7.5 0 0 1 15 0V13" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <rect x="3" y="12.5" width="3.5" height="5.5" rx="1.2" stroke="currentColor" strokeWidth="1.7" />
          <rect x="17.5" y="12.5" width="3.5" height="5.5" rx="1.2" stroke="currentColor" strokeWidth="1.7" />
          <path d="M19 18c0 2-1.8 3-4.5 3H13" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      );
  }
}

function EventCard({
  event,
  onRegister,
}: {
  event: UpcomingEvent;
  onRegister: (event: UpcomingEvent) => void;
}) {
  return (
    <article className="flex flex-row overflow-hidden rounded-[6px] border border-[#e5e7eb] bg-white shadow-2xs transition-shadow hover:shadow-md">
      <div className="relative w-[38%] min-w-[116px] shrink-0 bg-[#1a1a1a] sm:w-[40%]">
        <Image
          src={event.imageSrc}
          alt={event.title}
          fill
          unoptimized
          className="object-cover object-center"
        />
      </div>

      <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
        <div>
          <span
            className={`font-heading inline-block rounded-[3px] px-2 py-0.5 text-[10.5px] font-extrabold uppercase tracking-wider text-white ${
              event.badgeVariant === "red" ? "bg-[#d6001c]" : "bg-[#1f2937]"
            }`}
          >
            {event.badge}
          </span>
          <h3 className="mt-1.5 text-[16px] font-extrabold leading-tight text-[#171717] sm:text-[18px]">
            {event.title}
          </h3>
          <p className="mt-1 text-[12.5px] leading-snug text-neutral-600 sm:text-[13px]">
            {event.description}
          </p>

          <div className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11.5px] font-medium text-neutral-700">
            <span className="inline-flex items-center gap-1">
              <svg viewBox="0 0 16 16" fill="none" className="h-3.5 w-3.5 text-[#d6001c]" aria-hidden="true">
                <rect x="2" y="3" width="12" height="11" rx="1.5" stroke="currentColor" strokeWidth="1.4" />
                <path d="M2 6h12M5 1.5v3M11 1.5v3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
              </svg>
              {event.date}
            </span>
            <span className="inline-flex items-center gap-1">
              <svg viewBox="0 0 16 16" fill="none" className="h-3.5 w-3.5 text-[#d6001c]" aria-hidden="true">
                <path d="M8 1.8a4.2 4.2 0 0 0-4.2 4.2c0 3.2 4.2 8.2 4.2 8.2s4.2-5 4.2-8.2A4.2 4.2 0 0 0 8 1.8Z" stroke="currentColor" strokeWidth="1.4" />
                <circle cx="8" cy="6" r="1.4" fill="currentColor" />
              </svg>
              {event.location}
            </span>
          </div>
        </div>

        <div className="mt-3">
          <button
            type="button"
            onClick={() => onRegister(event)}
            className="font-heading inline-flex items-center gap-1.5 rounded-[4px] bg-[#d6001c] px-4 py-1.5 text-[12px] font-extrabold uppercase tracking-wider text-white transition-colors hover:bg-[#b50016]"
          >
            <span>Register Now</span>
            <span aria-hidden="true">&rsaquo;</span>
          </button>
        </div>
      </div>
    </article>
  );
}

export function EventsAndBenefitsSection() {
  const [activeEventIdx, setActiveEventIdx] = useState(0);
  const [modalEvent, setModalEvent] = useState<UpcomingEvent | null>(null);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [confirmed, setConfirmed] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim()) return;
    setConfirmed(true);
    setFullName("");
    setEmail("");
  };

  return (
    <>
      {/* UPCOMING EVENTS */}
      <section id="events" aria-label="Upcoming Events" className="w-full bg-white py-7 lg:py-8">
        <div className="mx-auto max-w-[1440px] px-4 lg:px-6">
          <div className="mb-3.5 flex items-center justify-between">
            <h2 className="font-heading text-[20px] font-extrabold uppercase tracking-[0.015em] text-[#171717] sm:text-[22px]">
              UPCOMING EVENTS
            </h2>
            <Link
              href="#events"
              className="text-[12.5px] font-bold text-[#d6001c] hover:underline"
            >
              View All Events &rsaquo;
            </Link>
          </div>

          {/* Mobile & Tablet: Single-card carousel with dots */}
          <div className="lg:hidden">
            <EventCard
              event={UPCOMING_EVENTS[activeEventIdx]}
              onRegister={(evt) => {
                setModalEvent(evt);
                setConfirmed(false);
              }}
            />
            <div className="mt-3 flex items-center justify-center gap-1.5">
              {UPCOMING_EVENTS.map((evt, idx) => (
                <button
                  key={evt.id}
                  type="button"
                  aria-label={`Show event ${idx + 1}: ${evt.title}`}
                  onClick={() => setActiveEventIdx(idx)}
                  className={`h-2 rounded-full transition-all ${
                    idx === activeEventIdx ? "w-5 bg-[#d6001c]" : "w-2 bg-neutral-300"
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Desktop: 2-column side-by-side cards */}
          <div className="hidden gap-4 lg:grid lg:grid-cols-2">
            {UPCOMING_EVENTS.map((evt) => (
              <EventCard
                key={evt.id}
                event={evt}
                onRegister={(selected) => {
                  setModalEvent(selected);
                  setConfirmed(false);
                }}
              />
            ))}
          </div>
        </div>
      </section>

      {/* OUR SERVICE BENEFITS */}
      <section
        aria-label="Our Service Benefits"
        className="w-full border-t border-[#e0e2e5] bg-[#eceef0] py-7 lg:py-8"
      >
        <div className="mx-auto max-w-[1440px] px-4 lg:px-6">
          <h2 className="font-heading mb-5 text-[18px] font-extrabold uppercase tracking-[0.02em] text-[#171717] sm:text-[20px]">
            OUR SERVICE BENEFITS
          </h2>

          {/* Mobile: Vertical icon+text list | Tablet: 5 stacked icons | Desktop: 5 horizontal items */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-5 sm:gap-3 lg:gap-5">
            {SERVICE_BENEFITS.map((benefit) => (
              <div
                key={benefit.id}
                className="flex flex-row items-center gap-3 sm:flex-col sm:text-center lg:flex-row lg:text-left"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center">
                  <BenefitIcon icon={benefit.icon} />
                </div>
                <div>
                  <h3 className="text-[13px] font-extrabold leading-tight text-[#171717]">
                    {benefit.title}
                  </h3>
                  <p className="text-[11.5px] leading-snug text-neutral-600">
                    {benefit.subtitle}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Event Registration Modal */}
      {modalEvent && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Register for ${modalEvent.title}`}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/60 p-4 backdrop-blur-[1px]"
        >
          <div className="relative w-full max-w-md rounded-[10px] bg-white p-6 text-[#171717] shadow-2xl">
            <button
              type="button"
              onClick={() => setModalEvent(null)}
              aria-label="Close registration modal"
              className="absolute right-4 top-4 inline-flex h-8 w-8 items-center justify-center rounded-full bg-neutral-100 text-neutral-700 hover:bg-neutral-200"
            >
              &#10005;
            </button>

            <span className="font-heading rounded bg-[#d6001c] px-2 py-0.5 text-[11px] font-extrabold uppercase text-white">
              {modalEvent.badge}
            </span>
            <h3 className="mt-2 text-[20px] font-extrabold leading-tight">
              {modalEvent.title}
            </h3>
            <p className="mt-1 text-[13px] text-neutral-600">
              {modalEvent.date} &bull; {modalEvent.location}
            </p>

            {confirmed ? (
              <div className="mt-5 rounded-lg border border-emerald-200 bg-emerald-50 p-4 text-center">
                <p className="font-bold text-emerald-800">Registration Confirmed!</p>
                <p className="mt-1 text-sm text-emerald-700">
                  We&apos;ve reserved your seat. Event pass details have been sent to your email.
                </p>
                <button
                  type="button"
                  onClick={() => setModalEvent(null)}
                  className="font-heading mt-3 rounded-[4px] bg-[#1a1a1a] px-5 py-2 text-xs font-bold uppercase text-white"
                >
                  Close
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-4 space-y-3">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-neutral-700">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Enter your name"
                    className="h-10 w-full rounded-[5px] border border-neutral-300 px-3 text-sm outline-none focus:border-[#d6001c]"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-neutral-700">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="h-10 w-full rounded-[5px] border border-neutral-300 px-3 text-sm outline-none focus:border-[#d6001c]"
                  />
                </div>
                <button
                  type="submit"
                  className="font-heading w-full rounded-[5px] bg-[#d6001c] py-2.5 text-[14px] font-extrabold uppercase tracking-wider text-white hover:bg-[#b50016]"
                >
                  Confirm Registration &rsaquo;
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
}
