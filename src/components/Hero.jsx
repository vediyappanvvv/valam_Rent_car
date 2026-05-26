import { useEffect, useState } from "react";
import PromoOffers from "./PromoOffers";

import {
  CheckCircle2,
  MapPin,
  CalendarDays,
  Search,
} from "lucide-react";

import Header from "./Header";

const cars = [
  "/cars/image_1.png",
  "/cars/image_2.png",
  "/cars/image_3.png",
];

const heroFeatures = [
  "Book with flexibility",
  "Price transparency",
  "Extend or return anytime",
  "Doorstep delivery in 2 days",
];

export default function Hero() {
  const [currentCar, setCurrentCar] = useState(0);

  // AUTO SLIDER
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentCar((prev) => (prev + 1) % cars.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <>
      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-[#0E2B78] pb-32">

        {/* BACKGROUND GRID */}
        <div className="absolute inset-0 overflow-hidden">

          {/* GRID */}
          <div className="absolute inset-0 rotate-12 opacity-20">
            <div className="h-[140%] w-[140%] bg-[linear-gradient(to_right,#ffffff20_1px,transparent_1px),linear-gradient(to_bottom,#ffffff20_1px,transparent_1px)] bg-[size:90px_90px]" />
          </div>

          {/* BLUE GLOW */}
          <div className="absolute right-0 top-0 h-[700px] w-[700px] rounded-full bg-blue-500/20 blur-3xl" />

        </div>

        {/* HEADER */}
        <Header />

        {/* MAIN CONTENT */}
        <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center px-6 pt-40 lg:grid-cols-2">

          {/* LEFT SIDE */}
          <div>

            <h1 className="max-w-xl text-[50px] font-bold leading-[80px] text-white">
              Rent the Perfect Car for Every Journey!
            </h1>

            <p className="mt-2 max-w-lg text-lg leading-8 text-white/80">
              We open the door for you to explore the world in comfort and style.
              Being your trusted travel partner,
            </p>

            {/* FEATURES */}
            <div className="mt-10 grid grid-cols-2 gap-y-6">

              {heroFeatures.map((feature, index) => (
                <div
                  key={index}
                  className="flex items-center gap-3"
                >
                  <CheckCircle2 className="h-5 w-5 text-orange-400" />

                  <span className="text-lg text-white">
                    {feature}
                  </span>
                </div>
              ))}
            </div>

            {/* BUTTON */}
            <button className="mt-12 rounded-full border border-orange-400 px-8 py-4 text-lg text-white transition hover:bg-orange-400">
              Find a Car
            </button>
          </div>

          {/* RIGHT SIDE */}
          <div className="relative flex justify-center">

            {/* CAR IMAGE */}
            <img
              src={cars[currentCar]}
              alt="car"
              className="relative z-10 w-full max-w-3xl object-contain transition-all duration-700"
            />

            {/* DOTS */}
            <div className="absolute bottom-0 right-10 flex items-center gap-2 rounded-full border border-white/40 bg-white/10 px-2 py-1 backdrop-blur-md">

              {cars.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentCar(index)}
                  className={`h-2.5 w-2.5 rounded-full transition-all duration-300 ${currentCar === index
                      ? "bg-white"
                      : "bg-white/40"
                    }`}
                />
              ))}

            </div>
          </div>
        </div>
      </section>

      {/* SEARCH BOX CENTER OVERLAP */}
      <div className="relative z-30 mx-auto -mt-10 w-[92%] max-w-6xl lg:-mt-16">

        <div className="flex flex-col gap-5 rounded-[30px] bg-[#F3F3F3] px-5 py-6 shadow-2xl sm:px-8 md:flex-row md:flex-wrap md:items-center md:justify-between lg:rounded-full lg:px-10 lg:py-7">

          {/* CITY */}
          <div className="flex items-center gap-4">

            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#173B9D] text-white">
              <MapPin size={18} />
            </div>

            <div>
              <p className="text-base font-semibold text-black lg:text-lg">
                City
              </p>

              <p className="text-sm text-gray-500 lg:text-base">
                Coimbatore, Tamilnadu
              </p>
            </div>
          </div>

          {/* START DATE */}
          <div className="flex items-center gap-4">

            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#173B9D] text-white">
              <CalendarDays size={18} />
            </div>

            <div>
              <p className="text-base font-semibold text-black lg:text-lg">
                Starting Date
              </p>

              <input
                type="date"
                className="bg-transparent text-sm outline-none lg:text-base"
              />
            </div>
          </div>

          {/* END DATE */}
          <div className="flex items-center gap-4">

            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#173B9D] text-white">
              <CalendarDays size={18} />
            </div>

            <div>
              <p className="text-base font-semibold text-black lg:text-lg">
                End Date
              </p>

              <input
                type="date"
                className="bg-transparent text-sm outline-none lg:text-base"
              />
            </div>
          </div>

          {/* SEARCH BUTTON */}
          <button className="flex w-full items-center justify-center gap-3 rounded-full bg-[#173B9D] px-8 py-4 text-base text-white transition hover:bg-[#0E2B78] md:w-auto lg:px-8 lg:py-5 lg:text-lg">
            <Search size={20} />
            Search
          </button>

        </div>

        {/* DURATION */}
        <p className="mt-4 text-center text-xs text-gray-500 sm:text-sm">
          Duration: 1 day , 14 hrs
        </p>
      </div>

      {/* PROMO OFFERS */}
      <PromoOffers />
    </>
  );
}