"use client";

import Image from "next/image";
import { EXPLORE_PRODUCTS } from "../explore/exploreData";
import { useStorefront } from "../Storefront";

const featured = ["dewalt-impact-tab", "bosch-flexiclick", "metabo-kc18dexqbm", "dewalt-dcw210b"];
const offers = featured.flatMap(id => EXPLORE_PRODUCTS.filter(product => product.id === id));

export function FeaturedOffers() {
  const { add } = useStorefront();
  return (
    <section id="deals" className="my-6">
      <div className="mb-3 flex items-center justify-between">
        <h2 className="font-heading text-[26px] font-extrabold uppercase">Today&apos;s top deals</h2>
        <a href="#offers" className="text-sm font-bold text-[#ce0019]">View all deals &rarr;</a>
      </div>
      <div className="offer-list mobile-rail">
        {offers.map(product => (
          <article key={product.id} className="group relative flex min-w-0 flex-col rounded-lg border border-neutral-200 bg-white p-3 transition-shadow hover:shadow-md">
            <span className="absolute top-2 left-2 rounded bg-[#d50019] px-2 py-0.5 font-heading text-sm font-bold text-white">{product.discountPercent}</span>
            <Image src={product.imageSrc} width={240} height={180} alt="" unoptimized className="mt-5 h-[clamp(110px,9vw,150px)] w-full object-contain" />
            <h3 className="mt-2 line-clamp-2 min-h-10 text-[15px] leading-5 font-semibold">{product.title}</h3>
            <strong className="my-2 font-heading text-2xl text-[#cc001a]">{product.price}</strong>
            <button type="button" onClick={() => add(product)} className="rounded border border-[#d50019] py-2 text-sm font-bold text-[#d50019] hover:bg-[#d50019] hover:text-white">+ Add to cart</button>
          </article>
        ))}
      </div>
    </section>
  );
}
