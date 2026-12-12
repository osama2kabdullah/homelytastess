import { ProductBadgeType } from "@/types/storefront";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";

const BADGE_CONFIG: Record<
  ProductBadgeType,
  { label: string; className: string }
> = {
  trending: {
    label: "সবচেয়ে বেশি অর্ডার",
    className: "bg-neutral-900 text-white",
  },
  "fresh-batch": {
    label: "নতুন ব্যাচ",
    className: "bg-[#16A34A] text-white",
  },
  "limited-stock": {
    label: "সীমিত স্টক",
    className: "bg-[#D97706] text-white",
  },
  "out-of-stock": {
    label: "স্টক শেষ",
    className: "bg-muted text-muted-foreground border border-border",
  },
};

interface ProductBadgeProps {
  type: ProductBadgeType;
  className?: string;
}

export function ProductBadge({ type, className }: ProductBadgeProps) {
  const config = BADGE_CONFIG[type];

  return (
    <Badge className={cn("h-5 rounded-sm px-2.5", config.className, className)}>
      {config.label}
    </Badge>
  );
}
