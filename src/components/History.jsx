import { ArrowDown } from "lucide-react";
import { photos } from "./siteData";

export function History({ hi, showFullHistory, setShowFullHistory }) {
  return (
    <>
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
                : "Kishuni Khera — Our Identity, Our History"}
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
                alt={hi ? "किशुनीखेड़ा गाँव का रास्ता" : "A road in Kishuni Khera village"}
                loading="lazy"
                className="h-[340px] w-full rounded-2xl object-cover shadow-xl md:h-[470px]"
              />

              <div className="absolute bottom-5 left-5 rounded-xl bg-[#fffdf8]/95 px-5 py-4 shadow-lg">
                <p className="font-heading text-xl font-bold text-forest">
                  Kishuni Khera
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
                  : "Kishuni Khera (Kishunikhera), also locally known as Kasuni Khera, is associated with Dhankauli Gram Panchayat in the Sumerpur area of Unnao district, Uttar Pradesh. It is a part of our homeland and our identity."}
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
                : "Understanding the history of Unnao is also important to understanding the regional identity of Kishuni Khera."}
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
                        : "Kishuni Khera & Our Heritage"}
                    </h5>

                    <p className="mt-4 text-sm leading-8 text-[#66736a]">
                      {hi
                        ? "किशुनीखेड़ा में भी बैस ठाकुर परिवारों की उपस्थिति गाँव की सामाजिक और सांस्कृतिक पहचान का एक महत्वपूर्ण हिस्सा है। यहाँ की पीढ़ियों से जुड़ी यादें, पारिवारिक संस्कार और अपनी जन्मभूमि के प्रति लगाव इस विरासत को आगे बढ़ाते हैं।"
                        : "Bais Thakur families are also an important part of Kishuni Khera's social and cultural identity. Generational memories, family traditions and attachment to the birthplace continue to carry this heritage forward."}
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
                      : "The cultural identity of villages like Kishuni Khera is also connected with this regional heritage."}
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
                    : "Kishuni Khera and the surrounding region are connected with the cultural traditions of Awadhi and Baiswari. Hindi is also an important medium of everyday communication and life here."}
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
                : "Every village has a story of its own. The identity of Kishuni Khera lives in its people, families, traditions and memories connected across generations."}
            </p>

            <p className="mt-4 text-sm leading-8 text-[#66736a]">
              {hi
                ? "हमारी मिट्टी से हमारा रिश्ता, हमारी संस्कृति से हमारा जुड़ाव और अपने गाँव के प्रति हमारा गर्व ही किशुनीखेड़ा की असली पहचान है।"
                : "Our connection with the land, our attachment to our culture and our pride in our village define the true identity of Kishuni Khera."}
            </p>

            <div className="mt-10 rounded-2xl border border-[#d8c9a9] bg-[#fffdf8] px-6 py-9 shadow-sm">
              <span className="text-2xl">🌳</span>

              <h4 className="mt-4 font-heading text-2xl font-bold leading-relaxed text-forest md:text-3xl">
                {hi
                  ? "किशुनीखेड़ा — हमारी जड़ें, हमारा गौरव, हमारा घर।"
                  : "Kishuni Khera — Our Roots, Our Pride, Our Home."}
              </h4>
            </div>
          </div>

        </div>
      </section>



    </>
  );
}