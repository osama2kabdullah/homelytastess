import { toBanglaDigits } from "@/lib/format";

export const WHATSAPP_NUMBER_INTL = "8801XXXXXXXXX"; // Replace with active number (country code + digits)
export const WHATSAPP_NUMBER_DISPLAY = "+880 1XXX-XXXXXX";

export function WhatsAppLogoIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <circle cx="12" cy="12" r="10" fill="#16A34A" />
      <path
        fill="#FFFFFF"
        d="M16.67 14.38c-.25-.13-1.48-.73-1.71-.81-.23-.08-.4-.13-.57.13-.17.25-.65.81-.8.98-.15.17-.3.19-.55.06-.25-.13-1.06-.39-2.02-1.25-.75-.67-1.25-1.49-1.4-1.74-.15-.25-.02-.39.11-.52.11-.11.25-.3.37-.45.13-.15.17-.25.25-.42.08-.17.04-.32-.02-.45-.06-.13-.57-1.37-.78-1.88-.2-.49-.41-.42-.57-.43h-.48c-.17 0-.45.06-.68.32-.23.25-.89.87-.89 2.12 0 1.25.91 2.46 1.04 2.63.13.17 1.79 2.74 4.34 3.84.61.26 1.08.42 1.45.54.61.19 1.16.16 1.6.1.49-.07 1.48-.6 1.69-1.19.21-.58.21-1.08.15-1.19-.06-.11-.23-.17-.48-.3Z"
      />
    </svg>
  );
}

interface WhatsAppNumberTextProps {
  number?: string;
  banglaDigits?: boolean;
  className?: string;
}

export function WhatsAppNumberText({
  number = WHATSAPP_NUMBER_DISPLAY,
  banglaDigits = false,
  className = "",
}: WhatsAppNumberTextProps) {
  const formatted = banglaDigits ? toBanglaDigits(number) : number;
  return <span className={`tabular-nums ${className}`}>{formatted}</span>;
}
