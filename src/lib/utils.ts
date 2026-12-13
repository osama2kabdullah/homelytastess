export { cn } from "cn"

export function getFacebookEmbedUrl(urlOrId?: string | null): string {
  const trimmed = (urlOrId ?? "").trim();
  if (!trimmed) return "";

  const fullUrl = trimmed.startsWith("http")
    ? trimmed
    : `https://www.facebook.com/reel/${trimmed}`;

  const params = new URLSearchParams({
    href: fullUrl,
    show_text: "false",
    autoplay: "true",
  });

  return `https://www.facebook.com/plugins/video.php?${params.toString()}`;
}