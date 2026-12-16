import { Heart, GraduationCap, Sprout, Home } from "lucide-react";
import { SectionHeading } from "./SectionHeading";

export function Development({ hi }) {
  return (
    <>
      {/* 09 DEVELOPMENT */}
      <section id="development" className="bg-[#f3eddf] px-5 py-24 md:py-28">
        <div className="mx-auto max-w-[1180px]">
          <SectionHeading number="08" eyebrow={hi ? "सुविधाएँ और विकास" : "Facilities & development"} title={hi ? "बदलता गाँव, आगे बढ़ता गाँव।" : "A village looking ahead."} subtitle={hi ? "गाँव की सुविधाओं और विकास से जुड़ी जानकारी यहाँ उपलब्ध होगी।" : "A dedicated place for useful information about local facilities and development."} />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              [GraduationCap, "Education", "शिक्षा", "Schools and learning facilities", "स्कूल और शिक्षा से जुड़ी सुविधाएँ"],
              [Sprout, "Agriculture", "कृषि", "Farming and local livelihoods", "खेती और स्थानीय आजीविका"],
              [Home, "Infrastructure", "बुनियादी सुविधाएँ", "Roads and public infrastructure", "सड़कें और सार्वजनिक सुविधाएँ"],
              [Heart, "Public Facilities", "जन सुविधाएँ", "Health and essential services", "स्वास्थ्य और आवश्यक सेवाएँ"],
            ].map(([Icon, title, hindi, text, htext]) => (
              <div key={title} className="rounded-2xl border border-[#e9e1d2] bg-white p-7">
                <Icon size={27} className="text-[#a57928]" />
                <h3 className="mt-5 font-heading text-xl font-bold text-forest">{hi ? hindi : title}</h3>
                <p className="mt-3 text-xs leading-6 text-[#66736a]">{hi ? htext : text}</p>
                <span className="mt-5 inline-block text-[9px] font-bold tracking-wider text-[#a57928]">DETAILS COMING SOON</span>
              </div>
            ))}
          </div>
          <p className="mt-6 text-xs text-stone-500">{hi ? "सुविधाओं के नाम, उपलब्धता और विवरण सत्यापन के बाद जोड़े जाएँगे।" : "Facility names, availability and details will be added after verification."}</p>
        </div>
      </section>

    </>
  );
}