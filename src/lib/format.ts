const BANGLA_DIGITS = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];

export function toBanglaDigits(value: number | string): string {
  return value
    .toString()
    .replace(/\d/g, (digit) => BANGLA_DIGITS[Number(digit)]);
}

export function formatBDT(amount: number): string {
  return `৳${toBanglaDigits(amount.toLocaleString("en-IN"))}`;
}
