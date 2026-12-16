import { Camera, ChevronLeft, ChevronRight, X } from "lucide-react";
import { SectionHeading } from "./SectionHeading";
import { roadPhotos } from "./siteData";

export function Roads({ hi, selectedRoad, setSelectedRoad, changeRoadPhoto }) {
  return (
    <>
      {/* 02 ROADS & CONNECTIVITY */}

      <section id="roads" className="bg-white px-5 py-24 md:py-28">
        <div className="mx-auto max-w-[1180px]">
          <SectionHeading
            number="02"
            eyebrow={hi ? "सड़कें और आवागमन" : "Roads & Connectivity"}
            title={hi ? "हमारे गाँव के रास्ते।" : "The Roads We Call Home."}
            subtitle={
              hi
                ? "किशुनीखेड़ा की सड़कों और रास्तों की वास्तविक तस्वीरें।"
                : "A glimpse of the roads and routes of Kishuni Khera through local photographs."
            }
          />

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {roadPhotos.map((photo, index) => (
              <button
                key={photo.src}
                type="button"
                onClick={() => setSelectedRoad(photo)}
                className="group overflow-hidden rounded-2xl bg-[#f3eddf] text-left shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
                aria-label={`View ${photo.caption}`}
              >
                <div className="relative overflow-hidden">
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    loading="lazy"
                    className="h-64 w-full object-cover transition duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/35 to-transparent opacity-70" />
                </div>

                <div className="flex items-center justify-between p-5">
                  <span className="font-heading text-lg font-bold text-forest">
                    {hi ? `गाँव का रास्ता ${index + 1}` : photo.caption}
                  </span>
                  <Camera size={18} className="text-[#a57928]" />
                </div>
              </button>
            ))}
          </div>

          <p className="mt-7 text-center text-xs text-stone-500">
            {hi
              ? "किशुनीखेड़ा की वास्तविक सड़क तस्वीरें।"
              : "Photographs contributed from Kishuni Khera village."}
          </p>
        </div>

        {selectedRoad && (
          <div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4"
            onClick={() => setSelectedRoad(null)}
            role="dialog"
            aria-modal="true"
            aria-label="Road photograph preview"
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={() => setSelectedRoad(null)}
              className="absolute right-5 top-5 rounded-full bg-white/15 p-3 text-white transition hover:bg-white/30"
              aria-label="Close image preview"
            >
              <X size={24} />
            </button>

            {/* Previous Photo */}
            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                changeRoadPhoto(-1);
              }}
              className="absolute left-3 top-1/2 z-10 -translate-y-1/2 rounded-full bg-white/20 p-3 text-white backdrop-blur-md transition hover:bg-white/40 md:left-8"
              aria-label="Previous photo"
            >
              <ChevronLeft size={30} />
            </button>

            {/* Current Photo */}
            <div
              className="flex max-h-[90vh] flex-col items-center gap-4"
              onClick={(event) => event.stopPropagation()}
            >
              <img
                src={selectedRoad.src}
                alt={selectedRoad.alt}
                className="max-h-[80vh] max-w-full rounded-xl object-contain"
              />

              <p className="text-sm font-medium text-white">
                {selectedRoad.caption}
                {" · "}
                {roadPhotos.findIndex(
                  (photo) => photo.src === selectedRoad.src
                ) + 1}
                {" / "}
                {roadPhotos.length}
              </p>
            </div>

            {/* Next Photo */}
            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                changeRoadPhoto(1);
              }}
              className="absolute right-3 top-1/2 z-10 -translate-y-1/2 rounded-full bg-white/20 p-3 text-white backdrop-blur-md transition hover:bg-white/40 md:right-8"
              aria-label="Next photo"
            >
              <ChevronRight size={30} />
            </button>
          </div>
        )}
      </section>



    </>
  );
}