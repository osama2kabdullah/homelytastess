import HtmlInteractions from "../html-interactions";
import { renderHtmlDocument } from "../../lib/render-html";

export const metadata = {
  title: "অর্ডার সফল হয়েছে - ঘরোয়া স্বাদ",
};

export default function ThankYouPage() {
  return (
    <HtmlInteractions mode="thank-you">
      {renderHtmlDocument("thank-you.html")}
    </HtmlInteractions>
  );
}