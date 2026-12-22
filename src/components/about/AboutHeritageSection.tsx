import Link from "next/link";
import { FazaToolsShowcase, HeritageTimelineLogos } from "./AboutArtwork";

export function AboutHeritageSection() {
  return (
    <section
      aria-label="About Faza Tools"
      className="heritage w-full bg-[#efefef] py-3 lg:py-8 text-[#1a1a1a]"
    >
      <div className="mx-auto max-w-[1536px] px-4 lg:px-[3%]">
        <div className="grid grid-cols-1 items-center gap-7 lg:grid-cols-[440px_1fr] xl:grid-cols-[500px_1fr]">
          {/* Equipment photo */}
          <div className="hidden lg:block"><FazaToolsShowcase /></div>

          {/* Right About Copy + Heritage Timeline */}
          <div className="flex min-w-0 flex-col">
            <h2 className="hidden lg:block font-heading text-[21px] sm:text-[23px] font-extrabold uppercase tracking-[0.015em] text-[#1a1a1a]">
              FAZA TOOLS <span className="mx-1.5 text-[#555]">&bull;</span> THE TOOL CRIB{" "}
              <span className="mx-1.5 text-[#555]">&bull;</span> SINCE 1948
            </h2>

            <p className="hidden lg:block mt-3 text-[17px] leading-[1.55] text-[#2a2a2a]">
              Faza Tools is a family-owned and operated business that prides itself on
              providing an unmatched and personalized customer service experience. Being a
              family operation allows us to give you the attention you deserve, whether that
              involves timely order returns or finding more information for an upcoming
              purchase.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-2 text-center lg:mt-3 lg:justify-between lg:gap-4 lg:text-left">
              <p className="text-[17px] font-medium text-[#2a2a2a]">
                Proudly serving the contractor, craftsman, and do-it-yourselfer for over 75
                years.
              </p>

              <Link
                href="/our-company"
                className="font-heading inline-flex shrink-0 items-center gap-3 rounded-full bg-[#2b2b2b] px-5 py-2 text-[14px] font-extrabold uppercase tracking-[0.04em] text-white transition-colors hover:bg-[#111111]"
              >
                <span>LEARN MORE</span>
                <span className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-white text-[#2b2b2b]">
                  <svg viewBox="0 0 12 12" fill="none" className="h-2.5 w-2.5" aria-hidden="true">
                    <path
                      d="M2.5 6H9.5M6.8 3.2L9.6 6L6.8 8.8"
                      stroke="currentColor"
                      strokeWidth="1.9"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
              </Link>
            </div>

            <HeritageTimelineLogos />
          </div>
        </div>
      </div>
    </section>
  );
}
