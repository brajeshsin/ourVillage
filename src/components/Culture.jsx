import { SectionHeading } from "./SectionHeading";
import { photos } from "./siteData";

export function Culture({ hi }) {
  return (
    <>
      {/* 05 CULTURE */}
      <section id="culture" className="bg-forest px-5 py-24 md:py-28">
        <div className="mx-auto max-w-[1180px]">
          <SectionHeading number="04" eyebrow={hi ? "हमारी पहचान" : "Our identity"} title={hi ? "परंपराएँ जो हमें जोड़ती हैं।" : "Our roots. Our stories."} subtitle={hi ? "त्योहारों, रीति-रिवाजों और साथ बिताए पलों में हमारी पहचान बसती है।" : "Every celebration, tradition and shared moment adds another chapter to our village story."} light />
          <div className="grid gap-5 md:grid-cols-3">
            {[
              { image: photos.festival, title: "Festivals & Celebrations", hi: "त्योहार और उत्सव", text: "Moments of togetherness, celebration and joy.", htext: "मिल-जुलकर मनाए जाने वाले त्योहार और खुशियों के पल।" },
              { image: photos.temple, title: "Faith & Traditions", hi: "आस्था और परंपराएँ", text: "The traditions and values passed through generations.", htext: "पीढ़ियों से चली आ रही परंपराएँ और संस्कार।" },
              { image: photos.home, title: "Food & Everyday Life", hi: "खान-पान और जीवन", text: "The flavours and everyday experiences of rural life.", htext: "गाँव के खान-पान और रोज़मर्रा के जीवन की झलक।" },
            ].map((item) => (
              <article key={item.title} className="overflow-hidden rounded-2xl bg-white/5">
                <img src={item.image} alt={item.title} loading="lazy" className="h-56 w-full object-cover" />
                <div className="p-6">
                  <h3 className="font-heading text-2xl font-bold text-white">{hi ? item.hi : item.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-white/65">{hi ? item.htext : item.text}</p>
                </div>
              </article>
            ))}
          </div>
          <p className="mt-7 text-xs text-white/45">{hi ? "यह सामान्य सांस्कृतिक श्रेणियों का डेमो है। स्थानीय परंपराओं का विवरण बाद में जोड़ा जाएगा।" : "Illustrative cultural categories. Local traditions and festival details will be added after verification."}</p>
        </div>
      </section>

    </>
  );
}