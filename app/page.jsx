import HtmlInteractions from "./html-interactions";
import { renderHtmlDocument } from "../lib/render-html";

export default function HomePage() {
  return (
    <HtmlInteractions>
      {renderHtmlDocument("index.html")}
    </HtmlInteractions>
  );
}