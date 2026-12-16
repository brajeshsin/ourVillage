import { SectionHeading } from "./SectionHeading";
import { photos } from "./siteData";
import { lifeCards } from "./siteData";

export function Life({ hi }) {
  return (
    <>
      {/* 03 LIFE IN VILLAGE */}
      <section id="life" className="bg-[#f3eddf] px-5 py-24 md:py-28">
        <div className="mx-auto max-w-[1180px]">
          <SectionHeading number="03" eyebrow={hi ? "हमारी जीवनशैली" : "Everyday village life"} title={hi ? "गाँव की ज़िंदगी, अपने अंदाज़ में।" : "Life in Kishuni Khera."} subtitle={hi ? "लोग, खेत, घर और रोज़मर्रा की छोटी-छोटी खुशियाँ।" : "The everyday moments, familiar faces and simple experiences that make a village feel like home."} />
          <div className="grid gap-6 md:grid-cols-3">
            {lifeCards.map((item, index) => (
              <article key={item.title} className="overflow-hidden rounded-2xl bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
                <div className="h-2 bg-[#c69a43]" />
                <div className="p-8">
                  <item.icon className="text-[#a57928]" size={30} />
                  <span className="mt-7 block text-[10px] tracking-[2px] text-stone-400">0{index + 1} / VILLAGE LIFE</span>
                  <h3 className="mt-3 font-heading text-2xl font-bold text-forest">{hi ? item.hi : item.title}</h3>
                  <p className="mt-4 text-sm leading-7 text-[#66736a]">{hi ? item.hiText : item.text}</p>
                </div>
              </article>
            ))}
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            <img src={photos.fields} alt="Green agricultural fields" className="h-64 w-full rounded-2xl object-cover" loading="lazy" />
            <img src={photos.road} alt="Village architecture" className="h-64 w-full rounded-2xl object-cover" loading="lazy" />
          </div>
          <p className="mt-4 text-center text-[11px] text-stone-500">{hi ? "डेमो तस्वीरें — वास्तविक गाँव की तस्वीरों से बदली जाएँगी।" : "Illustrative photographs — to be replaced with actual village photographs."}</p>
        </div>
      </section>

    </>
  );
}