
import { useState } from "react";
import {
  ArrowRight, ArrowDown, MapPin, Menu, X, Heart, Camera,
  Leaf, Landmark, GraduationCap, Sprout, Users, Home,
  Compass, CalendarDays, ChevronDown, Quote, Images,
  ChevronLeft, ChevronRight
} from "lucide-react";

const photos = {
  hero: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=2000&q=90",
  village: "https://images.unsplash.com/photo-1472396961693-142e6e269027?auto=format&fit=crop&w=1200&q=85",
  fields: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1000&q=85",
  road: "https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=1000&q=85",
  temple: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=900&q=85",
  nature: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=900&q=85",
  home: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=1000&q=85",
  travel: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1000&q=85",
  festival: "https://images.unsplash.com/photo-1604608672516-7b1f9c5c3e7d?auto=format&fit=crop&w=1000&q=85",
};

const places = [
  {
    title: "Places of Faith",
    hi: "आस्था के स्थल",
    description: "Discover temples and places that hold a special place in local life.",
    image: photos.temple,
    tag: "FAITH & DEVOTION",
  },
  {
    title: "Local Heritage",
    hi: "स्थानीय विरासत",
    description: "Explore the history, landmarks and stories of our region.",
    image: photos.home,
    tag: "HISTORY & HERITAGE",
  },
  {
    title: "Green Countryside",
    hi: "हरियाली और प्रकृति",
    description: "Experience open fields, fresh air and peaceful rural landscapes.",
    image: photos.nature,
    tag: "NATURE & LANDSCAPE",
  },
  {
    title: "Explore Unnao",
    hi: "उन्नाव की सैर",
    description: "Discover destinations and experiences around our district.",
    image: photos.travel,
    tag: "REGIONAL EXPLORATION",
  },
];

const lifeCards = [
  {
    icon: Sprout,
    title: "Agriculture & Fields",
    hi: "खेती और खेत",
    text: "Agriculture is an important part of rural life, connecting people with the land.",
    hiText: "खेती ग्रामीण जीवन का एक महत्वपूर्ण हिस्सा है, जो लोगों को अपनी मिट्टी से जोड़ती है।",
  },
  {
    icon: Home,
    title: "Village Lifestyle",
    hi: "गाँव का जीवन",
    text: "Everyday routines, familiar lanes and the warmth of a close-knit community.",
    hiText: "रोज़मर्रा की ज़िंदगी, परिचित गलियाँ और एक-दूसरे से जुड़े लोगों का अपनापन।",
  },
  {
    icon: Users,
    title: "People & Community",
    hi: "लोग और समुदाय",
    text: "A village is made special by its people, relationships and shared memories.",
    hiText: "एक गाँव को खास बनाते हैं उसके लोग, रिश्ते और साथ बिताई गई यादें।",
  },
];

const faqItems = [
  {
    q: "Where is Kishunikhera located?",
    a: "Kishunikhera is located in Dhankoli, Unnao district, Uttar Pradesh, India.",
    hq: "किशुनीखेड़ा कहाँ स्थित है?",
    ha: "किशुनीखेड़ा, धन्कौली, जिला उन्नाव, उत्तर प्रदेश, भारत में स्थित है।",
  },
  {
    q: "How can I reach the village?",
    a: "You can view the village location and directions using the Google Maps link on this page.",
    hq: "गाँव कैसे पहुँच सकते हैं?",
    ha: "इस पेज पर दिए गए Google Maps लिंक से गाँव की लोकेशन और रास्ता देख सकते हैं।",
  },
  {
    q: "Can I contribute photographs or stories?",
    a: "Yes. You can contact the website team to share photographs, memories and useful information.",
    hq: "क्या मैं तस्वीरें या कहानियाँ साझा कर सकता हूँ?",
    ha: "हाँ। आप वेबसाइट टीम से संपर्क करके तस्वीरें, यादें और उपयोगी जानकारी साझा कर सकते हैं।",
  },
  {
    q: "Is all the information verified?",
    a: "Some sections currently contain sample content for the website preview. Local details will be verified before publication.",
    hq: "क्या वेबसाइट की सभी जानकारियाँ सत्यापित हैं?",
    ha: "फिलहाल कुछ हिस्सों में केवल डेमो जानकारी है। प्रकाशन से पहले स्थानीय विवरणों की पुष्टि की जाएगी।",
  },
];

function SectionHeading({ number, eyebrow, title, subtitle, light = false }) {
  return (
    <div className="mb-12 max-w-2xl">
      <span className={`text-[10px] font-bold uppercase tracking-[3px] ${light ? "text-[#efc66e]" : "text-[#a57928]"}`}>
        {number} — {eyebrow}
      </span>
      <h2 className={`mt-4 font-heading text-3xl font-bold leading-tight sm:text-4xl md:text-5xl ${light ? "text-white" : "text-forest-dark"}`}>
        {title}
      </h2>
      {subtitle && (
        <p className={`mt-4 text-sm leading-7 ${light ? "text-white/65" : "text-[#66736a]"}`}>
          {subtitle}
        </p>
      )}
    </div>
  );
}

function App() {
  const [language, setLanguage] = useState("EN");
  const [menuOpen, setMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);
  const [selectedRoad, setSelectedRoad] = useState(null);
  const [showFullHistory, setShowFullHistory] = useState(false);

  const roadPhotos = [
    {
      src: "/images/kishunikhera-road-01.jpeg",
      alt: "Road in Kishunikhera village, Dhankoli, Unnao",
      caption: "The Village Path",
    },
    {
      src: "/images/kishunikhera-road-02.jpeg",
      alt: "Rural road in Kishunikhera, Uttar Pradesh",
      caption: "Our Roads, Our Roots",
    },
    {
      src: "/images/kishunikhera-road-03.jpeg",
      alt: "Road and surroundings of Kishunikhera village",
      caption: "Paths of Kishunikhera",
    },
    {
      src: "/images/kishunikhera-road-04.jpeg",
      alt: "Village connectivity road in Kishunikhera, Unnao",
      caption: "Connecting Our Village",
    },
    {
      src: "/images/kishunikhera-road-05.jpeg",
      alt: "Local road in Kishunikhera village",
      caption: "The Way Through Home",
    },
  ];
  const hi = language === "HI";

  const changeRoadPhoto = (direction) => {
    const currentIndex = roadPhotos.findIndex(
      (photo) => photo.src === selectedRoad.src
    );

    const nextIndex =
      (currentIndex + direction + roadPhotos.length) % roadPhotos.length;

    setSelectedRoad(roadPhotos[nextIndex]);
  };

  const navItems = [
    ["Home", "होम", "#home"],
    ["About", "परिचय", "#about"],
    ["Places", "जगहें", "#places"],
    ["Culture", "संस्कृति", "#culture"],
    ["Gallery", "गैलरी", "#gallery"],
    ["Contact", "संपर्क", "#contact"],
  ];

  return (
    <main className="min-h-screen overflow-hidden bg-ivory pt-[76px] text-[#18271f] md:pt-[84px]">

      {/* NAVBAR */}
      <header className="fixed left-0 right-0 top-0 z-50 border-b border-[#e9e1d2] bg-[#fffdf8]/95 backdrop-blur-lg">
        <div className="mx-auto flex h-[76px] max-w-[1240px] items-center justify-between px-5 md:h-[84px] md:px-8">
          <a href="#home" className="flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-full bg-[#e8f0e6] text-2xl">🌳</span>
            <span>
              <strong className="block font-heading text-xl text-forest-dark">Kishunikhera</strong>
              <small className="text-[10px] tracking-[2px] text-stone-500">DHANKOLI · UNNAO, 209863 (Uttar Pradesh)</small>
            </span>
          </a>

          <nav className="hidden items-center gap-6 lg:flex">
            {navItems.map(([en, hindi, href]) => (
              <a key={href} href={href} className="text-[12px] font-semibold text-stone-700 transition hover:text-[#a57928]">
                {hi ? hindi : en}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <div className="flex rounded-full border border-[#e9e1d2] bg-white p-1">
              <button onClick={() => setLanguage("HI")} className={`rounded-full px-3 py-2 text-[10px] font-bold ${hi ? "bg-forest text-white" : "text-stone-600"}`}>हिंदी</button>
              <button onClick={() => setLanguage("EN")} className={`rounded-full px-3 py-2 text-[10px] font-bold ${!hi ? "bg-forest text-white" : "text-stone-600"}`}>EN</button>
            </div>
            <a href="#location" className="hidden rounded-full bg-forest px-5 py-3 text-xs font-bold text-white transition hover:bg-forest-dark sm:block">
              {hi ? "लोकेशन देखें" : "Find Us"}
            </a>
            <button onClick={() => setMenuOpen(!menuOpen)} className="text-forest md:hidden" aria-label="Toggle menu">
              {menuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <nav className="absolute left-0 top-full flex w-full flex-col gap-4 border-b border-[#e9e1d2] bg-[#fffdf8] p-6 shadow-xl md:hidden">
            {navItems.map(([en, hindi, href]) => (
              <a key={href} href={href} onClick={() => setMenuOpen(false)} className="text-sm font-semibold text-forest">
                {hi ? hindi : en}
              </a>
            ))}
          </nav>
        )}
      </header>

      {/* 01 HERO */}
      <section id="home" className="relative flex min-h-[650px] items-center bg-forest md:min-h-[740px]">
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: 'url("/images/kishunikhera-road-01.jpeg")' }} />
        <div className="absolute inset-0 bg-gradient-to-r from-[#08291d]/90 via-[#08291d]/55 to-[#08291d]/10" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#08291d]/50 via-transparent to-transparent" />

        <div className="relative z-10 mx-auto w-full max-w-[1240px] px-6 py-28 md:px-10">
          <div className="max-w-3xl">
            <span className="flex items-center gap-3 text-[11px] font-bold uppercase tracking-[3px] text-[#efc66e]">
              <span className="h-px w-10 bg-[#efc66e]" />
              {hi ? "एक गाँव, हज़ारों यादें" : "A village. A thousand memories."}
            </span>
            <h1 className="mt-8 font-heading text-5xl font-bold leading-[1.1] text-white sm:text-6xl md:text-8xl">
              {hi ? <>स्वागत है<br /><span className="text-[#efc66e]">किशुनीखेड़ा में</span></> : <>Welcome to<br /><span className="text-[#efc66e]">Kishunikhera</span></>}
            </h1>
            <p className="mt-5 font-heading text-xl italic text-white/90 md:text-2xl">
              {hi ? "धन्कौली, उन्नाव" : "Dhankoli, Unnao"}
            </p>
            <p className="mt-6 max-w-xl text-sm leading-8 text-white/80 md:text-base">
              {hi ? "परंपराओं से जुड़ा, अपनी मिट्टी की खुशबू और लोगों के अपनापन से भरा हमारा गाँव।" : "Rooted in Tradition. Connected to the World. A place where stories are shared and every path leads back home."}
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <a href="#about" className="inline-flex items-center gap-3 rounded-full bg-[#dca943] px-7 py-4 text-xs font-bold text-[#18271f] transition hover:bg-white">
                {hi ? "हमारे गाँव को जानें" : "Explore Our Village"} <ArrowRight size={16} />
              </a>
              <a href="#gallery" className="inline-flex items-center gap-3 rounded-full border border-white/60 bg-white/10 px-7 py-4 text-xs font-semibold text-white backdrop-blur transition hover:bg-white hover:text-forest">
                {hi ? "गैलरी देखें" : "View Gallery"} <Camera size={16} />
              </a>
            </div>
          </div>
        </div>

        <div className="absolute bottom-8 left-0 right-0 z-10 mx-auto flex max-w-[1240px] items-center justify-between px-6 text-[10px] text-white md:px-10">
          <span className="flex items-center gap-2"><MapPin size={15} className="text-[#efc66e]" /> Kishunikhera, Dhankoli, Unnao</span>
          <a href="#about" className="hidden items-center gap-2 tracking-[2px] sm:flex">SCROLL TO DISCOVER <ArrowDown size={14} /></a>
        </div>
      </section>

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
                {hi ? "किशुनीखेड़ा, धन्कौली, उन्नाव, उत्तर प्रदेश में हमारा अपना गाँव है। इसकी पहचान यहाँ की गलियों, खेतों, त्योहारों और लोगों के अपनापन से है। यह डिजिटल मंच हमारे गाँव की कहानी, संस्कृति और यादों को दुनिया तक पहुँचाने की एक कोशिश है।" : "Kishunikhera is our home in Dhankoli, Unnao, Uttar Pradesh. This digital space is an effort to share our village's identity, stories, culture and memories with the world."}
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

          <div className="mt-20 grid grid-cols-2 gap-4 md:grid-cols-4">
            {[
              [Landmark, "01", hi ? "हमारा गाँव" : "Our Village"],
              [Camera, "∞", hi ? "अनगिनत यादें" : "Memories"],
              [Heart, "♥", hi ? "अपना परिवार" : "Community"],
              [MapPin, "UP", hi ? "उत्तर प्रदेश" : "Uttar Pradesh"],
            ].map(([Icon, value, label]) => (
              <div key={label} className="rounded-2xl border border-[#e9e1d2] bg-white p-7 text-center shadow-sm">
                <Icon className="mx-auto mb-3 text-[#b78a36]" size={22} />
                <p className="font-heading text-3xl font-bold text-forest">{value}</p>
                <p className="mt-2 text-xs text-[#66736a]">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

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
                : "A glimpse of the roads and routes of Kishunikhera through local photographs."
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
              : "Photographs contributed from Kishunikhera village."}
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



      {/* 03 LIFE IN VILLAGE */}
      <section id="life" className="bg-[#f3eddf] px-5 py-24 md:py-28">
        <div className="mx-auto max-w-[1180px]">
          <SectionHeading number="03" eyebrow={hi ? "हमारी जीवनशैली" : "Everyday village life"} title={hi ? "गाँव की ज़िंदगी, अपने अंदाज़ में।" : "Life in Kishunikhera."} subtitle={hi ? "लोग, खेत, घर और रोज़मर्रा की छोटी-छोटी खुशियाँ।" : "The everyday moments, familiar faces and simple experiences that make a village feel like home."} />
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

      {/* 06 GALLERY */}
      <section id="gallery" className="px-5 py-24 md:py-28">
        <div className="mx-auto max-w-[1180px]">
          <SectionHeading number="05" eyebrow={hi ? "तस्वीरों में गाँव" : "Frames of home"} title={hi ? "पल, यादें और हमारा गाँव।" : "Moments & Memories."} subtitle={hi ? "तस्वीरों के ज़रिए अपने गाँव की खूबसूरती को महसूस करें।" : "A visual collection celebrating the beauty and everyday life of our home."} />
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
            <img src={photos.hero} alt="Fields" className="col-span-2 h-64 w-full rounded-2xl object-cover md:h-[360px]" loading="lazy" />
            <img src={photos.nature} alt="Countryside" className="h-64 w-full rounded-2xl object-cover md:h-[360px]" loading="lazy" />
            <img src={photos.home} alt="Architecture" className="h-64 w-full rounded-2xl object-cover md:h-[360px]" loading="lazy" />
            <img src={photos.road} alt="Local life" className="h-48 w-full rounded-2xl object-cover md:h-64" loading="lazy" />
            <img src={photos.fields} alt="Green fields" className="h-48 w-full rounded-2xl object-cover md:h-64" loading="lazy" />
            <img src={photos.travel} alt="Landscape" className="col-span-2 h-48 w-full rounded-2xl object-cover md:h-64" loading="lazy" />
          </div>
          <div className="mt-7 flex items-center justify-center gap-2 text-xs text-stone-500"><Images size={16} /> {hi ? "डेमो गैलरी — वास्तविक तस्वीरें जल्द जोड़ी जाएँगी।" : "Preview gallery — real photographs coming soon."}</div>
        </div>
      </section>

      {/* 07 HISTORY */}
      {/* <section id="history" className="bg-[#f3eddf] px-5 py-24 md:py-28">
        <div className="mx-auto max-w-[1180px]">
          <SectionHeading number="06" eyebrow={hi ? "हमारी कहानी" : "Our journey"} title={hi ? "गाँव की कहानी, आगे बढ़ती रहे।" : "A story that keeps growing."} subtitle={hi ? "हर पीढ़ी अपने साथ यादें, अनुभव और बदलाव लेकर आती है।" : "Every generation adds new memories, experiences and chapters to the story of a place."} />
          <div className="grid gap-10 md:grid-cols-2 md:items-center">
            <img src={photos.village} alt="Rural landscape" className="h-[340px] w-full rounded-2xl object-cover md:h-[420px]" loading="lazy" />
            <div className="border-l-2 border-[#c69a43] pl-7">
              {[
                ["The Past", "Memories and stories preserved by generations.", "बीती पीढ़ियों की यादें और कहानियाँ।"],
                ["The Present", "People, community and everyday village life.", "आज के लोग, समुदाय और रोज़मर्रा का जीवन।"],
                ["The Future", "A shared vision for the next generation.", "आने वाली पीढ़ियों के लिए एक साझा सपना।"],
              ].map(([title, text, htext], i) => (
                <div key={title} className="relative mb-10 last:mb-0">
                  <span className="absolute -left-[35px] top-1 h-4 w-4 rounded-full border-4 border-[#f3eddf] bg-[#b78a36]" />
                  <span className="text-[10px] font-bold tracking-[2px] text-[#a57928]">0{i + 1} / OUR STORY</span>
                  <h3 className="mt-2 font-heading text-2xl font-bold text-forest">{hi ? ["अतीत", "वर्तमान", "भविष्य"][i] : title}</h3>
                  <p className="mt-2 text-sm leading-7 text-[#66736a]">{hi ? htext : text}</p>
                </div>
              ))}
              <p className="mt-8 text-xs text-stone-500">{hi ? "वास्तविक ऐतिहासिक घटनाएँ और तारीखें स्थानीय जानकारी मिलने पर जोड़ी जाएँगी।" : "Specific historical events and dates will be added after gathering verified local information."}</p>
            </div>
          </div>
        </div>
      </section> */}



      {/* 07 HISTORY */}
      <section id="history" className="bg-[#f3eddf] px-5 py-24 md:py-32">
        <div className="mx-auto max-w-[1180px]">

          {/* HISTORY HEADER */}
          <div className="mb-16 max-w-3xl">
            <span className="text-[10px] font-bold uppercase tracking-[3px] text-[#a57928]">
              06 — {hi ? "हमारी पहचान, हमारा इतिहास" : "OUR IDENTITY & HISTORY"}
            </span>

            <h2 className="mt-5 font-heading text-4xl font-bold leading-tight text-forest-dark sm:text-5xl md:text-6xl">
              {hi
                ? "किशुनीखेड़ा — हमारी पहचान, हमारा इतिहास"
                : "Kishunikhera — Our Identity, Our History"}
            </h2>

            <p className="mt-5 font-heading text-lg italic text-[#a57928] md:text-xl">
              {hi
                ? "मिट्टी से जुड़ी जड़ें, विरासत से जुड़ी पहचान।"
                : "Roots connected to the soil, an identity shaped by heritage."}
            </p>
          </div>

          {/* ABOUT OUR VILLAGE */}
          <div className="grid gap-10 md:grid-cols-2 md:items-center">
            <div className="relative">
              <img
                src="/images/kishunikhera-road-01.jpeg"
                alt={hi ? "किशुनीखेड़ा गाँव का रास्ता" : "A road in Kishunikhera village"}
                loading="lazy"
                className="h-[340px] w-full rounded-2xl object-cover shadow-xl md:h-[470px]"
              />

              <div className="absolute bottom-5 left-5 rounded-xl bg-[#fffdf8]/95 px-5 py-4 shadow-lg">
                <p className="font-heading text-xl font-bold text-forest">
                  Kishunikhera
                </p>
                <p className="mt-1 text-[10px] tracking-[2px] text-stone-500">
                  DHANKOLI · UNNAO
                </p>
              </div>
            </div>

            <div>
              <span className="text-[10px] font-bold tracking-[2.5px] text-[#a57928]">
                {hi ? "हमारा गाँव" : "ABOUT OUR VILLAGE"}
              </span>

              <h3 className="mt-4 font-heading text-3xl font-bold text-forest md:text-4xl">
                {hi ? "अपनी मिट्टी से जुड़ी एक पहचान।" : "An identity rooted in our homeland."}
              </h3>

              <p className="mt-6 text-sm leading-8 text-[#66736a]">
                {hi
                  ? "उत्तर प्रदेश के उन्नाव जिले के सुमेरपुर क्षेत्र में स्थित धनकौली ग्राम पंचायत से जुड़ा किशुनीखेड़ा, जिसे स्थानीय रूप से कसुनी खेड़ा भी कहा जाता है, हमारी मिट्टी और हमारी पहचान का हिस्सा है।"
                  : "Kishunikhera, also locally known as Kasuni Khera, is associated with Dhankauli Gram Panchayat in the Sumerpur area of Unnao district, Uttar Pradesh. It is a part of our homeland and our identity."}
              </p>

              <p className="mt-4 text-sm leading-8 text-[#66736a]">
                {hi
                  ? "खेतों, ग्रामीण रास्तों, पारिवारिक रिश्तों और आपसी भाईचारे से सजा यह गाँव अपनी परंपराओं और सादगीपूर्ण जीवनशैली के लिए जाना जाता है। यहाँ की पहचान केवल इसकी भौगोलिक स्थिति से नहीं, बल्कि यहाँ रहने वाले लोगों, उनके संस्कारों और अपनी जन्मभूमि से जुड़े लगाव से बनती है।"
                  : "Surrounded by fields, rural roads, family relationships and a spirit of togetherness, this village reflects its traditions and simple way of life. Its identity is shaped not only by its geographical location, but also by its people, their values and their deep attachment to their birthplace."}
              </p>
            </div>
          </div>

          {/* HISTORY INTRO */}

          {/* HISTORY INTRO */}
          <div className="mt-24 mb-12 max-w-3xl">
            <span className="text-[10px] font-bold tracking-[3px] text-[#a57928]">
              {hi ? "इतिहास के पन्नों से" : "A JOURNEY THROUGH HISTORY"}
            </span>

            <h3 className="mt-4 font-heading text-3xl font-bold text-forest-dark md:text-4xl">
              {hi ? "उन्नाव का इतिहास" : "History of Unnao"}
            </h3>

            <p className="mt-4 text-sm leading-8 text-[#66736a]">
              {hi
                ? "किशुनीखेड़ा की क्षेत्रीय पहचान को समझने के लिए उन्नाव के इतिहास को जानना भी महत्वपूर्ण है।"
                : "Understanding the history of Unnao is also important to understanding the regional identity of Kishunikhera."}
            </p>
          </div>

          {/* HISTORICAL TIMELINE */}
          <div className="relative ml-3 border-l-2 border-[#c69a43] pl-7 md:ml-8 md:pl-12">

            {/* 01 - HISTORY OF UNNAO */}
            <article className="relative pb-14">
              <span className="absolute -left-[37px] top-1 h-4 w-4 rounded-full border-4 border-[#f3eddf] bg-[#b78a36] md:-left-[53px]" />

              <span className="text-[10px] font-bold tracking-[2px] text-[#a57928]">
                01 — {hi ? "उन्नाव का इतिहास" : "HISTORY OF UNNAO"}
              </span>

              <h4 className="mt-3 font-heading text-2xl font-bold text-forest md:text-3xl">
                {hi ? "कोसल से अवध तक" : "From Kosala to Awadh"}
              </h4>

              <p className="mt-5 max-w-3xl text-sm leading-8 text-[#66736a]">
                {hi
                  ? "प्राचीन काल में वर्तमान उन्नाव क्षेत्र कोसल प्रदेश का हिस्सा था, जो आगे चलकर अवध के अंतर्गत आया। यह क्षेत्र अपनी ऐतिहासिक, सांस्कृतिक और धार्मिक विरासत के लिए जाना जाता है।"
                  : "In ancient times, the present-day Unnao region was part of the Kosala region, which later became part of Awadh. This region is known for its historical, cultural and religious heritage."}
              </p>

              <p className="mt-4 max-w-3xl text-sm leading-8 text-[#66736a]">
                {hi
                  ? "उन्नाव नगर की स्थापना से जुड़ी ऐतिहासिक परंपरा के अनुसार, लगभग 12वीं शताब्दी में चौहान राजपूत गोदो सिंह ने यहाँ के जंगलों को साफ कर 'सवाई गोदो' नामक बस्ती बसाई थी। बाद में इस स्थान का नाम उन्नाव पड़ा।"
                  : "According to the historical tradition associated with the founding of Unnao town, around the 12th century, Chauhan Rajput Godo Singh cleared the forests here and established a settlement called 'Sawai Godo'. Later, the place came to be known as Unnao."}
              </p>
            </article>

            {/* 02 - BAISWARA & BAIS RAJPUT HERITAGE */}
            <article className="relative pb-16">

              <span className="absolute -left-[37px] top-1 h-4 w-4 rounded-full border-4 border-[#f3eddf] bg-[#b78a36] md:-left-[53px]" />

              <span className="text-[10px] font-bold tracking-[2px] text-[#a57928]">
                02 — {hi ? "बैसवाड़ा की विरासत" : "THE BAIS RAJPUT HERITAGE"}
              </span>

              <h4 className="mt-3 font-heading text-2xl font-bold text-forest md:text-3xl">
                {hi
                  ? "बैसवाड़ा की विरासत और बैस ठाकुरों का इतिहास"
                  : "The Heritage and History of Bais Rajputs"}
              </h4>

              <p className="mt-4 font-heading text-base italic text-[#a57928]">
                {hi
                  ? "सूर्यवंशी परंपरा • ऐतिहासिक बैसवाड़ा • गौरवशाली विरासत"
                  : "Suryavanshi Tradition • Historic Baiswara • Ancestral Heritage"}
              </p>

              <p className="mt-6 max-w-3xl text-sm leading-8 text-[#66736a]">
                {hi
                  ? "बैस ठाकुर, जिन्हें बैस राजपूत के नाम से भी जाना जाता है, उत्तर भारत के ऐतिहासिक राजपूत समुदायों में एक महत्वपूर्ण स्थान रखते हैं। इनका इतिहास अवध की ऐतिहासिक धरती, बैसवाड़ा की विरासत और पीढ़ियों से चली आ रही पारिवारिक परंपराओं से जुड़ा हुआ है।"
                  : "Bais Thakurs, also known as Bais Rajputs, hold an important place among the historic Rajput communities of North India. Their history is connected with the historic land of Awadh, the heritage of Baiswara and generations of family traditions."}
              </p>

              <p className="mt-4 max-w-3xl text-sm leading-8 text-[#66736a]">
                {hi
                  ? "बैसवाड़ा उत्तर प्रदेश के अवध क्षेत्र का एक ऐतिहासिक भूभाग रहा है, जिसमें वर्तमान उन्नाव और रायबरेली के कई हिस्से शामिल माने जाते हैं। यह क्षेत्र बैस राजपूतों की ऐतिहासिक पहचान, क्षेत्रीय प्रभाव और पारंपरिक विरासत के लिए जाना जाता है।"
                  : "Baiswara has historically been a region of Awadh in Uttar Pradesh, associated with several parts of present-day Unnao and Rae Bareli. It is known for its connection with Bais Rajput heritage and regional history."}
              </p>

              {/* EXPANDABLE BAIS HERITAGE DETAILS */}
              {showFullHistory && (
                <>
                  {/* HERITAGE HIGHLIGHTS */}
                  <div className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-4">
                    {[
                      {
                        label: hi ? "समुदाय" : "COMMUNITY",
                        value: hi ? "बैस ठाकुर" : "Bais Rajput",
                        icon: "⚜",
                      },
                      {
                        label: hi ? "वंश" : "LINEAGE",
                        value: hi ? "सूर्यवंशी" : "Suryavanshi",
                        icon: "☀",
                      },
                      {
                        label: hi ? "गोत्र" : "GOTRA",
                        value: hi ? "भारद्वाज" : "Bharadwaj",
                        icon: "ॐ",
                      },
                      {
                        label: hi ? "ऐतिहासिक क्षेत्र" : "HISTORIC REGION",
                        value: "Baiswara",
                        icon: "🏛",
                      },
                    ].map((item) => (
                      <div
                        key={item.label}
                        className="rounded-xl border border-[#dfd2b8] bg-[#fffdf8] p-4 text-center transition-transform duration-300 hover:-translate-y-1"
                      >
                        <span className="text-2xl text-[#a57928]">
                          {item.icon}
                        </span>

                        <p className="mt-3 text-[9px] font-bold tracking-[1.5px] text-[#a57928]">
                          {item.label}
                        </p>

                        <p className="mt-2 font-heading text-base font-bold text-forest md:text-lg">
                          {item.value}
                        </p>
                      </div>
                    ))}
                  </div>

                  {/* LINEAGE */}
                  <div className="mt-12 max-w-3xl">
                    <h5 className="font-heading text-xl font-bold text-forest md:text-2xl">
                      {hi
                        ? "सूर्यवंशी परंपरा और भारद्वाज गोत्र"
                        : "Suryavanshi Lineage & Bharadwaj Gotra"}
                    </h5>

                    <p className="mt-4 text-sm leading-8 text-[#66736a]">
                      {hi
                        ? "बैस राजपूतों की पारंपरिक वंश पहचान सूर्यवंशी मानी जाती है। सूर्यवंशी परंपरा का संबंध भगवान सूर्य और प्राचीन इक्ष्वाकु वंश से जोड़ा जाता है। बैस राजपूतों की उत्पत्ति से जुड़ी वंश परंपराओं में राजा शालिवाहन का नाम भी मिलता है।"
                        : "Bais Rajputs are traditionally associated with the Suryavanshi lineage, connected with the Sun and the ancient Ikshvaku dynasty. King Shalivahan is also mentioned in some traditional accounts of Bais Rajput ancestry."}
                    </p>

                    <p className="mt-4 text-sm leading-8 text-[#66736a]">
                      {hi
                        ? "वंशावली संबंधी परंपराओं में बैस राजपूतों का गोत्र भारद्वाज बताया जाता है, जिसका संबंध महर्षि भारद्वाज से माना जाता है।"
                        : "Some genealogical traditions identify the Bharadwaj gotra with Bais Rajputs, associated with the ancient sage Maharishi Bharadwaj."}
                    </p>

                    <div className="mt-5 rounded-xl border-l-4 border-[#b78a36] bg-[#fffdf8] p-5">
                      <p className="font-heading text-base italic leading-7 text-forest">
                        {hi
                          ? "सूर्यवंशी वंश और भारद्वाज गोत्र — बैस ठाकुरों की पारंपरिक वंश पहचान के दो महत्वपूर्ण परिचय हैं।"
                          : "Suryavanshi lineage and Bharadwaj gotra are two important elements of traditional Bais Rajput identity."}
                      </p>
                    </div>
                  </div>

                  {/* HISTORICAL FIGURES */}
                  <div className="mt-12 max-w-3xl">
                    <h5 className="font-heading text-xl font-bold text-forest md:text-2xl">
                      {hi
                        ? "बैसवाड़ा का उदय और ऐतिहासिक पूर्वज"
                        : "The Rise of Baiswara & Its Historical Ancestors"}
                    </h5>

                    <p className="mt-4 text-sm leading-8 text-[#66736a]">
                      {hi
                        ? "बैसवाड़ा के इतिहास में अभयचंद बैस का नाम विशेष रूप से उल्लेखनीय है। ऐतिहासिक परंपराओं के अनुसार, उनका संबंध दौंडिया खेड़ा से था। उनके वंशजों ने अवध के इस क्षेत्र में अपना प्रभाव स्थापित किया और बैसवाड़ा की ऐतिहासिक पहचान को मजबूत बनाया।"
                        : "Abhaychand Bais holds a notable place in traditional accounts of Baiswara. Historical traditions associate him with Daundia Khera, and his descendants are linked with the establishment of Bais Rajput influence in the region."}
                    </p>

                    <div className="mt-6 rounded-xl bg-forest p-6 md:p-8">
                      <span className="text-[9px] font-bold tracking-[2px] text-[#efc66e]">
                        {hi ? "ऐतिहासिक व्यक्तित्व" : "HISTORICAL FIGURE"}
                      </span>

                      <h6 className="mt-3 font-heading text-2xl font-bold text-white">
                        {hi ? "राजा तिलोकचंद बैस" : "Raja Tilokchand Bais"}
                      </h6>

                      <p className="mt-4 text-sm leading-8 text-white/75">
                        {hi
                          ? "बैसवाड़ा के इतिहास में राजा तिलोकचंद बैस का भी महत्वपूर्ण स्थान है। उन्हें अभयचंद के वंश से जोड़ा जाता है। उनके शासन और प्रभाव से बैस राजपूतों की क्षेत्रीय पहचान और अधिक मजबूत हुई।"
                          : "Raja Tilokchand Bais also holds an important place in Baiswara's traditional history. He is associated with the lineage of Abhaychand, and his influence is linked with the growth of Bais Rajput identity in the region."}
                      </p>

                      <p className="mt-4 text-xs font-semibold tracking-wide text-[#efc66e]">
                        {hi
                          ? "दौंडिया खेड़ा — एक महत्वपूर्ण ऐतिहासिक केंद्र"
                          : "Daundia Khera — An Important Historical Centre"}
                      </p>
                    </div>
                  </div>

                  {/* AWADH ERA */}
                  <div className="mt-12 max-w-3xl">
                    <h5 className="font-heading text-xl font-bold text-forest md:text-2xl">
                      {hi
                        ? "अवध के शासनकाल में बैस राजपूत"
                        : "Bais Rajputs During the Awadh Era"}
                    </h5>

                    <p className="mt-4 text-sm leading-8 text-[#66736a]">
                      {hi
                        ? "मुगल और अवध के नवाबी काल में बैस राजपूत इस क्षेत्र के कई हिस्सों में प्रभावशाली जमींदारों, तालुकेदारों और स्थानीय शासकों के रूप में जाने जाते थे। क्षेत्र की सामाजिक, राजनीतिक और सांस्कृतिक व्यवस्था में उनकी महत्वपूर्ण भूमिका रही।"
                        : "During the Mughal and Nawabi periods of Awadh, Bais Rajputs were known in several parts of the region as influential landholders, taluqdars and local leaders. They played an important role in the region's social and political life."}
                    </p>
                  </div>

                  {/* 1857 FREEDOM STRUGGLE */}
                  <div className="mt-10 rounded-2xl border border-[#dfd2b8] bg-[#fffdf8] p-6 md:p-8">
                    <span className="text-[10px] font-bold tracking-[2px] text-[#a57928]">
                      1857 — {hi ? "स्वतंत्रता संग्राम" : "THE FREEDOM STRUGGLE"}
                    </span>

                    <h5 className="mt-3 font-heading text-2xl font-bold text-forest md:text-3xl">
                      {hi
                        ? "राणा बेनी माधव सिंह"
                        : "Rana Beni Madho Singh"}
                    </h5>

                    <p className="mt-4 text-sm leading-8 text-[#66736a]">
                      {hi
                        ? "1857 का स्वतंत्रता संग्राम बैसवाड़ा के इतिहास का एक महत्वपूर्ण अध्याय है। इस संघर्ष में क्षेत्र के कई स्थानीय नेताओं ने अंग्रेजी शासन के विरुद्ध आवाज उठाई। इनमें राणा बेनी माधव सिंह का नाम विशेष रूप से उल्लेखनीय है। वे शंकरपुर के प्रमुख तालुकेदार थे और 1857 के विद्रोह में अंग्रेजी शासन के विरुद्ध संघर्ष करने वाले प्रमुख क्षेत्रीय नेताओं में शामिल थे।"
                        : "The freedom struggle of 1857 is an important chapter in Baiswara's history. Among the regional leaders who resisted British rule was Rana Beni Madho Singh, a prominent taluqdar of Shankarpur who took part in the uprising against British authority."}
                    </p>
                  </div>

                  {/* KISHUNIKHERA CONNECTION */}
                  <div className="mt-12 max-w-3xl">
                    <h5 className="font-heading text-xl font-bold text-forest md:text-2xl">
                      {hi
                        ? "किशुनीखेड़ा और हमारी विरासत"
                        : "Kishunikhera & Our Heritage"}
                    </h5>

                    <p className="mt-4 text-sm leading-8 text-[#66736a]">
                      {hi
                        ? "किशुनीखेड़ा में भी बैस ठाकुर परिवारों की उपस्थिति गाँव की सामाजिक और सांस्कृतिक पहचान का एक महत्वपूर्ण हिस्सा है। यहाँ की पीढ़ियों से जुड़ी यादें, पारिवारिक संस्कार और अपनी जन्मभूमि के प्रति लगाव इस विरासत को आगे बढ़ाते हैं।"
                        : "Bais Thakur families are also an important part of Kishunikhera's social and cultural identity. Generational memories, family traditions and attachment to the birthplace continue to carry this heritage forward."}
                    </p>
                  </div>

                  {/* CLOSING HIGHLIGHT */}
                  <div className="mt-10 rounded-2xl bg-forest px-6 py-8 text-center md:px-10 md:py-10">
                    <span className="text-3xl">☀</span>

                    <h5 className="mt-4 font-heading text-2xl font-bold leading-relaxed text-white md:text-3xl">
                      {hi
                        ? "बैसवाड़ा की धरती, सूर्यवंशी परंपरा और अपनी जड़ों से जुड़ा गौरव।"
                        : "The Land of Baiswara, Suryavanshi Tradition and Pride in Our Roots."}
                    </h5>

                    <p className="mt-4 text-xs tracking-[2px] text-[#efc66e]">
                      {hi
                        ? "हमारी विरासत • हमारी पहचान"
                        : "OUR HERITAGE • OUR IDENTITY"}
                    </p>
                  </div>
                </>
              )}

              {/* READ FULL HISTORY BUTTON */}
              <button
                type="button"
                onClick={() => setShowFullHistory((prev) => !prev)}
                aria-expanded={showFullHistory}
                className="mt-8 inline-flex items-center gap-2 rounded-full bg-forest px-6 py-3 text-xs font-bold tracking-wide text-white transition hover:bg-[#244f3a]"
              >
                {showFullHistory
                  ? (hi ? "कम दिखाएँ" : "Show Less")
                  : (hi ? "पूरा इतिहास पढ़ें" : "Read Full History")}

                <ArrowDown
                  size={16}
                  className={`transition-transform duration-300 ${showFullHistory ? "rotate-180" : ""
                    }`}
                />
              </button>
            </article>

            {/* EXPANDABLE REGIONAL HISTORY */}
            {showFullHistory && (
              <>
                {/* 03 - AWADH HERITAGE */}
                <article className="relative pb-14">
                  <span className="absolute -left-[37px] top-1 h-4 w-4 rounded-full border-4 border-[#f3eddf] bg-[#b78a36] md:-left-[53px]" />

                  <span className="text-[10px] font-bold tracking-[2px] text-[#a57928]">
                    03 — {hi ? "अवध की विरासत" : "THE HERITAGE OF AWADH"}
                  </span>

                  <h4 className="mt-3 font-heading text-2xl font-bold text-forest md:text-3xl">
                    {hi ? "अवध की धरती और हमारी विरासत" : "The Heritage of Awadh"}
                  </h4>

                  <p className="mt-5 max-w-3xl text-sm leading-8 text-[#66736a]">
                    {hi
                      ? "अवध की धरती अपनी समृद्ध संस्कृति, लोक परंपराओं, भाषा, साहित्य और सामाजिक जीवन के लिए प्रसिद्ध रही है।"
                      : "The land of Awadh has long been renowned for its rich culture, folk traditions, languages, literature and social life."}
                  </p>

                  <p className="mt-4 max-w-3xl text-sm leading-8 text-[#66736a]">
                    {hi
                      ? "उन्नाव भी इसी ऐतिहासिक और सांस्कृतिक क्षेत्र का महत्वपूर्ण हिस्सा रहा है। यहाँ के ग्रामीण समाज में खेती-किसानी, पारिवारिक संबंध, लोक रीति-रिवाज और सामुदायिक जीवन की परंपराएँ लंबे समय से महत्वपूर्ण रही हैं।"
                      : "Unnao has also been an important part of this historical and cultural region. Agriculture, family relationships, folk customs and community life have long been important traditions in its rural society."}
                  </p>

                  <p className="mt-4 max-w-3xl text-sm leading-8 text-[#66736a]">
                    {hi
                      ? "इसी क्षेत्रीय विरासत से किशुनीखेड़ा जैसे गाँवों की सांस्कृतिक पहचान भी जुड़ी हुई है।"
                      : "The cultural identity of villages like Kishunikhera is also connected with this regional heritage."}
                  </p>
                </article>

                {/* 04 - FREEDOM STRUGGLE */}
                <article className="relative pb-14">
                  <span className="absolute -left-[37px] top-1 h-4 w-4 rounded-full border-4 border-[#f3eddf] bg-[#b78a36] md:-left-[53px]" />

                  <span className="text-[10px] font-bold tracking-[2px] text-[#a57928]">
                    04 — 1857
                  </span>

                  <h4 className="mt-3 font-heading text-2xl font-bold text-forest md:text-3xl">
                    {hi ? "1857 की क्रांति और उन्नाव" : "Unnao in the Freedom Struggle"}
                  </h4>

                  <p className="mt-5 max-w-3xl text-sm leading-8 text-[#66736a]">
                    {hi
                      ? "1857 का स्वतंत्रता संग्राम उन्नाव के इतिहास का एक महत्वपूर्ण अध्याय है। इस क्षेत्र में भी अंग्रेजी शासन के विरुद्ध संघर्ष हुआ। 1857 के बाद प्रशासनिक व्यवस्था में बदलाव आए और उन्नाव एक अलग जिला प्रशासनिक इकाई के रूप में स्थापित हुआ।"
                      : "The freedom struggle of 1857 is an important chapter in the history of Unnao. This region also witnessed resistance against British rule. Following the events of 1857, administrative changes took place and Unnao was established as a separate district administrative unit."}
                  </p>

                  <p className="mt-4 max-w-3xl text-sm leading-8 text-[#66736a]">
                    {hi
                      ? "वर्ष 1869 में जिले का विस्तार हुआ और उन्नाव नगर को नगरपालिका का दर्जा मिला।"
                      : "In 1869, the district expanded and Unnao town was granted municipal status."}
                  </p>
                </article>
              </>
            )}
          </div>


          {/* LANGUAGE & CULTURE */}
          <div className="mt-16 overflow-hidden rounded-3xl bg-forest">
            <div className="grid md:grid-cols-2">
              <div className="p-8 md:p-12 lg:p-14">
                <span className="text-[10px] font-bold tracking-[3px] text-[#efc66e]">
                  05 — {hi ? "हमारी भाषा और संस्कृति" : "LANGUAGE & CULTURE"}
                </span>

                <h3 className="mt-5 font-heading text-3xl font-bold leading-tight text-white md:text-4xl">
                  {hi
                    ? "बोलियों में अपनापन, परंपराओं में हमारी पहचान।"
                    : "Our Language, Our Culture, Our Identity."}
                </h3>

                <p className="mt-6 text-sm leading-8 text-white/75">
                  {hi
                    ? "किशुनीखेड़ा और आसपास का क्षेत्र अवधी और बैसवारी की सांस्कृतिक परंपराओं से जुड़ा है। हिंदी भी यहाँ के दैनिक जीवन और संवाद का महत्वपूर्ण माध्यम है।"
                    : "Kishunikhera and the surrounding region are connected with the cultural traditions of Awadhi and Baiswari. Hindi is also an important medium of everyday communication and life here."}
                </p>

                <p className="mt-4 text-sm leading-8 text-white/75">
                  {hi
                    ? "यहाँ की ग्रामीण संस्कृति में त्योहार, पारिवारिक संस्कार, लोकगीत, खेती-किसानी, आपसी सहयोग और सामाजिक मेल-जोल का विशेष महत्व है।"
                    : "Festivals, family traditions, folk songs, agriculture, mutual cooperation and social gatherings hold special importance in the rural culture of this region."}
                </p>
              </div>

              <div className="relative min-h-[280px] md:min-h-full">
                <img
                  src={photos.village}
                  alt={hi ? "ग्रामीण जीवन और संस्कृति" : "Rural life and culture"}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-forest/70 via-forest/20 to-transparent md:bg-gradient-to-l" />

                <div className="absolute inset-0 flex flex-col justify-end p-8 md:p-10">
                  <p className="font-heading text-2xl font-bold text-white">
                    {hi ? "अवध की सांस्कृतिक धरोहर" : "The Cultural Heritage of Awadh"}
                  </p>
                  <p className="mt-2 text-xs tracking-[2px] text-white/70">
                    AWADHI · BAISWARI · HINDI
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* OUR ROOTS */}
          <div className="mx-auto mt-24 max-w-3xl text-center">
            <span className="text-[10px] font-bold tracking-[3px] text-[#a57928]">
              06 — {hi ? "हमारी मिट्टी, हमारी पहचान" : "OUR ROOTS, OUR PRIDE"}
            </span>

            <h3 className="mt-5 font-heading text-3xl font-bold leading-tight text-forest-dark md:text-5xl">
              {hi
                ? "हमारी मिट्टी, हमारी पहचान।"
                : "Our Roots. Our Identity."}
            </h3>

            <p className="mt-7 text-sm leading-8 text-[#66736a]">
              {hi
                ? "हर गाँव की अपनी एक कहानी होती है। किशुनीखेड़ा की पहचान भी यहाँ के लोगों, परिवारों, परंपराओं और पीढ़ियों से जुड़ी यादों में बसती है।"
                : "Every village has a story of its own. The identity of Kishunikhera lives in its people, families, traditions and memories connected across generations."}
            </p>

            <p className="mt-4 text-sm leading-8 text-[#66736a]">
              {hi
                ? "हमारी मिट्टी से हमारा रिश्ता, हमारी संस्कृति से हमारा जुड़ाव और अपने गाँव के प्रति हमारा गर्व ही किशुनीखेड़ा की असली पहचान है।"
                : "Our connection with the land, our attachment to our culture and our pride in our village define the true identity of Kishunikhera."}
            </p>

            <div className="mt-10 rounded-2xl border border-[#d8c9a9] bg-[#fffdf8] px-6 py-9 shadow-sm">
              <span className="text-2xl">🌳</span>

              <h4 className="mt-4 font-heading text-2xl font-bold leading-relaxed text-forest md:text-3xl">
                {hi
                  ? "किशुनीखेड़ा — हमारी जड़ें, हमारा गौरव, हमारा घर।"
                  : "Kishunikhera — Our Roots, Our Pride, Our Home."}
              </h4>
            </div>
          </div>

        </div>
      </section>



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

      {/* 10 LOCATION */}
      <section id="location" className="px-5 py-24 md:py-28">
        <div className="mx-auto grid max-w-[1180px] gap-10 md:grid-cols-2 md:items-center">
          <div>
            <SectionHeading number="09" eyebrow={hi ? "हम तक पहुँचें" : "Find your way"} title={hi ? "हर रास्ता घर की ओर।" : "Every road leads home."} subtitle={hi ? "किशुनीखेड़ा, धन्कौली, उन्नाव, उत्तर प्रदेश, भारत।" : "Kishunikhera, Dhankoli, Unnao, Uttar Pradesh, India."} />
            <div className="space-y-4 text-sm text-[#66736a]">
              <p className="flex items-center gap-3"><MapPin size={18} className="text-[#a57928]" /> Dhankoli, Unnao, Uttar Pradesh</p>
              <p className="flex items-center gap-3"><Compass size={18} className="text-[#a57928]" /> 26.197363° N, 80.706356° E</p>
            </div>
            <a href="https://maps.app.goo.gl/Kr4hoCDX6Rpm1nn59" target="_blank" rel="noreferrer" className="mt-8 inline-flex items-center gap-3 rounded-full bg-forest px-7 py-4 text-xs font-bold text-white transition hover:bg-[#b78a36]">
              {hi ? "Google Maps पर देखें" : "Open Google Maps"} <ArrowRight size={16} />
            </a>
          </div>
          <a href="https://maps.app.goo.gl/Kr4hoCDX6Rpm1nn59" target="_blank" rel="noreferrer" className="group relative block overflow-hidden rounded-2xl bg-[#e8e4d7]">
            <img src={photos.nature} alt="Countryside near Kishunikhera" loading="lazy" className="h-[330px] w-full object-cover transition duration-500 group-hover:scale-105 md:h-[410px]" />
            <div className="absolute inset-0 flex items-center justify-center bg-forest/25">
              <span className="rounded-full bg-white px-6 py-4 text-xs font-bold text-forest shadow-xl"><MapPin className="mr-2 inline" size={16} /> View location</span>
            </div>
          </a>
        </div>
      </section>

      {/* 11 SHARE YOUR STORY */}
      <section className="bg-white px-5 py-20">
        <div className="mx-auto max-w-[1180px] overflow-hidden rounded-3xl bg-[#f3eddf]">
          <div className="grid md:grid-cols-2">
            <div className="p-8 md:p-12 lg:p-16">
              <span className="text-[10px] font-bold tracking-[3px] text-[#a57928]">10 — ONE VILLAGE, ONE FAMILY</span>
              <h2 className="mt-5 font-heading text-3xl font-bold leading-tight text-forest md:text-4xl">
                {hi ? "मेरा गाँव, मेरी पहचान।" : "Mera Gaon, Meri Pehchaan."}
              </h2>
              <p className="mt-5 text-sm leading-8 text-[#66736a]">
                {hi ? "क्या आपके पास किशुनीखेड़ा की कोई तस्वीर, याद या कहानी है? इसे हमारे साथ साझा करें और गाँव की डिजिटल पहचान बनाने में योगदान दें।" : "Have a photograph, a memory or a story about Kishunikhera? Share it with us and help build our village's digital identity."}
              </p>
              <a href="mailto:hello@kishunikhera.in?subject=Kishunikhera%20website" className="mt-7 inline-flex items-center gap-3 rounded-full bg-[#dca943] px-7 py-4 text-xs font-bold text-[#18271f] transition hover:bg-forest hover:text-white">
                {hi ? "अपनी कहानी साझा करें" : "Share Your Story"} <ArrowRight size={16} />
              </a>
            </div>
            <div className="relative min-h-[280px]">
              <img src={photos.fields} alt="Open green countryside" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-r from-[#f3eddf]/20 to-transparent" />
            </div>
          </div>
        </div>
      </section>

      {/* 12 FAQ */}
      <section id="faq" className="px-5 py-24 md:py-28">
        <div className="mx-auto grid max-w-[1180px] gap-12 md:grid-cols-2">
          <div>
            <span className="text-[10px] font-bold tracking-[3px] text-[#a57928]">11 — FAQ</span>
            <h2 className="mt-5 font-heading text-4xl font-bold leading-tight text-forest md:text-5xl">
              {hi ? "कुछ ज़रूरी सवाल।" : "Good to know."}
            </h2>
            <p className="mt-5 max-w-sm text-sm leading-8 text-[#66736a]">
              {hi ? "किशुनीखेड़ा के बारे में कुछ सामान्य सवालों के जवाब।" : "A few helpful answers about Kishunikhera and this village website."}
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

      {/* FOOTER */}
      <footer id="contact" className="bg-[#08291d] px-5 pb-7 pt-16 text-white">
        <div className="mx-auto grid max-w-[1180px] grid-cols-2 gap-10 md:grid-cols-4">
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-3">
              <span className="text-3xl">🌳</span>
              <span className="font-heading text-2xl font-bold">Kishunikhera</span>
            </div>
            <p className="mt-5 text-sm leading-7 text-white/60">Dhankoli, Unnao<br />Uttar Pradesh, India</p>
            <p className="mt-5 font-heading text-sm italic text-[#efc66e]">Rooted in Tradition.<br />Connected to the World.</p>
          </div>
          <div>
            <h4 className="mb-5 font-bold text-[#efc66e]">Explore</h4>
            <div className="space-y-3 text-sm text-white/60">
              <a className="block hover:text-white" href="#home">Home</a>
              <a className="block hover:text-white" href="#about">About Village</a>
              <a className="block hover:text-white" href="#life">Village Life</a>
              <a className="block hover:text-white" href="#places">Nearby Places</a>
            </div>
          </div>
          <div>
            <h4 className="mb-5 font-bold text-[#efc66e]">Discover</h4>
            <div className="space-y-3 text-sm text-white/60">
              <a className="block hover:text-white" href="#culture">Culture</a>
              <a className="block hover:text-white" href="#gallery">Gallery</a>
              <a className="block hover:text-white" href="#history">Our Story</a>
              <a className="block hover:text-white" href="#development">Development</a>
            </div>
          </div>
          <div>
            <h4 className="mb-5 font-bold text-[#efc66e]">Get in touch</h4>
            <p className="text-sm leading-7 text-white/60">Have something to contribute?</p>
            <a href="mailto:hello@kishunikhera.in" className="mt-3 block break-all text-sm text-white hover:text-[#efc66e]">hello@kishunikhera.in</a>
            <a href="https://maps.app.goo.gl/Kr4hoCDX6Rpm1nn59" target="_blank" rel="noreferrer" className="mt-4 inline-flex items-center gap-2 text-xs text-[#efc66e]">Our location <ArrowRight size={14} /></a>
          </div>
        </div>

        <div className="mx-auto mt-14 max-w-[1180px] border-t border-white/15 pt-6 text-center text-[10px] leading-6 text-white/40">
          © 2026 Kishunikhera, Dhankoli, Unnao. Proud Village, Proud People.
          <br />
          A community website concept. Information is being collected and verified.
        </div>
      </footer>
    </main>
  );
}

export default App;
