import { useRef } from "react";
import { MapPin, Star, ChevronLeft, ChevronRight } from "lucide-react";
import { destinations } from "../data/content";

export default function Destinations() {
  const horizontalTrackRef = useRef(null);

  // Carousel offset computation logic
  const triggerSlide = (direction) => {
    if (horizontalTrackRef.current) {
      const elementCardWidth = 260; // Card aspect boundary size
      const trackGap = 20;          // Space step offset separation
      const movementDelta = elementCardWidth + trackGap;

      horizontalTrackRef.current.scrollBy({
        left: direction === "left" ? -movementDelta : movementDelta,
        behavior: "smooth"
      });
    }
  };

  return (
    /* UPDATED BACKDROP CONTAINER BACKGROUND TO #EEF7FF */
    <section className="bg-[#EEF7FF] py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* TOP ROW HEADER BLOCK */}
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-xl font-bold text-slate-900 tracking-tight">
            Where to next vacation trip?
          </h2>
          <button className="flex items-center gap-1 text-xs font-bold text-blue-600 hover:underline">
            <span>View all</span>
            <ChevronRight className="h-3 w-3 stroke-[2.5]" />
          </button>
        </div>

        {/* CAROUSEL TRACK WRAPPER */}
        <div className="relative">
          
          {/* Nav Absolute Button Controls */}
          <button
            type="button"
            onClick={() => triggerSlide("left")}
            className="absolute left-0 top-1/2 z-20 flex h-9 w-9 -translate-x-4 -translate-y-1/2 items-center justify-center rounded-full border border-slate-200 bg-white shadow-sm transition hover:bg-slate-50 active:scale-95"
            aria-label="Scroll left"
          >
            <ChevronLeft className="h-4 w-4 text-slate-700 stroke-[2.5]" />
          </button>

          <button
            type="button"
            onClick={() => triggerSlide("right")}
            className="absolute right-0 top-1/2 z-20 flex h-9 w-9 translate-x-4 -translate-y-1/2 items-center justify-center rounded-full border border-slate-200 bg-white shadow-sm transition hover:bg-slate-50 active:scale-95"
            aria-label="Scroll right"
          >
            <ChevronRight className="h-4 w-4 text-slate-700 stroke-[2.5]" />
          </button>

          {/* HORIZONTAL FLEX SCROLL CONTEXT */}
          <div
            ref={horizontalTrackRef}
            className="flex w-full gap-5 overflow-x-auto pb-4 scrollbar-none snap-x snap-mandatory scroll-smooth"
          >
            {destinations.map((dest, i) => (
              <article
                key={i}
                className="w-[260px] shrink-0 snap-start overflow-hidden rounded-[1.5rem] bg-white border border-slate-100/80 shadow-sm"
              >
                {/* TOP CAR FRAME WRAPPER CONTAINER */}
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100">
                  <img
                    src={dest.image}
                    alt={dest.title}
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                  
                  {/* FLOATED TOP LEFT RATING BADGE */}
                  <div className="absolute left-3 top-3 flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-1 shadow-sm backdrop-blur-sm">
                    <Star className="h-3 w-3 fill-orange-500 text-orange-500" />
                    <span className="text-[10px] font-black text-slate-800">
                      {dest.rating.toFixed(1)}
                    </span>
                  </div>
                </div>

                {/* BOTTOM TEXT METRICS PANEL */}
                <div className="p-4 flex flex-col gap-1.5">
                  {/* Title Clamped to 1 Line with Ellipsis dots */}
                  <h3 className="text-xs font-bold text-slate-900 line-clamp-1 tracking-tight">
                    {dest.title}
                  </h3>

                  {/* Address Location Details with Pin and Line Clamp Trailing Dots */}
                  <div className="flex items-center gap-1 text-slate-400">
                    <MapPin className="h-3.5 w-3.5 shrink-0 text-blue-600" />
                    <p className="text-[10px] font-semibold text-slate-500 line-clamp-1 leading-none">
                      {dest.location}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* RUNNING RUNWAY BOTTOM ACTIVE DOT INDICATORS */}
          <div className="mt-4 flex justify-center items-center gap-1.5 w-full">
            <span className="h-1.5 w-4 rounded-full bg-blue-500 transition-all"></span>
            <span className="h-1.5 w-1.5 rounded-full bg-blue-200 transition-all"></span>
            <span className="h-1.5 w-1.5 rounded-full bg-blue-200 transition-all"></span>
          </div>

        </div>

      </div>
    </section>
  );
}