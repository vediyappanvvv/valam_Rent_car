export default function MiddleCTA() {
  return (
    <section className="bg-slate-50 py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-6 grid-cols-1 lg:grid-cols-12 items-stretch">

          {/* LEFT CARD: Let's Travel Together */}
          <div className="lg:col-span-4 rounded-[2rem] bg-[#F5F7FC] p-8 flex flex-col justify-between border border-slate-100">
            <div>
              <h2 className="text-2xl font-black text-[#0E2B78] leading-tight tracking-tight uppercase">
                Let's Travel<br />Together!
              </h2>
              <p className="mt-4 text-xs font-semibold leading-relaxed text-slate-500 max-w-[90%]">
                With Valam, every mile turns into a personal adventure on the road.
              </p>
            </div>

            <div className="mt-8">
              <button className="rounded-full bg-[#0E2B78] px-6 py-3 text-xs font-bold text-white shadow-sm transition hover:bg-opacity-90 active:scale-95">
                Book Us For Safety Ride
              </button>
            </div>
          </div>

          {/* RIGHT CARD: Blue Outline & Middle Horizontal Line Container */}
          <div className="relative lg:col-span-8 rounded-[2rem] bg-[#F5F7FC] border border-[#4C75F2] flex flex-col justify-between p-8 min-h-[260px] md:flex-row md:items-center">

            {/* Left aligned promotional description block */}
            <div className="relative z-10 flex flex-col justify-between h-full w-full md:max-w-[52%]">
              <div>
                {/* Header Tagline */}
                <div className="flex items-center gap-1.5 text-xs font-bold text-slate-600 mb-3">
                  {/* THE BOLD LOGO IMAGE ASSET */}
                  <img
                    src="/images/bold.png"
                    alt="Valam Shield Icon"
                    className="h-4 w-auto object-contain shrink-0"
                  />
                  <span>Ride safe with Valam</span>
                </div>

                <h3 className="text-base font-bold text-slate-800 leading-snug tracking-tight">
                  Drive into Deals & Enjoy Exclusive Discounts – Limited Time Offer
                </h3>

                {/* THE BLUE DIVIDER LINE GOES HERE */}
                <div className="my-4 w-full border-t border-[#4C75F2]/60" />

                {/* Offer value banner block */}
                <div className="flex items-center gap-2 text-[#0E2B78] font-extrabold text-xl">
                  <svg
                    className="h-5 w-5 fill-current"
                    viewBox="0 0 24 24"
                  >
                    <path d="M12 2l2.4 7.2h7.6l-6.2 4.5 2.4 7.2-6.2-4.5-6.2 4.5 2.4-7.2-6.2-4.5h7.6L12 2zm1.7 13c0-0.9-0.8-1.7-1.7-1.7s-1.7 0.8-1.7 1.7 0.8 1.7 1.7 1.7 1.7-0.8 1.7-1.7zm1.7-3c0-0.9-0.8-1.7-1.7-1.7s-1.7 0.8-1.7 1.7 0.8 1.7 1.7 1.7 1.7-0.8 1.7-1.7z" />
                  </svg>
                  <span>Get 15% To 20% OFF</span>
                </div>
              </div>

              <div className="mt-6 md:mt-8">
                <button className="rounded-full bg-[#0E2B78] px-6 py-3 text-xs font-bold text-white shadow-sm transition hover:bg-opacity-90 active:scale-95">
                  To Know More Offers
                </button>
              </div>
            </div>

            {/* Right clean car image layout without background patterns */}
            <div className="relative z-10 mt-6 md:mt-0 md:absolute md:-right-4 md:bottom-2 md:top-2 w-full md:w-[46%] flex items-center justify-center">
              <img
                src="cars/image22.png"
                alt="Silver Mahindra XUV700 SUV rental package"
                className="w-full max-h-[190px] md:max-h-[90%] object-contain filter drop-shadow-[0_12px_20px_rgba(0,0,0,0.12)]"
              />
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}