import { Users, Quote } from "lucide-react";
import { SectionHeading } from "./SectionHeading";

export function Community({ hi }) {
  return (
    <>
      {/* 08 COMMUNITY */}
      <section id="community" className="px-5 py-24 md:py-28">
        <div className="mx-auto max-w-[1180px]">
          <SectionHeading number="07" eyebrow={hi ? "हमारे लोग" : "The people of our village"} title={hi ? "गाँव की असली पहचान उसके लोग।" : "A village is its people."} subtitle={hi ? "रिश्ते, अपनापन, सहयोग और साथ मिलकर बनाई गई यादें।" : "Relationships, shared experiences and the people who make this place feel like home."} />
          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl bg-[#f3eddf] p-8 md:p-10">
              <Users size={32} className="text-[#a57928]" />
              <h3 className="mt-6 font-heading text-3xl font-bold text-forest">{hi ? "एक साथ, एक परिवार।" : "Stronger together."}</h3>
              <p className="mt-4 text-sm leading-8 text-[#66736a]">{hi ? "गाँव की पहचान लोगों के आपसी सहयोग, रिश्तों और सामुदायिक भावना से बनती है।" : "The spirit of a village comes from the connections between people, families and neighbours."}</p>
            </div>
            <div className="rounded-2xl bg-forest p-8 md:p-10">
              <Quote size={32} className="text-[#efc66e]" />
              <p className="mt-6 font-heading text-2xl italic leading-relaxed text-white md:text-3xl">
                {hi ? "जहाँ अपनी मिट्टी हो, वहीं अपना घर होता है।" : "Where our roots are, there will always be a place called home."}
              </p>
              <p className="mt-6 text-[10px] tracking-[2px] text-[#efc66e]">KISHUNIKHERA · OUR PRIDE</p>
            </div>
          </div>
          <p className="mt-6 text-xs text-stone-500">{hi ? "स्थानीय व्यक्तियों और परिवारों की कहानियाँ उनकी सहमति से जोड़ी जाएँगी।" : "Individual stories and profiles will be added with the contributors' permission."}</p>
        </div>
      </section>

    </>
  );
}