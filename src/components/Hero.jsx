import { ArrowRight, ArrowDown, MapPin, Camera } from "lucide-react";

export function Hero({ hi }) {
  return (
    <>
      {/* 01 HERO */}
      <section id="home" className="relative flex min-h-[650px] items-center bg-forest md:min-h-[740px]">
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: 'url("/images/kishunikhera-road-01.jpeg")' }} />
        <div className="absolute inset-0 bg-gradient-to-r from-[#08291d]/90 via-[#08291d]/55 to-[#08291d]/10" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#08291d]/50 via-transparent to-transparent" />

        <div className="relative z-10 mx-auto w-full max-w-[1240px] px-6 py-28 md:px-10">
          <div className="max-w-3xl">
            <span className="flex items-center gap-3 text-[11px] font-bold uppercase tracking-[3px] text-[#efc66e]">
              <span className="h-px w-10 bg-[#efc66e]" />
              {hi ? "एक गाँव, हज़ारों यादें" : "A village. A thousand memories."}
            </span>
            <h1 className="mt-8 font-heading text-[2.55rem] font-bold leading-[1.1] text-white sm:text-6xl md:text-8xl">
              {hi ? <>स्वागत है<br /><span className="text-[#efc66e]">किशुनीखेड़ा में</span></> : <>Welcome to<br /><span className="text-[#efc66e]">Kishuni Khera</span></>}
            </h1>
            <p className="mt-5 font-heading text-xl italic text-white/90 md:text-2xl">
              {hi ? "धन्कौली, उन्नाव" : "Dhankoli, Unnao"}
            </p>
            <p className="mt-6 max-w-xl text-sm leading-8 text-white/80 md:text-base">
              {hi ? "परंपराओं से जुड़ा, अपनी मिट्टी की खुशबू और लोगों के अपनापन से भरा हमारा गाँव।" : "Rooted in Tradition. Connected to the World. A place where stories are shared and every path leads back home."}
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <a href="#about" className="inline-flex items-center gap-3 rounded-full bg-[#dca943] px-7 py-4 text-xs font-bold text-[#18271f] transition hover:bg-white">
                {hi ? "हमारे गाँव को जानें" : "Explore Our Village"} <ArrowRight size={16} />
              </a>
              <a href="#gallery" className="inline-flex items-center gap-3 rounded-full border border-white/60 bg-white/10 px-7 py-4 text-xs font-semibold text-white backdrop-blur transition hover:bg-white hover:text-forest">
                {hi ? "गैलरी देखें" : "View Gallery"} <Camera size={16} />
              </a>
            </div>
          </div>
        </div>

        <div className="absolute bottom-8 left-0 right-0 z-10 mx-auto flex max-w-[1240px] items-center justify-between px-6 text-[10px] text-white md:px-10">
          <span className="flex items-center gap-2"><MapPin size={15} className="text-[#efc66e]" /> Kishuni Khera, Dhankoli, Unnao</span>
          <a href="#about" className="hidden items-center gap-2 tracking-[2px] sm:flex">SCROLL TO DISCOVER <ArrowDown size={14} /></a>
        </div>
      </section>

    </>
  );
}