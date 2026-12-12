import { formatBDT } from "@/lib/format";
import { cn } from "@/lib/utils";

interface ProductPriceProps {
  price: number;
  originalPrice?: number;
  unit: string;
  className?: string;
}

export function ProductPrice({
  price,
  originalPrice,
  unit,
  className,
}: ProductPriceProps) {
  return (
    <div className={cn("flex flex-wrap items-baseline gap-1.5 tabular-nums", className)}>
      <span className="text-[17px] font-bold text-foreground md:text-lg">
        {formatBDT(price)}
      </span>
      <span className="text-xs font-medium text-muted-foreground">
        / {unit}
      </span>

      {originalPrice && originalPrice > price && (
        <span className="ml-1 text-xs text-muted-foreground line-through">
          {formatBDT(originalPrice)}
        </span>
      )}
    </div>
  );
}
