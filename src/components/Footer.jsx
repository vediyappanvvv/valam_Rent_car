const links = ["Home", "FAQs", "Safety", "Blog", "Contact Us"];

export default function Footer() {
  return (
    <footer id="contact" className="bg-[#0D2357] text-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        
        <div className="flex flex-col items-center justify-between gap-8 md:flex-row">
          
          {/* BRAND ASSET WRAPPER */}
          <div className="flex flex-col items-center md:items-start">
            <div className="flex items-baseline gap-1">
              <span className="text-3xl font-black tracking-tighter text-white font-serif italic">Valam</span>
              <div className="h-2 w-2 rounded-full bg-blue-400" />
            </div>
            <p className="mt-1 text-[8px] font-bold uppercase tracking-[0.3em] text-slate-300">
              Self Driving Cars
            </p>
          </div>

          {/* CENTER HORIZONTAL QUICK LINKS ROW */}
          <nav>
            <ul className="flex flex-wrap items-center justify-center gap-x-10 gap-y-3">
              {links.map((link) => (
                <li key={link}>
                  <a href={`#${link.toLowerCase()}`} className="text-xs font-medium text-slate-200 transition hover:text-white">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* SOCIAL MEDIA PILL CONTAINER (FIXED WITH INLINE SVGs) */}
          <div className="flex items-center gap-4 rounded-full bg-white/95 px-5 py-2.5 shadow-sm backdrop-blur-sm text-blue-600">
            {/* YouTube */}
            <a href="#" aria-label="Youtube Channel" className="transition hover:text-blue-800">
              <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
              </svg>
            </a>
            
            {/* Facebook */}
            <a href="#" aria-label="Facebook Page" className="transition hover:text-blue-800">
              <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
              </svg>
            </a>
            
            {/* Instagram */}
            <a href="#" aria-label="Instagram Profile" className="transition hover:text-blue-800">
              <svg className="h-4 w-4 fill-none stroke-current stroke-2" viewBox="0 0 24 24">
                <rect x="2" y="2" w="20" h="20" rx="5" ry="5"></rect>
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
              </svg>
            </a>
            
            {/* LinkedIn */}
            <a href="#" aria-label="LinkedIn Company" className="transition hover:text-blue-800">
              <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
              </svg>
            </a>
            
            {/* Twitter / X */}
            <a href="#" aria-label="Twitter Profile" className="transition hover:text-blue-800">
              <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
              </svg>
            </a>
          </div>

        </div>

        {/* BOTTOM METADATA LEGAL SECTION BAR */}
        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-[10px] font-semibold text-slate-400 sm:flex-row">
          <div className="flex items-center gap-2">
            <a href="#" className="hover:text-white transition">Privacy</a>
            <span className="text-white/20">|</span>
            <a href="#" className="hover:text-white transition">Terms & Conditions</a>
          </div>
          <p className="tracking-wide">©2026 Valam</p>
        </div>

      </div>
    </footer>
  );
}