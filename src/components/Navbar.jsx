import { Menu, X } from "lucide-react";

export function Navbar({ hi, menuOpen, setMenuOpen, setLanguage }) {
  const navItems = [
    ["Home", "होम", "#home"],
    ["About", "परिचय", "#about"],
    ["Places", "जगहें", "#places"],
    ["Culture", "संस्कृति", "#culture"],
    ["Gallery", "गैलरी", "#gallery"],
    ["Contribute", "साझा करें", "#contribute"],
    ["Contact", "संपर्क", "#contact"],
  ];

  return (
    <>
      {/* NAVBAR */}
      <header className="fixed left-0 right-0 top-0 z-50 border-b border-[#e9e1d2] bg-[#fffdf8]/95 backdrop-blur-lg">
        <div className="mx-auto flex h-[76px] max-w-[1240px] items-center justify-between px-5 md:h-[84px] md:px-8">
          <a href="#home" className="flex min-w-0 items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-full bg-[#e8f0e6] text-2xl">🌳</span>
            <span className="min-w-0">
              <strong className="navbar-brand-name block truncate font-heading text-xl text-forest-dark">Kishuni Khera</strong>
              <small className="navbar-brand-address block max-w-full truncate text-[10px] tracking-[2px] text-stone-500">DHANKOLI · UNNAO, 209863 (Uttar Pradesh)</small>
            </span>
          </a>

          <nav className="hidden items-center gap-6 lg:flex">
            {navItems.map(([en, hindi, href]) => (
              <a key={href} href={href} className="text-[12px] font-semibold text-stone-700 transition hover:text-[#a57928]">
                {hi ? hindi : en}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <div className="navbar-language flex shrink-0 rounded-full border border-[#e9e1d2] bg-white p-1">
              <button onClick={() => setLanguage("HI")} className={`rounded-full px-3 py-2 text-[10px] font-bold ${hi ? "bg-forest text-white" : "text-stone-600"}`}>हिंदी</button>
              <button onClick={() => setLanguage("EN")} className={`rounded-full px-3 py-2 text-[10px] font-bold ${!hi ? "bg-forest text-white" : "text-stone-600"}`}>EN</button>
            </div>
            <a href="#location" className="hidden rounded-full bg-forest px-5 py-3 text-xs font-bold text-white transition hover:bg-forest-dark sm:block">
              {hi ? "लोकेशन देखें" : "Find Us"}
            </a>
            <button onClick={() => setMenuOpen(!menuOpen)} className="text-forest lg:hidden" aria-label="Toggle menu">
              {menuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <nav className="absolute left-0 top-full flex w-full flex-col gap-4 border-b border-[#e9e1d2] bg-[#fffdf8] p-6 shadow-xl lg:hidden">
            {navItems.map(([en, hindi, href]) => (
              <a key={href} href={href} onClick={() => setMenuOpen(false)} className="text-sm font-semibold text-forest">
                {hi ? hindi : en}
              </a>
            ))}
          </nav>
        )}
      </header>

    </>
  );
}