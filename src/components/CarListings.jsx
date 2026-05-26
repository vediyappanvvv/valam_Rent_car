import { Star, Bookmark, MapPin, Gauge, Users, Wind, Fuel } from "lucide-react";
import { cars } from "../data/content";
import Button from "./Button";
import SectionHeader from "./SectionHeader";

export default function CarListings() {
  return (
    <section id="cars" className="bg-white py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader title="Ready to drive cars" actionLabel="View all →" />

        {/* Grid Container */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {cars.map((car) => (
            <article
              key={car.id}
              className="overflow-hidden rounded-[2.5rem] bg-[#eef4fc] p-3 shadow-sm transition hover:shadow-md flex flex-col justify-between"
            >
              {/* Top Image Canvas Container */}
              <div className="relative h-56 w-full rounded-[2rem] bg-[#eef4fc] px-4 pt-4 flex items-center justify-center overflow-hidden">
                
                {/* Top Badges Overlay Row */}
                <div className="absolute top-4 left-4 right-4 z-10 flex items-center justify-between">
                  <div className="flex gap-2">
                    {/* Rating Badge */}
                    <div className="flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-xs font-bold text-slate-800 shadow-sm">
                      <Star className="h-3.5 w-3.5 fill-orange-500 text-orange-500" />
                      <span>{car.rating}</span>
                    </div>
                    {/* Availability Date Badge */}
                    {car.availableFrom && (
                      <div className="rounded-full bg-white px-3 py-1.5 text-xs font-bold text-slate-800 shadow-sm">
                        Available from {car.availableFrom}
                      </div>
                    )}
                  </div>

                  {/* Bookmark Right Pin */}
                  <button className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-slate-700 shadow-sm transition hover:text-slate-900">
                    <Bookmark className="h-4 w-4" />
                  </button>
                </div>

                {/* Vertical Text Brand Watermark Background */}
                <div className="absolute bottom-4 left-4 select-none text-4xl font-black uppercase tracking-wider text-blue-300/40 [writing-mode:vertical-lr] rotate-180">
                  {car.brandKeyword || car.name.split(" ")[1] || car.name}
                </div>

                {/* Main Vehicle Render Asset */}
                <img
                  src={car.image}
                  alt={car.name}
                  className="h-40 w-auto object-contain z-10 drop-shadow-lg"
                  loading="lazy"
                />
              </div>

              {/* Bottom Information Wrapper Card */}
              <div className="rounded-[2rem] bg-[#e4ecf8] p-5 mt-2 flex flex-col justify-between flex-grow">
                
                {/* Row 1: Title & Price */}
                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-xl font-bold text-slate-900 tracking-tight">{car.name}</h3>
                  <div className="text-right flex items-baseline gap-1 shrink-0">
                    <span className="text-xl font-black text-slate-900">₹{car.price}</span>
                    <span className="text-xs font-medium text-slate-500">per day</span>
                  </div>
                </div>

                {/* Row 2: Location Pinned Left */}
                <div className="mt-1.5 flex items-center gap-1 text-sm font-medium text-slate-600">
                  <MapPin className="h-4 w-4 text-slate-800 fill-slate-800" />
                  <span>{car.location}</span>
                </div>

                {/* Row 3: Features (Left) & Button (Right) */}
                <div className="mt-5 flex items-center justify-between gap-4">
                  
                  {/* Left Side: Inline Features Group */}
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-semibold text-slate-600 max-w-[60%]">
                    <span className="flex items-center gap-1">
                      <Gauge className="h-3.5 w-3.5 text-slate-500" />
                      {car.transmission}
                    </span>
                    <span className="flex items-center gap-1">
                      <Users className="h-3.5 w-3.5 text-slate-500" />
                      {car.seats} Seats
                    </span>
                    <span className="flex items-center gap-1">
                      <Wind className="h-3.5 w-3.5 text-slate-500" />
                      {car.hasAc ? "AC" : "Non-AC"}
                    </span>
                    <span className="flex items-center gap-1">
                      <Fuel className="h-3.5 w-3.5 text-slate-500" />
                      {car.fuel}
                    </span>
                  </div>

                  {/* Right Side: Action CTA Button */}
                  <div className="shrink-0">
                    <Button 
                      variant={car.isSoldOut ? "dark" : "primary"} 
                      className={`px-7 py-3 rounded-full text-sm font-bold tracking-wide transition shadow-sm ${
                        car.isSoldOut 
                          ? "bg-[#222222] text-white hover:bg-black" 
                          : "bg-[#222222] text-white hover:bg-black"
                      }`}
                      disabled={car.isSoldOut}
                    >
                      {car.isSoldOut ? "Sold Out" : "Book Now"}
                    </Button>
                  </div>

                </div>

              </div>
            </article>
          ))}
        </div>

        {/* Carousel Pagination UI Dots Indicator */}
        <div className="mt-8 flex justify-center items-center gap-1.5">
          <span className="h-2.5 w-6 rounded-full bg-blue-500 transition-all"></span>
          <span className="h-2.5 w-2.5 rounded-full bg-blue-200 transition-all"></span>
          <span className="h-2.5 w-2.5 rounded-full bg-blue-200 transition-all"></span>
        </div>
      </div>
    </section>
  );
}