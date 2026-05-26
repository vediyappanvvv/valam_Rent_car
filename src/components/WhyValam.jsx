import { ShieldCheck, Car, Home, CircleDollarSign } from "lucide-react";
import { whyValam } from "../data/content";

const iconMap = {
  flexibility: ShieldCheck,
  maintained: Car,
  delivery: Home,
  transparency: CircleDollarSign,
};

export default function WhyValam() {
  return (
    <section className="bg-white py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* SECTION HEADER */}
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Why Valam?</h2>
        </div>

        {/* HORIZONTAL CARDS GRID CONTAINER */}
        <div className="grid gap-4 grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
          {whyValam.map((item) => {
            const Icon = iconMap[item.icon];
            return (
              <article
                key={item.title}
                className="flex items-center gap-4 rounded-2xl bg-[#F0F4FA]/60 p-5 border border-slate-100/50 transition duration-200 hover:shadow-sm"
              >
                {/* ICON CONTAINER WITH TOP-LEFT BLUR ACCENT */}
                <div className="relative flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-[#DCE9F6] text-[#0E2B78] overflow-hidden">
                  
                  {/* Soft Blue Glowing Radial Blur Background Dot */}
                  <div className="absolute -top-3 -left-3 h-8 w-8 rounded-full bg-[#42A5F5] opacity-50 blur-md pointer-events-none"></div>
                  
                  {/* Main Outline Icon */}
                  <Icon className="relative z-10 h-7 w-7 stroke-[1.8]" />
                </div>

                {/* TEXT CONTENT BLOCK */}
                <div className="flex flex-col">
                  <h3 className="text-[15px] font-bold text-slate-900 leading-tight">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-[11px] font-medium leading-normal text-slate-500 max-w-[95%]">
                    {item.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>

      </div>
    </section>
  );
}