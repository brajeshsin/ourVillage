import { ArrowRight, MapPin, Compass } from "lucide-react";
import { SectionHeading } from "./SectionHeading";
import { photos } from "./siteData";

export function Location({ hi }) {
  return (
    <>
      {/* 10 LOCATION */}
      <section id="location" className="px-5 py-24 md:py-28">
        <div className="mx-auto grid max-w-[1180px] gap-10 md:grid-cols-2 md:items-center">
          <div>
            <SectionHeading number="09" eyebrow={hi ? "हम तक पहुँचें" : "Find your way"} title={hi ? "हर रास्ता घर की ओर।" : "Every road leads home."} subtitle={hi ? "किशुनीखेड़ा, धन्कौली, उन्नाव, उत्तर प्रदेश, भारत।" : "Kishuni Khera, Dhankoli, Unnao, Uttar Pradesh, India."} />
            <div className="space-y-4 text-sm text-[#66736a]">
              <p className="flex items-center gap-3"><MapPin size={18} className="text-[#a57928]" /> Dhankoli, Unnao, Uttar Pradesh</p>
              <p className="flex items-center gap-3"><Compass size={18} className="text-[#a57928]" /> 26.197363° N, 80.706356° E</p>
            </div>
            <a href="https://maps.app.goo.gl/Kr4hoCDX6Rpm1nn59" target="_blank" rel="noreferrer" className="mt-8 inline-flex items-center gap-3 rounded-full bg-forest px-7 py-4 text-xs font-bold text-white transition hover:bg-[#b78a36]">
              {hi ? "Google Maps पर देखें" : "Open Google Maps"} <ArrowRight size={16} />
            </a>
          </div>
          <a href="https://maps.app.goo.gl/Kr4hoCDX6Rpm1nn59" target="_blank" rel="noreferrer" className="group relative block overflow-hidden rounded-2xl bg-[#e8e4d7]">
            <img src={photos.nature} alt="Countryside near Kishuni Khera" loading="lazy" className="h-[330px] w-full object-cover transition duration-500 group-hover:scale-105 md:h-[410px]" />
            <div className="absolute inset-0 flex items-center justify-center bg-forest/25">
              <span className="rounded-full bg-white px-6 py-4 text-xs font-bold text-forest shadow-xl"><MapPin className="mr-2 inline" size={16} /> View location</span>
            </div>
          </a>
        </div>
      </section>

    </>
  );
}