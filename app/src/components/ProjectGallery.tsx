
import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  X,
} from "lucide-react";

import {
  useEffect,
  useId,
  useRef,
  useState,
} from "react";

export type GalleryImage = {
  src: string;
  title: string;
  alt: string;
};

type ProjectGalleryProps = {
  title: string;
  images: GalleryImage[];
  orientation?: "portrait" | "landscape";
};

export function ProjectGallery({
  title,
  images,
  orientation = "landscape",
}: ProjectGalleryProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const dialogTitle = useId();

  const [activeIndex, setActiveIndex] = useState(0);

  const [canScrollLeft, setCanScrollLeft] =
    useState(false);

  const [canScrollRight, setCanScrollRight] =
    useState(false);

  const activeImage = images[activeIndex];

  useEffect(() => {
    const track = trackRef.current;

    if (!track) return;

    const updateScroll = () => {
      setCanScrollLeft(track.scrollLeft > 2);

      setCanScrollRight(
        track.scrollLeft + track.clientWidth <
          track.scrollWidth - 2
      );
    };

    updateScroll();

    track.addEventListener("scroll", updateScroll, {
      passive: true,
    });

    const observer = new ResizeObserver(updateScroll);

    observer.observe(track);

    return () => {
      track.removeEventListener(
        "scroll",
        updateScroll
      );

      observer.disconnect();
    };
  }, [images.length]);

  function scrollGallery(direction: number) {
    const track = trackRef.current;

    if (!track) return;

    const firstItem = track.firstElementChild;

    const distance = firstItem
      ? firstItem.getBoundingClientRect().width + 12
      : track.clientWidth;

    track.scrollBy({
      left: distance * direction,
      behavior: "smooth",
    });
  }

  function openPreview(index: number) {
    setActiveIndex(index);
    dialogRef.current?.showModal();
  }

  function closePreview() {
    dialogRef.current?.close();
  }

  function changePreview(direction: number) {
    setActiveIndex(
      (current) =>
        (current + direction + images.length) %
        images.length
    );
  }

  const navigationButton =
    "grid size-9 shrink-0 place-items-center rounded-lg border border-line bg-surface transition-colors hover:border-accent hover:text-accent disabled:opacity-30 disabled:cursor-not-allowed";

  if (images.length === 0) return null;

  return (
    <div className="mt-7 min-w-0 border-t border-line pt-5">
      {/* Gallery heading */}
      <div className="mb-4 flex items-center justify-between gap-3">
        <div>
          <h4 className="font-semibold">
            Product screenshots
          </h4>

          <p className="mt-1 text-xs text-muted">
            {images.length} images · Click to enlarge
          </p>
        </div>

        <div className="relative z-10 flex gap-2">
          <button
            type="button"
            aria-label="Previous screenshots"
            disabled={!canScrollLeft}
            onClick={() => scrollGallery(-1)}
            className={navigationButton}
          >
            <ChevronLeft className="size-5" />
          </button>

          <button
            type="button"
            aria-label="Next screenshots"
            disabled={!canScrollRight}
            onClick={() => scrollGallery(1)}
            className={navigationButton}
          >
            <ChevronRight className="size-5" />
          </button>
        </div>
      </div>

      {/* Horizontal screenshot gallery */}
      <div
        ref={trackRef}
        className="relative z-10 flex snap-x snap-mandatory gap-3 overflow-x-auto pb-3"
      >
        {images.map((image, index) => (
          <button
            type="button"
            key={image.src}
            onClick={() => openPreview(index)}
            aria-label={`Enlarge ${image.title}`}
            className={`group/gallery relative shrink-0 snap-start overflow-hidden rounded-xl border border-line bg-band text-left transition-colors hover:border-accent ${
              orientation === "portrait"
                ? "w-[44%] sm:w-[32%]"
                : "w-full"
            }`}
          >
            <div
              className={`relative flex items-center justify-center overflow-hidden bg-bg ${
                orientation === "portrait"
                  ? "aspect-[9/19.5]"
                  : "aspect-video"
              }`}
            >
              <img
                src={image.src}
                alt={image.alt}
                loading="lazy"
                className="size-full object-contain transition-transform duration-300 group-hover/gallery:scale-[1.02]"
              />

              <span className="absolute right-2 top-2 grid size-7 place-items-center rounded-lg bg-black/60 text-white">
                <Maximize2 className="size-4" />
              </span>
            </div>

            <div className="border-t border-line px-3 py-2.5">
              <p className="text-xs font-medium">
                {image.title}
              </p>
            </div>
          </button>
        ))}
      </div>

      {/* Full-screen screenshot preview */}
      <dialog
        ref={dialogRef}
        aria-labelledby={dialogTitle}
        className="fixed inset-0 m-auto max-h-[94dvh] w-[94vw] max-w-6xl overflow-auto rounded-2xl border border-line bg-surface p-0 text-text shadow-2xl backdrop:bg-black/80"
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft") {
            event.preventDefault();
            changePreview(-1);
          }

          if (event.key === "ArrowRight") {
            event.preventDefault();
            changePreview(1);
          }
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            closePreview();
          }
        }}
      >
        <div className="flex flex-col">
          {/* Preview header */}
          <div className="flex items-center justify-between gap-4 border-b border-line p-4 sm:p-5">
            <div>
              <h3
                id={dialogTitle}
                className="text-lg font-bold"
              >
                {title}
              </h3>

              <p className="text-sm text-muted">
                {activeImage.title}
              </p>
            </div>

            <button
              type="button"
              onClick={closePreview}
              autoFocus
              aria-label="Close screenshot preview"
              className={navigationButton}
            >
              <X className="size-5" />
            </button>
          </div>

          {/* Expanded image */}
          <div className="flex min-h-0 items-center justify-center bg-bg p-3 sm:p-5">
            <img
              src={activeImage.src}
              alt={activeImage.alt}
              className="max-h-[68dvh] max-w-full rounded-lg object-contain"
            />
          </div>

          {/* Preview navigation */}
          <div className="flex items-center justify-center gap-5 border-t border-line p-4">
            <button
              type="button"
              aria-label="Previous image"
              onClick={() => changePreview(-1)}
              className={navigationButton}
            >
              <ChevronLeft className="size-5" />
            </button>

            <span
              aria-live="polite"
              className="text-sm font-medium text-muted"
            >
              {activeIndex + 1} / {images.length}
            </span>

            <button
              type="button"
              aria-label="Next image"
              onClick={() => changePreview(1)}
              className={navigationButton}
            >
              <ChevronRight className="size-5" />
            </button>
          </div>
        </div>
      </dialog>
    </div>
  );
}
