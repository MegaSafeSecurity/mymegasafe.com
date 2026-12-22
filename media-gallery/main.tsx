import { createRoot } from "react-dom/client";
import { FerrisWheelGallery } from "@/components/ui/ferris-wheel-gallery";

// Items come from the media cards already on the page, so photos are edited in one place.
const items = [...document.querySelectorAll<HTMLElement>(".media-card")].map((card) => ({
  src: card.dataset.lightbox!,
  alt: card.querySelector("img")!.alt,
  title: card.querySelector("b")!.textContent!,
  discipline: card.querySelector("small")?.textContent ?? "",
}));
const root = document.getElementById("ferris-root");
if (root) createRoot(root).render(<FerrisWheelGallery items={items} autoplay />);
