import Image from "next/image";

export function FazaToolsShowcase() {
  return (
    <div className="relative h-[250px] w-full overflow-hidden rounded-[10px] bg-neutral-900 shadow-sm sm:h-[268px]">
      <Image src="/images/home/hpage-equipment-feature.avif" alt="Heavy equipment" fill unoptimized className="object-cover" />
      <div className="absolute inset-0 flex items-end bg-linear-to-t from-black/60 to-transparent p-5">
        <Image src="/Faza-logo-bg.png" width={80} height={76} alt="Faza Tools" className="rounded-full bg-white p-1" />
      </div>
    </div>
  );
}

export function HeritageTimelineLogos() {
  return (
    <div className="mobile-rail timeline mt-3 grid items-end gap-4 lg:mt-5 lg:grid-cols-4">
      {/* 1948 - 1969 */}
      <div className="flex flex-col items-center">
        <div className="flex h-14 flex-col items-center justify-center">
          <div className="relative flex flex-col items-center">
            <span className="font-heading text-[22px] font-black italic leading-none text-[#0076ce] -rotate-6">
              Faza
            </span>
            <svg viewBox="0 0 60 10" className="h-2.5 w-12" aria-hidden="true">
              <path d="M4 6 L28 1 L26 5 L56 3 L24 9 L26 5 Z" fill="#facc15" stroke="#0076ce" strokeWidth="0.6" />
            </svg>
          </div>
          <span className="font-heading mt-0.5 text-[10px] font-bold tracking-[0.14em] text-[#666]">
            ELECTRIC MOTOR
          </span>
        </div>
        <span className="mt-1.5 text-[12.5px] font-medium text-[#333]">1948 - 1969</span>
      </div>

      {/* 1970 - 1992 */}
      <div className="flex flex-col items-center">
        <div className="flex h-14 flex-col items-center justify-center">
          <div className="border border-[#0076ce] bg-white px-1.5 py-0.5">
            <div className="flex items-center gap-0.5">
              {["f", "a", "z", "a"].map((ch, index) => (
                <span
                  key={index}
                  className="inline-flex h-4 w-4 items-center justify-center bg-[#0076ce] font-heading text-[10px] font-bold text-white"
                >
                  {ch}
                </span>
              ))}
              <span className="ml-1 font-serif text-[12px] font-bold italic text-[#d50019]">
                Electric
              </span>
            </div>
          </div>
          <span className="mt-0.5 bg-[#d50019] px-2 py-[1px] font-heading text-[7.5px] font-extrabold tracking-widest text-white">
            TOOL CRIB
          </span>
        </div>
        <span className="mt-1.5 text-[12.5px] font-medium text-[#333]">1970 - 1992</span>
      </div>

      {/* 1993 - 2009 */}
      <div className="flex flex-col items-center">
        <div className="flex h-14 flex-col items-center justify-center">
          <Image
            src="/Faza-logo-bg.png"
            alt="Faza Tools 1993-2009"
            width={40}
            height={40}
            className="h-9 w-9 object-contain"
          />
          <span className="font-heading -mt-1 rounded-xs bg-white/90 px-1.5 text-[12px] font-black italic tracking-tight text-[#0076ce] ring-1 ring-[#111]/20">
            TOOL CRIB
          </span>
        </div>
        <span className="mt-1.5 text-[12.5px] font-medium text-[#333]">1993 - 2009</span>
      </div>

      {/* 2009 - Today */}
      <div className="flex flex-col items-center">
        <div className="flex h-14 flex-col items-center justify-center">
          <Image
            src="/Faza-logo-bg.png"
            alt="Faza Tools Today"
            width={46}
            height={44}
            className="h-11 w-auto object-contain"
          />
          <span className="font-heading text-[8px] font-extrabold uppercase tracking-wider text-[#d50019]">
            DO YOUR BEST WORK™
          </span>
        </div>
        <span className="mt-1.5 text-[12.5px] font-medium text-[#333]">2009 - Today</span>
      </div>
    </div>
  );
}
