import { ArrowRight } from "lucide-react";

export function Footer() {
  return (
    <>
      {/* FOOTER */}
      <footer id="contact" className="bg-[#08291d] px-5 pb-7 pt-16 text-white">
        <div className="mx-auto grid max-w-[1180px] grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-3">
              <span className="text-3xl">🌳</span>
              <span className="font-heading text-2xl font-bold">Kishuni Khera</span>
            </div>
            <p className="mt-5 text-sm leading-7 text-white/60">Dhankoli, Unnao<br />Uttar Pradesh, India</p>
            <p className="mt-5 font-heading text-sm italic text-[#efc66e]">Rooted in Tradition.<br />Connected to the World.</p>
          </div>
          <div>
            <h4 className="mb-5 font-bold text-[#efc66e]">Explore</h4>
            <div className="space-y-3 text-sm text-white/60">
              <a className="block hover:text-white" href="#home">Home</a>
              <a className="block hover:text-white" href="#about">About Village</a>
              <a className="block hover:text-white" href="#life">Village Life</a>
              <a className="block hover:text-white" href="#places">Nearby Places</a>
            </div>
          </div>
          <div>
            <h4 className="mb-5 font-bold text-[#efc66e]">Discover</h4>
            <div className="space-y-3 text-sm text-white/60">
              <a className="block hover:text-white" href="#culture">Culture</a>
              <a className="block hover:text-white" href="#gallery">Gallery</a>
              <a className="block hover:text-white" href="#history">Our Story</a>
              <a className="block hover:text-white" href="#development">Development</a>
            </div>
          </div>
          <div>
            <h4 className="mb-5 font-bold text-[#efc66e]">Get in touch</h4>
            <p className="text-sm leading-7 text-white/60">Have something to contribute?</p>
            <a href="mailto:hello@kishunikhera.in" className="mt-3 block break-all text-sm text-white hover:text-[#efc66e]">hello@kishunikhera.in</a>
            <a href="https://maps.app.goo.gl/Kr4hoCDX6Rpm1nn59" target="_blank" rel="noreferrer" className="mt-4 inline-flex items-center gap-2 text-xs text-[#efc66e]">Our location <ArrowRight size={14} /></a>
          </div>
        </div>

        <div className="mx-auto mt-14 max-w-[1180px] border-t border-white/15 pt-6 text-center text-[10px] leading-6 text-white/40">
          © 2026 Kishuni Khera, Dhankoli, Unnao. Proud Village, Proud People.
          <br />
          A community website concept. Information is being collected and verified.
        </div>
      </footer>
    </>
  );
}