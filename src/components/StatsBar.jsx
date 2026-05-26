import { Star } from "lucide-react";
import { stats } from "../data/content";

export default function StatsBar() {
  return (
    <section className="bg-white py-8 w-full">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Dynamic Title Header Label */}
        <h3 className="text-base font-semibold text-slate-800 mb-4 px-2">
          Coimbatore Car Rental: Real Time Information
        </h3>

        {/* Beautiful Pill Shape Stats Container Box */}
        <div className="rounded-[2rem] bg-[#F5F7FC] p-6 sm:p-8 flex flex-col gap-6 md:flex-row md:items-center md:justify-between shadow-sm">
          {stats.map((stat, index) => (
            <div 
              key={index} 
              className={`flex items-center gap-4 flex-1 justify-start md:justify-center ${
                index !== stats.length - 1 ? "md:border-r md:border-slate-300/60 pr-4" : ""
              }`}
            >
              {/* Isolated Circular Backdrop Icon Wrapper */}
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-white shadow-sm text-[#0E2B78]">
                {stat.iconType === "price" && (
                  <svg className="h-6 w-6 stroke-[1.8]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M21 11.5a8.38 8.38 0 01-.9 3.8 8.5 8.5 0 11-7.6-11.4 8.38 8.38 0 013.8.9L21 11.5z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 7v10M9 10h5.5a2.5 2.5 0 110 5H9" />
                  </svg>
                )}
                {stat.iconType === "car" && (
                  <svg className="h-6 w-6 stroke-[1.8]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 10V7a2 2 0 012-2h10a2 2 0 012 2v3m2 4v4a1 1 0 01-1 1H4a1 1 0 01-1-1v-4a3 3 0 013-3h12a3 3 0 013 3zM7 17h.01M17 17h.01" />
                  </svg>
                )}
                {stat.iconType === "cheapest" && (
                  <svg className="h-6 w-6 stroke-[1.8]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                )}
                {stat.iconType === "rating" && (
                  <svg className="h-6 w-6 stroke-[1.8]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                  </svg>
                )}
              </div>

              {/* Text Values Element Layout Stack */}
              <div className="flex flex-col">
                <div className="flex items-center gap-2">
                  <span className="text-xl font-extrabold text-slate-900 tracking-tight">
                    {stat.value}
                  </span>
                  
                  {/* Inline Stars mapping block (Specifically handles rating card row) */}
                  {stat.stars && (
                    <div className="flex items-center gap-0.5 text-orange-500 fill-orange-500">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="h-3.5 w-3.5 fill-current" />
                      ))}
                    </div>
                  )}
                </div>
                <span className="text-xs font-semibold text-slate-400 mt-0.5">
                  {stat.label}
                </span>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}