import { useEffect, useRef } from "react";
import { ImagePlus, X } from "lucide-react";

export function ContributionWelcomeModal({ onClose, onGoToContribution }) {
  const primaryActionRef = useRef(null);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    const previouslyFocused = document.activeElement;

    document.body.style.overflow = "hidden";
    primaryActionRef.current?.focus();

    function handleKeyDown(event) {
      if (event.key === "Escape") onClose();
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      previouslyFocused?.focus();
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-[120] flex items-center justify-center bg-[#0b261b]/75 p-3 backdrop-blur-sm sm:p-5"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="contribution-welcome-title"
      aria-describedby="contribution-welcome-description"
    >
      <div className="relative max-h-[calc(100vh-1.5rem)] w-full max-w-[520px] overflow-y-auto rounded-[20px] bg-[#fffdf8] shadow-2xl sm:max-h-[calc(100vh-2.5rem)] sm:rounded-[28px]">
        <div className="h-2 bg-gradient-to-r from-[#b96d4d] via-[#c6a15b] to-[#153d2c]" />
        <button
          type="button"
          onClick={onClose}
          className="absolute right-3 top-5 rounded-full p-1.5 text-stone-500 transition hover:bg-stone-100 hover:text-forest"
          aria-label="Close information / पॉपअप बंद करें"
        >
          <X size={22} />
        </button>

        <div className="p-5 sm:p-9">
          <div className="grid h-11 w-11 place-items-center rounded-xl bg-[#e8f0e6] text-forest sm:h-14 sm:w-14 sm:rounded-2xl">
            <ImagePlus size={23} className="sm:h-7 sm:w-7" />
          </div>
          <p className="mt-4 text-[9px] font-bold uppercase tracking-[2px] text-[#a57928] sm:mt-6 sm:text-[10px] sm:tracking-[3px]">
            Add to the village story / गाँव की कहानी जोड़ें
          </p>
          <h2 id="contribution-welcome-title" className="mt-2 font-heading text-[23px] font-bold leading-[1.15] text-forest-dark sm:mt-3 sm:text-3xl">
            Add your village photograph
            <span className="mt-1 block font-hindi text-lg sm:mt-2 sm:text-2xl">अपनी गाँव की तस्वीर जोड़ें</span>
          </h2>
          <div id="contribution-welcome-description" className="mt-3 space-y-2 text-xs leading-5 text-[#66736a] sm:mt-4 sm:space-y-3 sm:text-sm sm:leading-7">
            <p>
              If you want to add a photograph of the village, visit the Contribution section on this page and upload it there.
            </p>
            <p className="font-hindi">
              अगर आप गाँव की कोई फोटो जोड़ना चाहते हैं, तो इस पेज के Contribution section में जाकर फोटो अपलोड कर सकते हैं।
            </p>
          </div>

          <div className="mt-5 grid grid-cols-2 gap-2 sm:flex sm:justify-end sm:gap-3">
            <button
              type="button"
              onClick={onClose}
              className="inline-flex min-h-10 items-center justify-center rounded-full border border-[#ded6c7] px-2 py-2 text-[10px] font-bold leading-tight text-stone-600 transition hover:bg-stone-50 sm:px-5 sm:text-sm"
            >
              Maybe later / बाद में
            </button>
            <button
              ref={primaryActionRef}
              type="button"
              onClick={onGoToContribution}
              className="inline-flex min-h-10 items-center justify-center rounded-full bg-forest px-2 py-2 text-center text-[10px] font-bold leading-tight text-white transition hover:bg-forest-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest sm:px-5 sm:text-sm"
            >
              Go to Contribution section / Contribution section पर जाएँ
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
