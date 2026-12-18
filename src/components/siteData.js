import { Sprout, Home, Users } from "lucide-react";

export const photos = {
  hero: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=2000&q=90",
  village: "https://images.unsplash.com/photo-1472396961693-142e6e269027?auto=format&fit=crop&w=1200&q=85",
  fields: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1000&q=85",
  road: "https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=1000&q=85",
  temple: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=900&q=85",
  nature: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=900&q=85",
  home: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=1000&q=85",
  travel: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1000&q=85",
  festival: "/images/Mandafimata.webp",
};

export const cultureSectionOptions = [
  {
    key: "festivals",
    label: "Festivals & Celebrations",
    hi: "त्योहार और उत्सव",
    items: [
      { key: "holi", label: "Holi", hi: "होली" },
      { key: "diwali", label: "Diwali", hi: "दीवाली" },
      { key: "navratri", label: "Navratri", hi: "नवरात्रि" },
      { key: "makar-sankranti", label: "Makar Sankranti", hi: "मकर संक्रांति" },
    ],
  },
  {
    key: "faith",
    label: "Faith & Traditions",
    hi: "आस्था और परंपराएँ",
    items: [
      { key: "temple-worship", label: "Temple Worship", hi: "मंदिर में पूजा" },
      { key: "family-traditions", label: "Family Traditions", hi: "पारिवारिक परंपराएँ" },
      { key: "seasonal-rituals", label: "Seasonal Rituals", hi: "मौसमी रीति-रिवाज" },
      { key: "community-customs", label: "Community Customs", hi: "सामुदायिक रीति-रिवाज" },
    ],
  },
  {
    key: "food",
    label: "Food & Everyday Life",
    hi: "खान-पान और जीवन",
    items: [
      { key: "traditional-meals", label: "Traditional Meals", hi: "पारंपरिक भोजन" },
      { key: "seasonal-produce", label: "Seasonal Produce", hi: "मौसमी उपज" },
      { key: "village-kitchens", label: "Village Kitchens", hi: "गाँव की रसोई" },
      { key: "daily-routines", label: "Daily Routines", hi: "रोज़मर्रा की दिनचर्या" },
    ],
  },
];

export const places = [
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

export const lifeCards = [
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

export const faqItems = [
  {
    q: "Where is Kishuni Khera located?",
    a: "Kishuni Khera (Kishunikhera) is located in Dhankoli, Unnao district, Uttar Pradesh, India.",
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

export const roadPhotos = [
  { src: "/images/kishunikhera-road-01.jpeg", alt: "Road in Kishunikhera village, Dhankoli, Unnao", caption: "The Village Path" },
  { src: "/images/kishunikhera-road-02.jpeg", alt: "Rural road in Kishunikhera, Uttar Pradesh", caption: "Our Roads, Our Roots" },
  { src: "/images/kishunikhera-road-03.jpeg", alt: "Road and surroundings of Kishunikhera village", caption: "Paths of Kishunikhera" },
  { src: "/images/kishunikhera-road-04.jpeg", alt: "Village connectivity road in Kishunikhera, Unnao", caption: "Connecting Our Village" },
  { src: "/images/kishunikhera-road-05.jpeg", alt: "Local road in Kishunikhera village", caption: "The Way Through Home" },
];
