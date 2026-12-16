import { ChevronDown } from "lucide-react";
import { faqItems } from "./siteData";

export function Faq({ hi, openFaq, setOpenFaq }) {
  return (
    <>
      {/* 12 FAQ */}
      <section id="faq" className="px-5 py-24 md:py-28">
        <div className="mx-auto grid max-w-[1180px] gap-12 md:grid-cols-2">
          <div>
            <span className="text-[10px] font-bold tracking-[3px] text-[#a57928]">11 — FAQ</span>
            <h2 className="mt-5 font-heading text-4xl font-bold leading-tight text-forest md:text-5xl">
              {hi ? "कुछ ज़रूरी सवाल।" : "Good to know."}
            </h2>
            <p className="mt-5 max-w-sm text-sm leading-8 text-[#66736a]">
              {hi ? "किशुनीखेड़ा के बारे में कुछ सामान्य सवालों के जवाब।" : "A few helpful answers about Kishuni Khera and this village website."}
            </p>
          </div>
          <div className="divide-y divide-[#e9e1d2] border-y border-[#e9e1d2]">
            {faqItems.map((item, index) => (
              <div key={item.q} className="py-5">
                <button onClick={() => setOpenFaq(openFaq === index ? -1 : index)} className="flex w-full items-center justify-between gap-4 text-left">
                  <span className="font-heading text-lg font-bold text-forest">{hi ? item.hq : item.q}</span>
                  <ChevronDown size={19} className={`shrink-0 text-[#a57928] transition-transform ${openFaq === index ? "rotate-180" : ""}`} />
                </button>
                {openFaq === index && <p className="mt-4 pr-8 text-sm leading-7 text-[#66736a]">{hi ? item.ha : item.a}</p>}
              </div>
            ))}
          </div>
        </div>
      </section>

    </>
  );
}