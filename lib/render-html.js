import { readFileSync } from "node:fs";
import { join } from "node:path";
import Image from "next/image";
import parse from "html-react-parser";
import ReviewSlider from "../app/review-slider";
import ReelSlider from "../app/reel-slider";

const imageDimensions = {
  "customer-review-1.jpg": [654, 947],
  "customer-review-2.jpg": [720, 1358],
  "customer-review-3.jpg": [720, 1612],
  "drying-hygiene.jpg": [1536, 2048],
  "hero-kumrabori.jpg": [1536, 2048],
  "logo.png": [500, 500],
  "mashkalai-dal.jpg": [1080, 1920],
  "preparation-and-packaging.jpg": [720, 960],
  "use-and-serving.jpg": [479, 640],
};

export function renderHtmlDocument(fileName) {
  const source = readFileSync(join(process.cwd(), fileName), "utf8");
  const body = source.match(/<body\b[^>]*>([\s\S]*?)<\/body>/i)?.[1];

  if (!body) throw new Error(`Could not find a body in ${fileName}`);

  const markup = body
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "")
    .replace(/href=(['"])index\.html\1/gi, 'href="/"');
  let heroImagePrioritized = false;

  return parse(markup, {
    replace(node) {
      if (node.type !== "tag") return;
      if (node.name === "div" && node.attribs.class === "review-grid") {
        return <ReviewSlider />;
      }
      if (node.name === "div" && node.attribs.class === "reels-grid") {
        return <ReelSlider />;
      }
      if (node.name !== "img") return;

      const originalSource = node.attribs.src || "";
      const imagePath = originalSource.startsWith("/") ? originalSource : `/${originalSource.replace(/^\.\//, "")}`;
      const file = imagePath.split("/").at(-1);
      const [width, height] = imageDimensions[file] || [1200, 800];
      const parentClass = node.parent?.attribs?.class || "";
      const isHeroImage = file === "hero-kumrabori.jpg" && !heroImagePrioritized;
      if (isHeroImage) heroImagePrioritized = true;

      let sizes = "(max-width: 820px) 100vw, 33vw";
      if (parentClass.includes("hero-main-frame")) sizes = "(max-width: 1040px) 100vw, 1040px";
      else if (parentClass.includes("hero-thumb")) sizes = "(max-width: 820px) 50vw, 50vw";
      else if (parentClass.includes("item-card")) sizes = "82px";
      else if (node.attribs.class === "footer-logo") sizes = "144px";

      return (
        <Image
          src={imagePath}
          alt={node.attribs.alt || ""}
          className={node.attribs.class}
          width={width}
          height={height}
          sizes={sizes}
          priority={isHeroImage}
        />
      );
    },
  });
}