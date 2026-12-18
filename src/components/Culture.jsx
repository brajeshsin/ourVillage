import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { SectionHeading } from "./SectionHeading";
import { photos, roadPhotos } from "./siteData";

const dummyCultureImage = "/images/dummy-culture.svg";
const configuredApiUrl = (import.meta.env.VITE_API_URL ?? "").trim().replace(/\/$/, "");
const isLocalApiUrl = /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/i.test(configuredApiUrl);
const apiUrl = import.meta.env.PROD && isLocalApiUrl ? "" : configuredApiUrl;
const localFestivalPhotos = [
  photos.festival,
  ...roadPhotos.map((photo) => photo.src),
];

function handleCultureImageError(event) {
  event.currentTarget.onerror = null;
  event.currentTarget.src = dummyCultureImage;
}

function resolveContributionImageUrl(url) {
  return url.startsWith("http") ? url : `${apiUrl}${url}`;
}

const cultureDetails = {
  festivals: {
    title: "Festivals & Celebrations",
    hi: "त्योहार और उत्सव",
    intro: "Moments of togetherness, celebration and joy.",
    hintro: "मिल-जुलकर मनाए जाने वाले त्योहार और खुशियों के पल।",
    items: [
      { slug: "holi", title: "Holi", hi: "होली", text: "Colours, togetherness and the joy of spring.", htext: "रंग, अपनापन और बसंत की खुशियाँ।", images: localFestivalPhotos },
      { slug: "diwali", title: "Diwali", hi: "दीवाली", text: "Lights, family gatherings and festive traditions.", htext: "रोशनी, परिवार का साथ और त्योहार की परंपराएँ।", images: localFestivalPhotos },
      { slug: "navratri", title: "Navratri", hi: "नवरात्रि", text: "Devotion, music and community celebrations.", htext: "आस्था, संगीत और सामुदायिक उत्सव।", images: localFestivalPhotos },
      { slug: "makar-sankranti", title: "Makar Sankranti", hi: "मकर संक्रांति", text: "A seasonal festival shared with family and neighbours.", htext: "परिवार और पड़ोसियों के साथ मनाया जाने वाला मौसम का त्योहार।", images: localFestivalPhotos },
    ],
    images: localFestivalPhotos,
  },
  faith: {
    title: "Faith & Traditions",
    hi: "आस्था और परंपराएँ",
    intro: "The traditions and values passed through generations.",
    hintro: "पीढ़ियों से चली आ रही परंपराएँ और संस्कार।",
    items: [
      { slug: "temple-worship", title: "Temple Worship", hi: "मंदिर में पूजा", text: "A place for prayer, reflection and community.", htext: "प्रार्थना, आत्मचिंतन और समुदाय का स्थान।" },
      { slug: "family-traditions", title: "Family Traditions", hi: "पारिवारिक परंपराएँ", text: "Values and customs shared within families.", htext: "परिवारों में साझा किए जाने वाले संस्कार और रीति-रिवाज।" },
      { slug: "seasonal-rituals", title: "Seasonal Rituals", hi: "मौसमी रीति-रिवाज", text: "Rituals that follow the rhythm of the seasons.", htext: "मौसम के बदलाव के साथ जुड़ी रीति-रिवाज।" },
      { slug: "community-customs", title: "Community Customs", hi: "सामुदायिक रीति-रिवाज", text: "Shared practices that bring neighbours together.", htext: "पड़ोसियों को आपस में जोड़ने वाली साझा परंपराएँ।" },
    ],
    images: [photos.temple, photos.village, photos.home],
  },
  food: {
    title: "Food & Everyday Life",
    hi: "खान-पान और जीवन",
    intro: "The flavours and everyday experiences of rural life.",
    hintro: "गाँव के खान-पान और रोज़मर्रा के जीवन की झलक।",
    items: [
      { slug: "traditional-meals", title: "Traditional Meals", hi: "पारंपरिक भोजन", text: "Familiar flavours made for family and guests.", htext: "परिवार और मेहमानों के लिए बनाए जाने वाले परिचित स्वाद।" },
      { slug: "seasonal-produce", title: "Seasonal Produce", hi: "मौसमी उपज", text: "Fresh ingredients connected to the village seasons.", htext: "गाँव के मौसम से जुड़ी ताज़ी उपज।" },
      { slug: "village-kitchens", title: "Village Kitchens", hi: "गाँव की रसोई", text: "Everyday cooking and recipes passed through generations.", htext: "रोज़मर्रा का खाना और पीढ़ियों से मिली रेसिपी।" },
      { slug: "daily-routines", title: "Daily Routines", hi: "रोज़मर्रा की दिनचर्या", text: "Simple routines that shape life in the village.", htext: "गाँव के जीवन को आकार देने वाली सरल दिनचर्या।" },
    ],
    images: [photos.home, photos.fields, photos.nature],
  },
};

function RelatedPhotoLoop({ images, label }) {
  const photoGroup = (duplicate = false) => (
    <div className="culture-photo-group" aria-hidden={duplicate || undefined}>
      {images.map((image, index) => (
        <img
          key={`${duplicate ? "duplicate" : "original"}-${image}-${index}`}
          src={image}
          alt={duplicate ? "" : `${label} ${index + 1}`}
          className="culture-photo"
          onError={handleCultureImageError}
        />
      ))}
    </div>
  );

  return (
    <div className="culture-photo-loop" role="region" aria-label={`${label} related photographs`}>
      <div className="culture-photo-track">
        {photoGroup()}
        {photoGroup(true)}
      </div>
    </div>
  );
}

function FestivalImagePreview({ images, selectedIndex, label, onClose, onPrevious, onNext }) {
  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function handleKeyDown(event) {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowLeft") onPrevious();
      if (event.key === "ArrowRight") onNext();
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose, onNext, onPrevious]);

  return (
    <div
      className="fixed inset-0 z-[110] flex items-center justify-center bg-black/90 p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`${label} image preview`}
    >
      <button type="button" onClick={onClose} className="absolute right-5 top-5 rounded-full bg-white/15 p-3 text-white hover:bg-white/30" aria-label="Close image preview">
        <X size={24} />
      </button>
      <button type="button" onClick={(event) => { event.stopPropagation(); onPrevious(); }} className="absolute left-3 top-1/2 z-10 -translate-y-1/2 rounded-full bg-white/20 p-3 text-white md:left-8" aria-label="Previous image">
        <ChevronLeft size={30} />
      </button>
      <div className="flex max-h-[90vh] flex-col items-center gap-4" onClick={(event) => event.stopPropagation()}>
        <img src={images[selectedIndex]} alt={`${label} ${selectedIndex + 1}`} onError={handleCultureImageError} className="max-h-[78vh] max-w-full rounded-xl object-contain" />
        <p className="text-center text-sm font-medium text-white">{label} · {selectedIndex + 1} / {images.length}</p>
      </div>
      <button type="button" onClick={(event) => { event.stopPropagation(); onNext(); }} className="absolute right-3 top-1/2 z-10 -translate-y-1/2 rounded-full bg-white/20 p-3 text-white md:right-8" aria-label="Next image">
        <ChevronRight size={30} />
      </button>
    </div>
  );
}

export function Culture({ hi }) {
  return (
    <>
      {/* 05 CULTURE */}
      <section id="culture" className="bg-forest px-5 py-24 md:py-28">
        <div className="mx-auto max-w-[1180px]">
          <SectionHeading number="04" eyebrow={hi ? "हमारी पहचान" : "Our identity"} title={hi ? "परंपराएँ जो हमें जोड़ती हैं।" : "Our roots. Our stories."} subtitle={hi ? "त्योहारों, रीति-रिवाजों और साथ बिताए पलों में हमारी पहचान बसती है।" : "Every celebration, tradition and shared moment adds another chapter to our village story."} light />
          <div className="grid gap-5 md:grid-cols-3">
            {[
              { slug: "festivals", image: photos.festival, title: "Festivals & Celebrations", hi: "त्योहार और उत्सव", text: "Moments of togetherness, celebration and joy.", htext: "मिल-जुलकर मनाए जाने वाले त्योहार और खुशियों के पल।" },
              { slug: "faith", image: photos.temple, title: "Faith & Traditions", hi: "आस्था और परंपराएँ", text: "The traditions and values passed through generations.", htext: "पीढ़ियों से चली आ रही परंपराएँ और संस्कार।" },
              { slug: "food", image: photos.home, title: "Food & Everyday Life", hi: "खान-पान और जीवन", text: "The flavours and everyday experiences of rural life.", htext: "गाँव के खान-पान और रोज़मर्रा के जीवन की झलक।" },
            ].map((item) => (
              <article key={item.title} className="overflow-hidden rounded-2xl bg-white/5">
                <button
                  type="button"
                  onClick={() => { window.location.hash = `culture/${item.slug}`; }}
                  className="block w-full text-left"
                  aria-label={`${hi ? item.hi : item.title}: ${hi ? "और जानें" : "Learn more"}`}
                >
                  <img src={item.image} alt={item.title} loading="lazy" onError={handleCultureImageError} className="h-56 w-full object-cover" />
                  <div className="p-6">
                    <h3 className="font-heading text-2xl font-bold text-white">{hi ? item.hi : item.title}</h3>
                    <p className="mt-3 text-sm leading-7 text-white/65">{hi ? item.htext : item.text}</p>
                  </div>
                </button>
              </article>
            ))}
          </div>
          <p className="mt-7 text-xs text-white/45">{hi ? "यह सामान्य सांस्कृतिक श्रेणियों का डेमो है। स्थानीय परंपराओं का विवरण बाद में जोड़ा जाएगा।" : "Illustrative cultural categories. Local traditions and festival details will be added after verification."}</p>
        </div>
      </section>

    </>
  );
}


export function CultureDetailPage({ hi, slug, onBack }) {
  const [categorySlug, itemSlug] = slug.split("/");
  const detail = cultureDetails[categorySlug] ?? cultureDetails.festivals;
  const item = itemSlug
    ? detail.items.find((entry) => entry.slug === itemSlug)
    : null;
  const [selectedIndex, setSelectedIndex] = useState(null);
  const [contributions, setContributions] = useState([]);
  const [contributionError, setContributionError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    fetch(`${apiUrl}/api/contributions`, { signal: controller.signal })
      .then(async (response) => {
        if (!response.ok) throw new Error("Could not load contributed photographs");
        return response.json();
      })
      .then((items) => {
        setContributions(items);
      })
      .catch((loadError) => {
        if (loadError.name !== "AbortError") {
          setContributionError(loadError.message);
        }
      });

    return () => controller.abort();
  }, []);

  if (item) {
    const uploadedImages = contributions
      .filter((contribution) => (
        contribution.type === "image"
        && contribution.cultureSection === categorySlug
        && contribution.cultureItem === itemSlug
      ))
      .map((contribution) => resolveContributionImageUrl(contribution.imageUrl));
    const itemImages = [
      ...uploadedImages,
      ...(item.images ?? detail.images),
    ];
    const itemLabel = hi ? item.hi : item.title;
    const moveImage = (direction) => {
      setSelectedIndex((current) => (
        (current + direction + itemImages.length) % itemImages.length
      ));
    };

    return (
      <main className="min-h-screen bg-[#f8f6ef] px-5 py-10 md:py-16">
        <div className="mx-auto max-w-[1180px]">
          <button type="button" onClick={onBack} className="inline-flex items-center gap-2 rounded-full border border-[#ded6c7] bg-white px-5 py-3 text-sm font-bold text-forest">
            <span aria-hidden="true">←</span> {hi ? "वापस जाएँ" : "Back"}
          </button>

          <header className="mt-10 max-w-3xl">
            <span className="text-[10px] font-bold uppercase tracking-[3px] text-[#a57928]">{hi ? detail.hi : detail.title}</span>
            <h1 className="mt-4 font-heading text-4xl font-bold text-forest-dark md:text-6xl">{hi ? item.hi : item.title}</h1>
            <p className="mt-5 text-base leading-8 text-[#66736a]">{hi ? item.htext : item.text}</p>
          </header>

          <section className="mt-16">
            <h2 className="font-heading text-3xl font-bold text-forest-dark">{hi ? "संबंधित तस्वीरें" : "Related photographs"}</h2>
            {contributionError && (
              <p role="alert" className="mt-4 text-sm text-red-700">{contributionError}</p>
            )}
            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {itemImages.map((image, index) => (
                <button
                  key={image}
                  type="button"
                  onClick={() => setSelectedIndex(index)}
                  className="block overflow-hidden rounded-2xl"
                  aria-label={`${itemLabel} ${index + 1}: ${hi ? "बड़ा देखें" : "View larger"}`}
                >
                  <img
                    src={image}
                    alt={`${itemLabel} ${index + 1}`}
                    onError={handleCultureImageError}
                    className="h-72 w-full object-cover transition duration-300 hover:scale-105"
                  />
                </button>
              ))}
            </div>
          </section>
        </div>

        {selectedIndex !== null && (
          <FestivalImagePreview
            images={itemImages}
            selectedIndex={selectedIndex}
            label={itemLabel}
            onClose={() => setSelectedIndex(null)}
            onPrevious={() => moveImage(-1)}
            onNext={() => moveImage(1)}
          />
        )}
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#f8f6ef] px-5 py-10 md:py-16">
      <div className="mx-auto max-w-[1180px]">
        <button type="button" onClick={onBack} className="inline-flex items-center gap-2 rounded-full border border-[#ded6c7] bg-white px-5 py-3 text-sm font-bold text-forest">
          <span aria-hidden="true">←</span> {hi ? "वापस जाएँ" : "Back"}
        </button>

        <header className="mt-10 max-w-3xl">
          <span className="text-[10px] font-bold uppercase tracking-[3px] text-[#a57928]">{hi ? "हमारी पहचान" : "Our identity"}</span>
          <h1 className="mt-4 font-heading text-4xl font-bold text-forest-dark md:text-6xl">{hi ? detail.hi : detail.title}</h1>
          <p className="mt-5 text-base leading-8 text-[#66736a]">{hi ? detail.hintro : detail.intro}</p>
        </header>

        <section className="mt-12 grid gap-5 md:grid-cols-2">
          {detail.items.map((item, index) => (
            <article key={item.title} className="overflow-hidden rounded-2xl border border-[#e6ddce] bg-white">
              <button
                type="button"
                onClick={() => { window.location.hash = `culture/${categorySlug}/${item.slug}`; }}
                className="block w-full p-6 text-left md:p-8"
                aria-label={`${hi ? item.hi : item.title}: ${hi ? "तस्वीरें देखें" : "View photographs"}`}
              >
                <span className="text-xs font-bold tracking-[2px] text-[#a57928]">{String(index + 1).padStart(2, "0")}</span>
                <h2 className="mt-3 font-heading text-2xl font-bold text-forest-dark">{hi ? item.hi : item.title}</h2>
                <p className="mt-3 text-sm leading-7 text-[#66736a]">{hi ? item.htext : item.text}</p>
              </button>
            </article>
          ))}
        </section>

        <section className="mt-16">
          <h2 className="font-heading text-3xl font-bold text-forest-dark">{hi ? "तस्वीरें" : "Related photographs"}</h2>
          <div className="mt-6">
            <RelatedPhotoLoop
              images={detail.images}
              label={hi ? detail.hi : detail.title}
            />
          </div>
        </section>

        <p className="mt-8 text-xs text-stone-500">
          {hi
            ? "यहाँ दी गई जानकारी और तस्वीरें डेमो हैं। स्थानीय विवरण सत्यापन के बाद अपडेट किए जाएँगे।"
            : "The details and photographs shown here are illustrative. Local information will be updated after verification."}
        </p>
      </div>

    </main>
  );
}