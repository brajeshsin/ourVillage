import { Images } from "lucide-react";
import { SectionHeading } from "./SectionHeading";
import { photos } from "./siteData";

export function Gallery({ hi }) {
  return (
    <>
      {/* 06 GALLERY */}
      <section id="gallery" className="px-5 py-24 md:py-28">
        <div className="mx-auto max-w-[1180px]">
          <SectionHeading number="05" eyebrow={hi ? "तस्वीरों में गाँव" : "Frames of home"} title={hi ? "पल, यादें और हमारा गाँव।" : "Moments & Memories."} subtitle={hi ? "तस्वीरों के ज़रिए अपने गाँव की खूबसूरती को महसूस करें।" : "A visual collection celebrating the beauty and everyday life of our home."} />
          <div className="grid grid-cols-1 gap-3 min-[420px]:grid-cols-2 md:grid-cols-4">
            <img src={photos.hero} alt="Fields" className="col-span-1 h-64 w-full rounded-2xl object-cover min-[420px]:col-span-2 md:h-[360px]" loading="lazy" />
            <img src={photos.nature} alt="Countryside" className="h-64 w-full rounded-2xl object-cover md:h-[360px]" loading="lazy" />
            <img src={photos.home} alt="Architecture" className="h-64 w-full rounded-2xl object-cover md:h-[360px]" loading="lazy" />
            <img src={photos.road} alt="Local life" className="h-48 w-full rounded-2xl object-cover md:h-64" loading="lazy" />
            <img src={photos.fields} alt="Green fields" className="h-48 w-full rounded-2xl object-cover md:h-64" loading="lazy" />
            <img src={photos.travel} alt="Landscape" className="col-span-1 h-48 w-full rounded-2xl object-cover min-[420px]:col-span-2 md:h-64" loading="lazy" />
          </div>
          <div className="mt-7 flex items-center justify-center gap-2 text-xs text-stone-500"><Images size={16} /> {hi ? "डेमो गैलरी — वास्तविक तस्वीरें जल्द जोड़ी जाएँगी।" : "Preview gallery — real photographs coming soon."}</div>
        </div>
      </section>

    </>
  );
}