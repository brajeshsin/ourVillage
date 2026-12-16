import { ArrowRight } from "lucide-react";
import { photos } from "./siteData";

export function ShareStory({ hi }) {
  return (
    <>
      {/* 11 SHARE YOUR STORY */}
      <section className="bg-white px-5 py-20">
        <div className="mx-auto max-w-[1180px] overflow-hidden rounded-3xl bg-[#f3eddf]">
          <div className="grid md:grid-cols-2">
            <div className="p-8 md:p-12 lg:p-16">
              <span className="text-[10px] font-bold tracking-[3px] text-[#a57928]">10 — ONE VILLAGE, ONE FAMILY</span>
              <h2 className="mt-5 font-heading text-3xl font-bold leading-tight text-forest md:text-4xl">
                {hi ? "मेरा गाँव, मेरी पहचान।" : "Mera Gaon, Meri Pehchaan."}
              </h2>
              <p className="mt-5 text-sm leading-8 text-[#66736a]">
                {hi ? "क्या आपके पास किशुनीखेड़ा की कोई तस्वीर, याद या कहानी है? इसे हमारे साथ साझा करें और गाँव की डिजिटल पहचान बनाने में योगदान दें।" : "Have a photograph, a memory or a story about Kishuni Khera? Share it with us and help build our village's digital identity."}
              </p>
              <a href="mailto:hello@kishunikhera.in?subject=Kishunikhera%20website" className="mt-7 inline-flex items-center gap-3 rounded-full bg-[#dca943] px-7 py-4 text-xs font-bold text-[#18271f] transition hover:bg-forest hover:text-white">
                {hi ? "अपनी कहानी साझा करें" : "Share Your Story"} <ArrowRight size={16} />
              </a>
            </div>
            <div className="relative min-h-[280px]">
              <img src={photos.fields} alt="Open green countryside" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-r from-[#f3eddf]/20 to-transparent" />
            </div>
          </div>
        </div>
      </section>

    </>
  );
}