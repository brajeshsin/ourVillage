import { SectionHeading } from "./SectionHeading";
import { places } from "./siteData";

export function Places({ hi }) {
  return (
    <>
      {/* 04 PLACES */}
      <section id="places" className="px-5 py-24 md:py-28">
        <div className="mx-auto max-w-[1180px]">
          <SectionHeading number="03" eyebrow={hi ? "आसपास की जगहें" : "Discover the neighbourhood"} title={hi ? "हमारे गाँव के आसपास।" : "Places Around Our Village."} subtitle={hi ? "आस्था, विरासत, प्रकृति और आसपास की जगहों की एक झलक।" : "A glimpse of places, experiences and destinations around our village."} />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {places.map((place) => (
              <article key={place.title} className="group overflow-hidden rounded-2xl border border-[#e9e1d2] bg-white shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl">
                <div className="overflow-hidden">
                  <img src={place.image} alt={place.title} loading="lazy" className="h-56 w-full object-cover transition duration-700 group-hover:scale-110" />
                </div>
                <div className="p-5">
                  <span className="text-[9px] font-bold tracking-[1.5px] text-[#a57928]">{place.tag}</span>
                  <h3 className="mt-3 font-heading text-xl font-bold text-forest">{hi ? place.hi : place.title}</h3>
                  <p className="mt-3 text-xs leading-6 text-[#66736a]">{place.description}</p>
                </div>
              </article>
            ))}
          </div>
          <p className="mt-7 text-center text-xs text-stone-500">{hi ? "स्थानों के नाम और विवरण सत्यापन के बाद अपडेट होंगे।" : "Sample categories and descriptions. Specific destinations will be verified before publication."}</p>
        </div>
      </section>

    </>
  );
}