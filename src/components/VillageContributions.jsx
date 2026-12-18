import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowLeft, ChevronLeft, ChevronRight, ImagePlus, LoaderCircle, Upload, X } from "lucide-react";
import { SectionHeading } from "./SectionHeading";
import { cultureSectionOptions } from "./siteData";

const configuredApiUrl = (import.meta.env.VITE_API_URL ?? "").trim().replace(/\/$/, "");
const isLocalApiUrl = /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/i.test(configuredApiUrl);
const apiUrl = import.meta.env.PROD && isLocalApiUrl ? "" : configuredApiUrl;

const categories = [
  ["all", "All", "सभी"],
  ["village-life", "Village Life", "गाँव का जीवन"],
  ["culture", "Culture", "संस्कृति"],
  ["history", "History", "इतिहास"],
  ["places", "Places", "जगहें"],
  ["development", "Development", "विकास"],
  ["people", "People", "लोग"],
];

function resolveImageUrl(url) {
  return url.startsWith("http") ? url : `${apiUrl}${url}`;
}

function categoryLabel(category, hi) {
  return categories.find(([key]) => key === category)?.[hi ? 2 : 1] ?? category;
}

function ImagePreview({ items, selectedIndex, onClose, onPrevious, onNext }) {
  const item = items[selectedIndex];

  useEffect(() => {
    if (!item) return undefined;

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
  }, [item, onClose, onNext, onPrevious]);

  if (!item) return null;

  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center bg-black/90 p-4" onClick={onClose} role="dialog" aria-modal="true" aria-label="Image preview">
      <button type="button" onClick={onClose} className="absolute right-5 top-5 rounded-full bg-white/15 p-3 text-white hover:bg-white/30" aria-label="Close image preview">
        <X size={24} />
      </button>
      <button type="button" onClick={(event) => { event.stopPropagation(); onPrevious(); }} className="absolute left-3 top-1/2 z-10 -translate-y-1/2 rounded-full bg-white/20 p-3 text-white md:left-8" aria-label="Previous image">
        <ChevronLeft size={30} />
      </button>
      <div className="flex max-h-[90vh] flex-col items-center gap-4" onClick={(event) => event.stopPropagation()}>
        <img src={resolveImageUrl(item.imageUrl)} alt={item.title} className="max-h-[78vh] max-w-full rounded-xl object-contain" />
        <p className="text-center text-sm font-medium text-white">{item.title} · {selectedIndex + 1} / {items.length}</p>
        {item.description && <p className="max-w-2xl text-center text-sm leading-6 text-white/75">{item.description}</p>}
      </div>
      <button type="button" onClick={(event) => { event.stopPropagation(); onNext(); }} className="absolute right-3 top-1/2 z-10 -translate-y-1/2 rounded-full bg-white/20 p-3 text-white md:right-8" aria-label="Next image">
        <ChevronRight size={30} />
      </button>
    </div>
  );
}

export function ContributionGalleryPage({ hi, onBack }) {
  const [contributions, setContributions] = useState([]);
  const [activeCategory, setActiveCategory] = useState("all");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    fetch(`${apiUrl}/api/contributions`, { signal: controller.signal })
      .then(async (response) => {
        if (!response.ok) throw new Error("Could not load images");
        return response.json();
      })
      .then((items) => {
        setContributions(items);
        setLoading(false);
      })
      .catch((loadError) => {
        if (loadError.name !== "AbortError") {
          setError(loadError.message);
          setLoading(false);
        }
      });

    return () => controller.abort();
  }, []);

  const images = useMemo(
    () => contributions.filter(
      (item) => item.type === "image"
        && (activeCategory === "all" || item.category === activeCategory),
    ),
    [activeCategory, contributions],
  );

  function moveImage(direction) {
    setSelectedIndex((current) => (current + direction + images.length) % images.length);
  }

  return (
    <main className="min-h-screen bg-[#f8f6ef] px-5 py-10 md:py-16">
      <div className="mx-auto max-w-[1180px]">
        <button type="button" onClick={onBack} className="inline-flex items-center gap-2 rounded-full border border-[#ded6c7] bg-white px-5 py-3 text-sm font-bold text-forest">
          <ArrowLeft size={18} /> {hi ? "वापस जाएँ" : "Back"}
        </button>

        <div className="mt-10">
          <span className="text-[10px] font-bold uppercase tracking-[3px] text-[#a57928]">{hi ? "गाँव की तस्वीरें" : "Village photographs"}</span>
          <h1 className="mt-4 font-heading text-4xl font-bold text-forest-dark md:text-6xl">{hi ? "सभी तस्वीरें" : "All photographs"}</h1>
        </div>

        <div className="mt-8 flex flex-wrap gap-2">
          {categories.map(([key, en, hindi]) => (
            <button key={key} onClick={() => setActiveCategory(key)} className={`rounded-full px-4 py-2 text-xs font-bold ${activeCategory === key ? "bg-forest text-white" : "border border-[#ded6c7] bg-white text-stone-600"}`}>
              {hi ? hindi : en}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="mt-12 flex items-center gap-2 text-sm text-stone-500"><LoaderCircle size={18} className="animate-spin" /> {hi ? "लोड हो रहा है..." : "Loading..."}</div>
        ) : error ? (
          <p role="alert" className="mt-12 text-sm text-red-700">{error}</p>
        ) : images.length === 0 ? (
          <p className="mt-12 rounded-2xl border border-dashed border-[#d4c9b6] p-8 text-center text-sm text-stone-500">
            {hi ? "इस श्रेणी में अभी कोई तस्वीर नहीं है।" : "No images in this category yet."}
          </p>
        ) : (
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {images.map((item, index) => (
              <article key={item._id} className="overflow-hidden rounded-2xl bg-white shadow-sm">
                <button type="button" onClick={() => setSelectedIndex(index)} className="block w-full text-left" aria-label={`View ${item.title}`}>
                  <img src={resolveImageUrl(item.imageUrl)} alt={item.title} className="h-64 w-full object-cover transition duration-300 hover:scale-[1.02]" loading="lazy" />
                </button>
                <div className="p-5">
                  <span className="text-[10px] font-bold uppercase tracking-[2px] text-[#a57928]">{categoryLabel(item.category, hi)}</span>
                  <h2 className="mt-2 font-heading text-xl font-bold text-forest-dark">{item.title}</h2>
                  {item.description && <p className="mt-3 text-sm leading-6 text-[#66736a]">{item.description}</p>}
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
      {selectedIndex !== null && (
        <ImagePreview
          items={images}
          selectedIndex={selectedIndex}
          onClose={() => setSelectedIndex(null)}
          onPrevious={() => moveImage(-1)}
          onNext={() => moveImage(1)}
        />
      )}
    </main>
  );
}

export function VillageContributions({ hi }) {
  const [contributions, setContributions] = useState([]);
  const [activeCategory, setActiveCategory] = useState("all");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("village-life");
  const [cultureSection, setCultureSection] = useState("");
  const [cultureItem, setCultureItem] = useState("");
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [uploadSuccess, setUploadSuccess] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(null);
  const [previewUrl, setPreviewUrl] = useState("");
  const previewUrlRef = useRef("");

  useEffect(() => {
    const controller = new AbortController();

    fetch(`${apiUrl}/api/contributions`, { signal: controller.signal })
      .then(async (response) => {
        if (!response.ok) throw new Error("Could not load contributions");
        return response.json();
      })
      .then((items) => {
        setContributions(items);
        setLoading(false);
      })
      .catch((loadError) => {
        if (loadError.name !== "AbortError") {
          setError(loadError.message);
          setLoading(false);
        }
      });

    return () => controller.abort();
  }, []);

  useEffect(() => {
    return () => {
      if (previewUrlRef.current) URL.revokeObjectURL(previewUrlRef.current);
    };
  }, []);

  function handleImageChange(file) {
    if (previewUrlRef.current) URL.revokeObjectURL(previewUrlRef.current);

    if (!file) {
      previewUrlRef.current = "";
      setPreviewUrl("");
      setImage(null);
      return;
    }

    const objectUrl = URL.createObjectURL(file);
    previewUrlRef.current = objectUrl;
    setPreviewUrl(objectUrl);
    setImage(file);
    setUploadSuccess(false);
  }

  const categoryImages = useMemo(
    () => contributions.filter(
      (item) => item.type === "image"
        && (activeCategory === "all" || item.category === activeCategory),
    ),
    [activeCategory, contributions],
  );

  const visibleImages = categoryImages.slice(0, 2);
  const selectedCultureSection = cultureSectionOptions.find(
    (section) => section.key === cultureSection,
  );

  function moveImage(direction) {
    setSelectedIndex((current) => (current + direction + categoryImages.length) % categoryImages.length);
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    setSubmitting(true);
    setError("");
    setUploadSuccess(false);

    try {
      const formData = new FormData();
      formData.append("type", "image");
      formData.append("category", category);
      if (cultureSection) formData.append("cultureSection", cultureSection);
      if (cultureItem) formData.append("cultureItem", cultureItem);
      formData.append("title", title);
      if (description.trim()) formData.append("description", description.trim());
      if (image) formData.append("image", image);

      const response = await fetch(`${apiUrl}/api/contributions`, {
        method: "POST",
        body: formData,
      });
      const responseText = await response.text();
      let result;

      try {
        result = responseText ? JSON.parse(responseText) : {};
      } catch {
        throw new Error(
          response.ok
            ? "The server returned an invalid response"
            : `Upload failed (${response.status}). The API is unavailable.`,
        );
      }

      if (!response.ok) throw new Error(result.error ?? "Could not save your contribution");

      setContributions((current) => [result, ...current]);
      setActiveCategory(category);
      setTitle("");
      setDescription("");
      setImage(null);
      setCultureSection("");
      setCultureItem("");
      if (previewUrlRef.current) URL.revokeObjectURL(previewUrlRef.current);
      previewUrlRef.current = "";
      setPreviewUrl("");
      form.reset();
      setUploadSuccess(true);
    } catch (submitError) {
      setError(submitError.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section id="contribute" className="bg-[#f3eddf] px-5 py-24 md:py-28">
      <div className="mx-auto max-w-[1180px]">
        <SectionHeading
          number="07"
          eyebrow={hi ? "गाँव की कहानी" : "Village contribution"}
          title={hi ? "तस्वीर साझा करें।" : "Share a photograph."}
          subtitle={hi ? "तस्वीर चुनें, श्रेणी लगाएँ और उसे गाँव की डिजिटल संग्रह में देखें।" : "Choose a photograph, select its category, and add it to the village's digital collection."}
        />

        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <form onSubmit={handleSubmit} className="rounded-3xl bg-white p-6 shadow-sm md:p-8">
            <div className="flex items-center gap-2 rounded-xl bg-[#f5f1e7] px-4 py-3 text-sm font-bold text-forest">
              <ImagePlus size={18} /> {hi ? "तस्वीर" : "Image"}
            </div>

            <label className="mt-6 block text-xs font-bold uppercase tracking-wider text-stone-600">
              {hi ? "श्रेणी" : "Category"}
              <select value={category} onChange={(event) => setCategory(event.target.value)} className="mt-2 w-full rounded-xl border border-[#ded6c7] bg-white px-4 py-3 text-sm text-forest-dark">
                {categories.slice(1).map(([key, en, hindi]) => (
                  <option key={key} value={key}>{hi ? hindi : en}</option>
                ))}
              </select>
            </label>

            <label className="mt-5 block text-xs font-bold uppercase tracking-wider text-stone-600">
              {hi ? "कल्चर सेक्शन (वैकल्पिक)" : "Culture section (optional)"}
              <select
                value={cultureSection}
                onChange={(event) => {
                  setCultureSection(event.target.value);
                  setCultureItem("");
                  if (event.target.value) setCategory("culture");
                }}
                className="mt-2 w-full rounded-xl border border-[#ded6c7] bg-white px-4 py-3 text-sm text-forest-dark"
              >
                <option value="">{hi ? "कोई सेक्शन नहीं" : "No culture section"}</option>
                {cultureSectionOptions.map((section) => (
                  <option key={section.key} value={section.key}>
                    {hi ? section.hi : section.label}
                  </option>
                ))}
              </select>
            </label>

            {selectedCultureSection && (
              <label className="mt-5 block text-xs font-bold uppercase tracking-wider text-stone-600">
                {hi ? "इस सेक्शन में क्या" : "Choose from this section"}
                <select
                  value={cultureItem}
                  onChange={(event) => setCultureItem(event.target.value)}
                  required
                  className="mt-2 w-full rounded-xl border border-[#ded6c7] bg-white px-4 py-3 text-sm text-forest-dark"
                >
                  <option value="" disabled>{hi ? "एक विकल्प चुनें" : "Choose an option"}</option>
                  {selectedCultureSection.items.map((item) => (
                    <option key={item.key} value={item.key}>
                      {hi ? item.hi : item.label}
                    </option>
                  ))}
                </select>
              </label>
            )}

            <label className="mt-5 block text-xs font-bold uppercase tracking-wider text-stone-600">
              {hi ? "शीर्षक" : "Title"}
              <input value={title} onChange={(event) => setTitle(event.target.value)} required maxLength={100} className="mt-2 w-full rounded-xl border border-[#ded6c7] px-4 py-3 text-sm text-forest-dark" />
            </label>

            <label className="mt-5 block text-xs font-bold uppercase tracking-wider text-stone-600">
              {hi ? "तस्वीर चुनें" : "Choose image"}
              <input
                type="file"
                accept="image/jpeg,image/png,image/webp,image/gif"
                required
                onChange={(event) => handleImageChange(event.target.files?.[0] ?? null)}
                className="mt-2 w-full rounded-xl border border-[#ded6c7] px-4 py-3 text-sm"
              />
            </label>

            {previewUrl && (
              <div className="mt-4 overflow-hidden rounded-2xl border border-[#ded6c7] bg-[#f8f6ef] p-3">
                <div className="flex items-center gap-3">
                  <img src={previewUrl} alt="Selected image preview" className="h-20 w-20 shrink-0 rounded-xl object-cover" />
                  <div className="min-w-0">
                    <p className="text-xs font-bold uppercase tracking-wider text-[#a57928]">{hi ? "तस्वीर का प्रिव्यू" : "Image preview"}</p>
                    <p className="mt-1 truncate text-sm font-semibold text-forest-dark">{image?.name}</p>
                    <p className="mt-1 text-xs text-stone-500">{image ? `${(image.size / 1024 / 1024).toFixed(2)} MB` : ""}</p>
                    <p className="mt-2 text-xs text-[#66736a]">{hi ? "पुष्टि करें कि यह सही तस्वीर है।" : "Confirm this is the correct image."}</p>
                  </div>
                </div>
              </div>
            )}

            <label className="mt-5 block text-xs font-bold uppercase tracking-wider text-stone-600">
              {hi ? "इस तस्वीर के बारे में (वैकल्पिक)" : "About this image (optional)"}
              <textarea value={description} onChange={(event) => setDescription(event.target.value)} maxLength={1200} rows={4} className="mt-2 w-full resize-y rounded-xl border border-[#ded6c7] px-4 py-3 text-sm text-forest-dark" />
            </label>

            {error && <p role="alert" className="mt-4 text-sm text-red-700">{error}</p>}
            {uploadSuccess && (
              <p role="status" className="mt-4 rounded-xl bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-700">
                {hi ? "तस्वीर सफलतापूर्वक अपलोड हो गई।" : "Image uploaded successfully."}
              </p>
            )}

            <button disabled={submitting || !image} className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-[#dca943] px-5 py-4 text-sm font-bold text-forest-dark disabled:cursor-not-allowed disabled:opacity-60">
              {submitting ? <LoaderCircle size={18} className="animate-spin" /> : <Upload size={18} />}
              {submitting ? (hi ? "अपलोड हो रहा है..." : "Uploading...") : (hi ? "अपलोड करें" : "Upload image")}
            </button>
            {submitting && (
              <div className="mt-3" role="status" aria-label={hi ? "तस्वीर अपलोड हो रही है" : "Uploading image"}>
                <div className="h-1.5 overflow-hidden rounded-full bg-[#ded6c7]">
                  <div className="h-full w-1/3 animate-[pulse_1s_ease-in-out_infinite] rounded-full bg-[#dca943]" />
                </div>
                <p className="mt-2 text-center text-xs text-stone-500">{hi ? "क्लाउड में सुरक्षित रूप से अपलोड हो रहा है..." : "Uploading securely to the cloud..."}</p>
              </div>
            )}
          </form>

          <div>
            <div className="flex flex-wrap gap-2">
              {categories.map(([key, en, hindi]) => (
                <button key={key} onClick={() => {
                  setActiveCategory(key);
                  setSelectedIndex(null);
                }} className={`rounded-full px-4 py-2 text-xs font-bold ${activeCategory === key ? "bg-forest text-white" : "border border-[#ded6c7] bg-white text-stone-600"}`}>
                  {hi ? hindi : en}
                </button>
              ))}
            </div>

            {loading ? (
              <div className="mt-8 flex items-center gap-2 text-sm text-stone-500"><LoaderCircle size={18} className="animate-spin" /> {hi ? "लोड हो रहा है..." : "Loading..."}</div>
            ) : categoryImages.length === 0 ? (
              <p className="mt-8 rounded-2xl border border-dashed border-[#d4c9b6] p-8 text-center text-sm text-stone-500">
                {hi ? "इस श्रेणी में अभी कोई योगदान नहीं है।" : "No contributions in this category yet."}
              </p>
            ) : (
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {visibleImages.map((item, index) => (
                  <article key={item._id} className="overflow-hidden rounded-2xl bg-white shadow-sm">
                    <button type="button" onClick={() => setSelectedIndex(index)} className="block w-full text-left" aria-label={`View ${item.title}`}>
                      <img src={resolveImageUrl(item.imageUrl)} alt={item.title} className="h-52 w-full object-cover transition duration-300 hover:scale-[1.02]" loading="lazy" />
                    </button>
                    <div className="p-5">
                      <span className="text-[10px] font-bold uppercase tracking-[2px] text-[#a57928]">{categoryLabel(item.category, hi)}</span>
                      <h3 className="mt-2 font-heading text-xl font-bold text-forest-dark">{item.title}</h3>
                      {item.description && <p className="mt-3 text-sm leading-6 text-[#66736a]">{item.description}</p>}
                    </div>
                  </article>
                ))}
              </div>
            )}
            {!loading && categoryImages.length > 0 && (
              <div className="mt-6 flex justify-end">
                <button
                  type="button"
                  onClick={() => { window.location.hash = "contributions"; }}
                  className="rounded-full bg-forest px-6 py-3 text-xs font-bold text-white transition hover:bg-forest-dark"
                >
                  {hi ? "सभी देखें" : "See all"}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
      {selectedIndex !== null && (
        <ImagePreview
          items={categoryImages}
          selectedIndex={selectedIndex}
          onClose={() => setSelectedIndex(null)}
          onPrevious={() => moveImage(-1)}
          onNext={() => moveImage(1)}
        />
      )}
    </section>
  );
}
