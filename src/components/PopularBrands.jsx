import { brands } from "../data/content";

export default function PopularBrands() {
  return (
    <section className="bg-white py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* SECTION HEADER */}
        <div className="mb-8">
          <h2 className="text-xl font-bold text-slate-900 tracking-tight">
            Popular brands
          </h2>
        </div>

        {/* LOGO GRID WINDOW WRAPPER */}
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 md:grid-cols-4 lg:grid-cols-8">
          {brands.map((brand) => (
            <div
              key={brand.name}
              className="flex flex-col items-center justify-center rounded-2xl border border-slate-200/80 bg-white p-4 transition-all duration-200 hover:border-blue-400 hover:shadow-sm"
            >
              {/* BRAND IMAGE LOGO */}
              <div className="flex h-12 w-full items-center justify-center">
                <img
                  src={brand.logoSrc}
                  alt={`${brand.name} rental cars logo`}
                  className="h-full w-auto max-w-[85%] object-contain filter contrast-[1.05]"
                />
              </div>
              
              {/* BRAND TEXT LABEL */}
              <span className="mt-3 text-xs font-bold text-slate-700 tracking-wide">
                {brand.name}
              </span>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}