import { useRef } from "react";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { testimonials } from "../data/content";

const ratingBreakdown = [
  { label: "5 Star", percent: 85 },
  { label: "4 Star", percent: 12 },
  { label: "3 Star", percent: 2 },
  { label: "2 Star", percent: 1 },
  { label: "1 Star", percent: 0 },
];

export default function Testimonials() {
  const scrollRef = useRef(null);

  const handleScroll = (direction) => {
    if (scrollRef.current) {
      const cardWidth = 300;
      const gap = 16;

      scrollRef.current.scrollBy({
        left: direction === "left" ? -(cardWidth + gap) : cardWidth + gap,
        behavior: "smooth",
      });
    }
  };

  return (
    <section className="bg-white py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* MAIN WRAPPER */}
        <div className="flex flex-col lg:flex-row items-stretch gap-5">

          {/* LEFT SIDE */}
          <div className="w-full lg:w-[32%] flex">

            <div className="w-full rounded-[1.7rem] bg-[#F5F7FC] p-6 flex flex-col justify-between shadow-sm">

              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  Happy customers
                </h2>

                <div className="mt-3 flex items-end gap-1">
                  <span className="text-4xl font-black text-slate-900">
                    4.8
                  </span>

                  <span className="mb-1 text-xs font-bold text-slate-400">
                    /5
                  </span>
                </div>

                {/* STARS */}
                <div className="mt-2 flex items-center gap-1 text-orange-500">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" />
                  ))}
                </div>

                <p className="mt-2 text-xs font-medium text-slate-500">
                  120 ratings
                </p>
              </div>

              {/* RATING BARS */}
              <ul className="mt-6 space-y-3">
                {ratingBreakdown.map((row, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <span className="w-12 text-xs font-semibold text-slate-700">
                      {row.label}
                    </span>

                    <div className="h-2 flex-1 overflow-hidden rounded-full bg-slate-200">
                      <div
                        className="h-full rounded-full bg-[#0E2B78]"
                        style={{ width: `${row.percent}%` }}
                      />
                    </div>
                  </li>
                ))}
              </ul>

            </div>
          </div>

          {/* RIGHT SIDE */}
          <div className="relative w-full lg:w-[68%] flex">

            {/* LEFT BUTTON */}
            <div className="absolute left-0 top-1/2 z-20 -translate-x-3 -translate-y-1/2">
              <button
                onClick={() => handleScroll("left")}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white shadow-sm transition hover:bg-slate-50"
              >
                <ChevronLeft className="h-4 w-4 text-slate-700" />
              </button>
            </div>

            {/* RIGHT BUTTON */}
            <div className="absolute right-0 top-1/2 z-20 translate-x-3 -translate-y-1/2">
              <button
                onClick={() => handleScroll("right")}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white shadow-sm transition hover:bg-slate-50"
              >
                <ChevronRight className="h-4 w-4 text-slate-700" />
              </button>
            </div>

            {/* CARDS */}
            <div
              ref={scrollRef}
              className="flex w-full gap-4 overflow-x-auto scroll-smooth snap-x snap-mandatory scrollbar-none pb-2"
            >
              {testimonials.map((review, index) => (
                <article
                  key={index}
                  className="w-[300px] min-h-[260px] shrink-0 snap-start rounded-[1.7rem] bg-[#F5F7FC] p-5 border border-slate-100 flex flex-col justify-between"
                >

                  <div>
                    {/* PROFILE */}
                    <div className="flex items-center gap-3">

                      <img
                        src={review.imageSrc}
                        alt={review.name}
                        className="h-11 w-11 rounded-full object-cover border-2 border-white shadow-sm"
                      />

                      <div>
                        <h4 className="text-sm font-bold text-slate-900">
                          {review.name}
                        </h4>

                        <div className="mt-1 flex items-center gap-0.5 text-orange-500">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className="h-3.5 w-3.5 fill-current"
                            />
                          ))}
                        </div>
                      </div>

                    </div>

                    {/* TEXT */}
                    <p className="mt-5 text-xs leading-relaxed text-slate-600">
                      {review.text}
                    </p>
                  </div>

                  {/* FOOTER */}
                  <div className="mt-5">
                    <span className="text-[11px] font-semibold text-[#0E2B78]">
                      Verified Customer
                    </span>
                  </div>

                </article>
              ))}
            </div>

          </div>

        </div>

        {/* DOTS */}
        <div className="mt-5 flex items-center justify-center gap-2">
          <span className="h-1.5 w-5 rounded-full bg-[#0E2B78]" />
          <span className="h-1.5 w-1.5 rounded-full bg-blue-200" />
          <span className="h-1.5 w-1.5 rounded-full bg-blue-200" />
        </div>

      </div>
    </section>
  );
}