import { ArrowRight, MapPin, Heart, Camera, Landmark } from "lucide-react";
import { SectionHeading } from "./SectionHeading";

export function About({ hi }) {
  return (
    <>
      {/* 02 ABOUT */}
      <section id="about" className="px-5 py-24 md:py-32">
        <div className="mx-auto max-w-[1180px]">
          <SectionHeading number="01" eyebrow={hi ? "हमारी जड़ें, हमारा गौरव" : "Our roots, our pride"} title={hi ? "एक छोटा सा गाँव, बड़ा सा दिल।" : "A little place with a big heart."} subtitle={hi ? "हमारे गाँव की पहचान, हमारी मिट्टी और हमारे लोग।" : "A place shaped by familiar lanes, green fields, shared celebrations and the warmth of its people."} />
          <div className="grid items-center gap-12 md:grid-cols-2">
            <div>
              {/* <img src={photos.village} alt="Rural countryside" className="h-[350px] w-full rounded-2xl object-cover shadow-xl md:h-[440px]" /> */}
              <img src="/images/kishunikhera-road-03.jpeg" alt="Rural countryside" className="h-[350px] w-full rounded-2xl object-cover shadow-xl md:h-[440px]" />

            </div>
            <div>
              <span className="text-xs font-bold tracking-[2px] text-[#a57928]">KISHUNIKHERA · UTTAR PRADESH</span>
              <h3 className="mt-5 font-heading text-3xl font-bold leading-tight text-forest md:text-4xl">
                {hi ? "अपनी मिट्टी से जुड़ी एक पहचान।" : "A place we proudly call home."}
              </h3>
              <p className="mt-6 text-sm leading-8 text-[#66736a]">
                {hi ? "किशुनीखेड़ा, धन्कौली, उन्नाव, उत्तर प्रदेश में हमारा अपना गाँव है। इसकी पहचान यहाँ की गलियों, खेतों, त्योहारों और लोगों के अपनापन से है। यह डिजिटल मंच हमारे गाँव की कहानी, संस्कृति और यादों को दुनिया तक पहुँचाने की एक कोशिश है।" : "Kishuni Khera is our home in Dhankoli, Unnao, Uttar Pradesh. This digital space is an effort to share our village's identity, stories, culture and memories with the world."}
              </p>
              <a href="#life" className="mt-7 inline-flex items-center gap-3 text-sm font-bold text-[#946719] hover:gap-5 transition-all">
                {hi ? "गाँव के जीवन को जानें" : "Discover village life"} <ArrowRight size={16} />
              </a>
              <div className="mt-9 grid grid-cols-2 gap-4 border-t border-[#e9e1d2] pt-7">
                <div><p className="font-heading text-3xl font-bold text-forest">26.197°</p><p className="mt-1 text-[10px] tracking-wider text-stone-500">LATITUDE</p></div>
                <div><p className="font-heading text-3xl font-bold text-forest">80.706°</p><p className="mt-1 text-[10px] tracking-wider text-stone-500">LONGITUDE</p></div>
              </div>
            </div>
          </div>

          <div className="mt-20 grid grid-cols-1 gap-4 min-[360px]:grid-cols-2 md:grid-cols-4">
            {[
              [Landmark, "01", hi ? "हमारा गाँव" : "Our Village"],
              [Camera, "∞", hi ? "अनगिनत यादें" : "Memories"],
              [Heart, "♥", hi ? "अपना परिवार" : "Community"],
              [MapPin, "UP", hi ? "उत्तर प्रदेश" : "Uttar Pradesh"],
            ].map(([Icon, value, label]) => (
              <div key={label} className="rounded-2xl border border-[#e9e1d2] bg-white p-5 text-center shadow-sm sm:p-7">
                <Icon className="mx-auto mb-3 text-[#b78a36]" size={22} />
                <p className="font-heading text-3xl font-bold text-forest">{value}</p>
                <p className="mt-2 text-xs text-[#66736a]">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

    </>
  );
}