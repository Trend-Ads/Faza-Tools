"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type FormEvent } from "react";
import { SERVICE_OFFERINGS, type ServiceOffering } from "./servicesData";

export function SalesAndServicesSection() {
  const [selectedService, setSelectedService] = useState<ServiceOffering | null>(null);
  const [customerName, setCustomerName] = useState("");
  const [phone, setPhone] = useState("");
  const [toolDetails, setToolDetails] = useState("");
  const [city, setCity] = useState("");
  const [submittedTicket, setSubmittedTicket] = useState<string | null>(null);

  const openBookingModal = (service: ServiceOffering) => {
    setSelectedService(service);
    setSubmittedTicket(null);
  };

  const handleBookingSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !phone.trim()) return;
    const ticketNum = `FZT-SRV-${Math.floor(1000 + Math.random() * 9000)}`;
    setSubmittedTicket(ticketNum);
    setCustomerName("");
    setPhone("");
    setToolDetails("");
    setCity("");
  };

  return (
    <>
      {/* Dedicated Tool & Equipment Services Grid */}
      <section
        id="services"
        aria-label="Our Tool and Equipment Services"
        className="w-full bg-neutral-100 py-6 lg:py-8"
      >
        <div className="mx-auto max-w-[1536px] px-4 lg:px-[3%]">
          <div className="catalog-heading mb-4 flex items-center gap-3.5">
            <div className="flex shrink-0 items-center gap-2">
              <svg
                viewBox="0 0 20 20"
                fill="none"
                className="h-5 w-5 text-[#d50019]"
                aria-hidden="true"
              >
                <path
                  d="M12.5 3.5a4 4 0 0 0-3.8 5.2L3.5 14a1.8 1.8 0 0 0 2.5 2.5l5.3-5.2a4 4 0 0 0 5.2-3.8l-2.4 2.4-2.1-.6-.6-2.1 2.4-2.4a4 4 0 0 0-1.3-.3Z"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinejoin="round"
                />
              </svg>
              <h2 className="font-heading text-[24px] font-bold uppercase tracking-[0.015em] text-[#1a1a1a]">
                Workshop services
              </h2>
            </div>

            <div className="h-px flex-1 bg-[#e0e0e0]" />

            <button
              type="button"
              onClick={() => openBookingModal(SERVICE_OFFERINGS[0])}
              className="font-heading inline-flex shrink-0 items-center gap-3 rounded-full bg-[#d50019] px-4 py-1.5 text-[12px] font-extrabold uppercase tracking-[0.03em] text-white transition-colors hover:bg-[#b50015]"
            >
              <span>BOOK A SERVICE</span>
              <span className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-white text-[#d50019]">
                &rarr;
              </span>
            </button>
          </div>

          <div className="services-grid mobile-rail grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICE_OFFERINGS.map((service) => (
              <article
                key={service.id}
                id={service.id}
                className="flex flex-col justify-between rounded-[10px] border border-[#e2e2e2] bg-white p-4 shadow-2xs transition-all hover:border-[#cfcfcf] hover:bg-white hover:shadow-md"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <span className="font-heading rounded bg-neutral-900 px-2.5 py-0.5 text-[11.5px] font-bold uppercase tracking-wider text-white">
                      {service.badge}
                    </span>
                    <span className="font-heading text-[15px] font-extrabold text-[#d50019]">
                      {service.startingPrice}
                    </span>
                  </div>

                  <div className="mt-3 flex items-center gap-3.5">
                    <div className="flex size-20 shrink-0 items-center justify-center rounded-lg border border-neutral-200 bg-white p-1.5">
                      <Image
                        src={service.imageSrc}
                        alt={service.title}
                        width={80}
                        height={80}
                        className="h-full w-full object-contain"
                      />
                    </div>
                    <div>
                      <h3 className="font-heading text-[18px] font-extrabold uppercase leading-tight text-[#1a1a1a]">
                        {service.title}
                      </h3>
                      <p className="mt-1 text-[13px] leading-snug text-[#4a4a4a]">
                        {service.description}
                      </p>
                    </div>
                  </div>

                  <ul className="mt-3 grid grid-cols-1 gap-1 border-t border-neutral-200/80 pt-2.5">
                    {service.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-1.5 text-[12.5px] font-medium text-[#2d2d2d]"
                      >
                        <span className="text-[#2e7d32]" aria-hidden="true">
                          &#10003;
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-4 flex items-center justify-between gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => openBookingModal(service)}
                    className="font-heading inline-flex items-center gap-2 rounded-full bg-[#1f1f1f] px-4 py-1.5 text-[12.5px] font-extrabold uppercase tracking-wide text-white transition-colors hover:bg-[#d50019]"
                  >
                    <span>{service.ctaLabel}</span>
                    <span>&rarr;</span>
                  </button>
                  <Link
                    href="#amc-fleet-care"
                    className="text-[12.5px] font-semibold text-[#0076ce] hover:underline"
                  >
                    Bulk / Fleet Inquiry
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Service Booking Modal */}
      {selectedService && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Book ${selectedService.title}`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-[2px]"
        >
          <div className="relative max-h-[90dvh] overflow-y-auto w-full max-w-lg rounded-[12px] bg-white p-6 text-[#1a1a1a] shadow-2xl">
            <button
              type="button"
              onClick={() => setSelectedService(null)}
              aria-label="Close service booking dialog"
              className="absolute right-4 top-4 inline-flex h-8 w-8 items-center justify-center rounded-full bg-neutral-100 text-neutral-700 hover:bg-neutral-200"
            >
              &#10005;
            </button>

            <span className="font-heading rounded bg-[#d50019]/10 px-2.5 py-0.5 text-[12px] font-bold uppercase tracking-wider text-[#d50019]">
              FAZA TOOLS SERVICE CENTER
            </span>
            <h3 className="font-heading mt-1.5 text-[24px] font-extrabold uppercase leading-tight">
              {selectedService.title}
            </h3>
            <p className="mt-1 text-[13px] text-neutral-600">
              {selectedService.startingPrice} &bull; {selectedService.badge}
            </p>

            {submittedTicket ? (
              <div className="mt-5 rounded-lg border border-emerald-200 bg-emerald-50 p-4 text-center">
                <div className="font-heading text-[18px] font-extrabold uppercase text-emerald-800">
                  Service request preview
                </div>
                <p className="mt-1 text-[13.5px] text-emerald-900">
                  Preview ID <strong>{submittedTicket}</strong>. This demo has not sent a booking to the workshop.
                </p>
                <button
                  type="button"
                  onClick={() => setSelectedService(null)}
                  className="font-heading mt-4 rounded-full bg-[#0b2036] px-5 py-2 text-[13px] font-bold uppercase text-white"
                >
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={handleBookingSubmit} className="mt-4 space-y-3">
                <p className="text-sm text-neutral-600">Preview only. No details are sent to the workshop.</p>
                <div>
                  <label className="mb-1 block text-[12.5px] font-semibold text-[#333]">
                    Service Type
                  </label>
                  <select
                    value={selectedService.id}
                    onChange={(e) => {
                      const next = SERVICE_OFFERINGS.find((s) => s.id === e.target.value);
                      if (next) setSelectedService(next);
                    }}
                    className="h-10 w-full rounded-[6px] border border-[#d0d0d0] px-3 text-[13.5px] outline-none focus:border-[#0076ce]"
                  >
                    {SERVICE_OFFERINGS.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.title} ({s.startingPrice})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-[12.5px] font-semibold text-[#333]">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="Full name"
                      className="h-10 w-full rounded-[6px] border border-[#d0d0d0] px-3 text-[13.5px] outline-none focus:border-[#0076ce]"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-[12.5px] font-semibold text-[#333]">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98XXX XXXXX"
                      className="h-10 w-full rounded-[6px] border border-[#d0d0d0] px-3 text-[13.5px] outline-none focus:border-[#0076ce]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-[12.5px] font-semibold text-[#333]">
                      Tool Brand / Model
                    </label>
                    <input
                      type="text"
                      value={toolDetails}
                      onChange={(e) => setToolDetails(e.target.value)}
                      placeholder="e.g. Makita HR2470 / DEWALT"
                      className="h-10 w-full rounded-[6px] border border-[#d0d0d0] px-3 text-[13.5px] outline-none focus:border-[#0076ce]"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-[12.5px] font-semibold text-[#333]">
                      City / Pincode
                    </label>
                    <input
                      type="text"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder="e.g. Bengaluru 560001"
                      className="h-10 w-full rounded-[6px] border border-[#d0d0d0] px-3 text-[13.5px] outline-none focus:border-[#0076ce]"
                    />
                  </div>
                </div>

                <div className="flex items-center justify-end gap-2.5 pt-2">
                  <button
                    type="button"
                    onClick={() => setSelectedService(null)}
                    className="rounded-full border border-neutral-300 px-4 py-2 text-[13px] font-semibold text-neutral-700 hover:bg-neutral-50"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="font-heading rounded-full bg-[#d50019] px-6 py-2 text-[13px] font-extrabold uppercase tracking-wide text-white hover:bg-[#b50015]"
                  >
                    Preview request
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
}
