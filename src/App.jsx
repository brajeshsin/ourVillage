import { useCallback, useEffect, useState } from "react";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { Roads } from "./components/Roads";
import { Life } from "./components/Life";
import { Places } from "./components/Places";
import { Culture, CultureDetailPage } from "./components/Culture";
import { Gallery } from "./components/Gallery";
import { History } from "./components/History";
import { Community } from "./components/Community";
import { Development } from "./components/Development";
import { Location } from "./components/Location";
import { ShareStory } from "./components/ShareStory";
import { ContributionGalleryPage, VillageContributions } from "./components/VillageContributions";
import { Faq } from "./components/Faq";
import { Footer } from "./components/Footer";
import { ContributionWelcomeModal } from "./components/ContributionWelcomeModal";
import { roadPhotos } from "./components/siteData";

function App() {
  const [language, setLanguage] = useState("EN");
  const [menuOpen, setMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);
  const [selectedRoad, setSelectedRoad] = useState(null);
  const [showFullHistory, setShowFullHistory] = useState(false);
  const [galleryRoute, setGalleryRoute] = useState(window.location.hash === "#contributions");
  const [cultureRoute, setCultureRoute] = useState(
    window.location.hash.startsWith("#culture/")
      ? window.location.hash.slice("#culture/".length)
      : null,
  );
  const [showContributionWelcome, setShowContributionWelcome] = useState(true);
  const hi = language === "HI";

  const closeContributionWelcome = useCallback(() => {
    setShowContributionWelcome(false);
  }, []);

  const goToContributionSection = useCallback(() => {
    setShowContributionWelcome(false);
    window.location.hash = "contribute";
  }, []);

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash;
      setGalleryRoute(hash === "#contributions");
      setCultureRoute(hash.startsWith("#culture/") ? hash.slice("#culture/".length) : null);
    };
    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  if (galleryRoute) {
    return <ContributionGalleryPage hi={hi} onBack={() => { window.location.hash = "contribute"; }} />;
  }

  if (cultureRoute) {
    const categorySlug = cultureRoute.split("/")[0];
    return (
      <CultureDetailPage
        key={cultureRoute}
        hi={hi}
        slug={cultureRoute}
        onBack={() => {
          window.location.hash = cultureRoute.includes("/") ? `culture/${categorySlug}` : "culture";
        }}
      />
    );
  }

  const changeRoadPhoto = (direction) => {
    const currentIndex = roadPhotos.findIndex((photo) => photo.src === selectedRoad.src);
    const nextIndex = (currentIndex + direction + roadPhotos.length) % roadPhotos.length;
    setSelectedRoad(roadPhotos[nextIndex]);
  };

  return (
    <>
      <main className="min-h-screen overflow-x-hidden bg-ivory pt-[76px] text-[#18271f] md:pt-[84px]">
        <Navbar hi={hi} menuOpen={menuOpen} setMenuOpen={setMenuOpen} setLanguage={setLanguage} />
        <Hero hi={hi} />
        <About hi={hi} />
        <Roads hi={hi} selectedRoad={selectedRoad} setSelectedRoad={setSelectedRoad} changeRoadPhoto={changeRoadPhoto} />
        <Life hi={hi} />
        <Places hi={hi} />
        <Culture hi={hi} />
        <Gallery hi={hi} />
        <VillageContributions hi={hi} />
        <History hi={hi} showFullHistory={showFullHistory} setShowFullHistory={setShowFullHistory} />
        <Community hi={hi} />
        <Development hi={hi} />
        <Location hi={hi} />
        <ShareStory hi={hi} />
        <Faq hi={hi} openFaq={openFaq} setOpenFaq={setOpenFaq} />
        <Footer />
      </main>
      {showContributionWelcome && (
        <ContributionWelcomeModal
          onClose={closeContributionWelcome}
          onGoToContribution={goToContributionSection}
        />
      )}
    </>
  );
}

export default App;
