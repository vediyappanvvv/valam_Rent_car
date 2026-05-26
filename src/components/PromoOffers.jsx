import { useRef } from "react";
import { ChevronLeft, ChevronRight, BadgePercent, Star } from "lucide-react";
import { offers } from "../data/content";

export default function PromoOffers() {
  const scrollRef = useRef(null);

  // Carousel Scroll Navigation Logic
  const handleScroll = (direction) => {
    if (scrollRef.current) {
      const cardWidth = 390; // Width of our card
      const gap = 24;        // gap-6 is 24px
      const scrollAmount = cardWidth + gap;

      if (direction === "left") {
        scrollRef.current.scrollBy({ left: -scrollAmount, behavior: "smooth" });
      } else {
        scrollRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
      }
    }
  };

  return (
    <section className="bg-white py-16">
      <div className="mx-auto max-w-7xl px-8 relative">
        
        {/* SECTION HEADER */}
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-[#0E2B78]">Special Offers</h2>
        </div>

        {/* MAIN SLIDER CAROUSEL WRAPPER */}
        <div className="relative flex items-center group px-4">
          
          {/* Global Left Navigation Button */}
          <div className="absolute -left-2 z-30 bg-[#F5F7FC] p-1 rounded-full">
            <button 
              onClick={() => handleScroll("left")}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white shadow-sm transition hover:bg-slate-50 active:scale-95"
            >
              <ChevronLeft className="h-5 w-5 text-slate-700 stroke-[2.5]" />
            </button>
          </div>

          {/* HORIZONTAL CARDS TRACK CONTAINER */}
          <div 
            ref={scrollRef}
            className="flex w-full gap-6 overflow-x-auto pb-6 pt-2 scrollbar-none snap-x snap-mandatory scroll-smooth"
          >
            {offers.map((offer, index) => (
              <div
                key={index}
                className="relative flex h-[190px] w-[390px] shrink-0 snap-start bg-white shadow-sm rounded-3xl overflow-hidden border border-slate-100"
              >
                
                {/* BIGGER LEFT TICKET PUNCH HOLES (True Coupon Edge Effect) */}
                <div className="absolute left-0 top-0 bottom-0 z-20 w-4 flex flex-col justify-between py-3 -translate-x-2">
                  {[...Array(6)].map((_, i) => (
                    <div key={i} className="h-4 w-4 rounded-full bg-[#F5F7FC]"></div>
                  ))}
                </div>

                {/* BIGGER RIGHT TICKET PUNCH HOLES */}
                <div className="absolute right-0 top-0 bottom-0 z-20 w-4 flex flex-col justify-between py-3 translate-x-2">
                  {[...Array(6)].map((_, i) => (
                    <div key={i} className="h-4 w-4 rounded-full bg-[#F5F7FC]"></div>
                  ))}
                </div>

                {/* VERTICAL DASHED TICKET SEPARATOR LINE */}
                <div className="absolute right-[115px] top-4 bottom-4 w-0 border-l border-dashed border-slate-300 pointer-events-none z-10"></div>

                {/* INNER CONTENT WRAPPER */}
                <div className="relative w-full h-full p-5 flex flex-col justify-between bg-white">
                  
                  {/* Half-tone dot matrix pattern on top middle-right */}
                  <div className="absolute right-32 top-0 opacity-[0.12] pointer-events-none">
                    <div className="grid grid-cols-5 gap-1 p-2">
                      {[...Array(15)].map((_, i) => (
                        <div key={i} className="h-1 w-1 rounded-full bg-slate-400"></div>
                      ))}
                    </div>
                  </div>

                  {/* Complete 3-Star Cluster Background Accents */}
                  <div className="absolute bottom-8 left-[45%] opacity-[0.07] text-blue-600 flex items-end gap-0.5 pointer-events-none select-none">
                    <Star className="h-8 w-8 fill-current" />
                    <Star className="h-5 w-5 fill-current mb-1.5" />
                    <Star className="h-3 w-3 fill-current mb-3" />
                  </div>

                  {/* TOP ROW: REPLACED WITH THE LOGO IMAGE ASSET */}
                  <div className="relative z-10 max-w-[68%]">
                    <div className="flex items-center gap-1.5 text-blue-600 font-bold text-xs mb-1">
                      
                      {/* REPLACED EMPTY SVG COMPONENT WITH THE LOGO ICON */}
                      <img 
                        src="images/bold.png" 
                        alt="Valam Logo Icon" 
                        className="h-4 w-auto object-contain shrink-0" 
                      />

                      <span>Ride safe with Valam</span>
                    </div>
                    <h3 className="text-[14px] font-bold text-slate-800 leading-snug tracking-tight mt-2">
                      Valam Cars offers {offer.discount} off for new users in {offer.location || "Coimbatore"}.
                    </h3>
                  </div>

                  {/* BOTTOM ROW: Left-Aligned Discount Card Element */}
                  <div className="relative z-10 w-[30%] rounded-2xl bg-[#0E2B78] p-3 text-white flex flex-col justify-center shadow-sm">
                    <div className="flex items-center gap-1.5">
                      <BadgePercent className="h-5 w-5 text-white fill-white/20 shrink-0" />
                      <span className="text-2xl font-black tracking-tight">{offer.discount}</span>
                    </div>
                    <p className="text-[10px] text-blue-200 font-medium mt-0.5 leading-none">
                      for all users*
                    </p>
                  </div>

                  {/* Circular vertical brand side ribbon graphic */}
                  <div className="absolute right-14 top-1/2 -translate-y-1/2 flex items-center justify-center pointer-events-none select-none">
                    <div className="absolute h-16 w-16 rounded-full border border-dashed border-slate-200 flex items-center justify-center">
                      <span className="text-[5px] text-slate-400 font-bold uppercase tracking-widest [writing-mode:vertical-rl] opacity-40">
                        Self Driving Cars
                      </span>
                    </div>
                    <span className="relative font-serif text-xl font-black text-blue-900/20 italic -rotate-90 translate-x-0.5">
                      valam
                    </span>
                  </div>

                  {/* Embedded card next arrow circular handler */}
                  <div className="absolute bottom-4 right-3 z-20">
                    <button className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-100 bg-white text-slate-800 shadow-[0_3px_8px_rgba(0,0,0,0.06)] transition hover:bg-slate-50">
                      <ChevronRight className="h-4 w-4 stroke-[2.5]" />
                    </button>
                  </div>

                </div>

              </div>
            ))}
          </div>

          {/* Global Right Navigation Button */}
          <div className="absolute -right-2 z-30 bg-[#F5F7FC] p-1 rounded-full">
            <button 
              onClick={() => handleScroll("right")}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white shadow-sm transition hover:bg-slate-50 active:scale-95"
            >
              <ChevronRight className="h-5 w-5 text-slate-700 stroke-[2.5]" />
            </button>
          </div>

        </div>

        {/* BOTTOM RUNNING DOTS ACTIVE NAVIGATION INDICATOR */}
        <div className="mt-4 flex justify-center items-center gap-1.5">
          <span className="h-2 w-5 rounded-full bg-blue-500 transition-all"></span>
          <span className="h-2 w-2 rounded-full bg-blue-200 transition-all"></span>
          <span className="h-2 w-2 rounded-full bg-blue-200 transition-all"></span>
        </div>

      </div>
    </section>
  );
}