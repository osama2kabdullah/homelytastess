"use client";

import { useMemo, useState, useTransition } from "react";
import {
  CheckCircle2,
  Copy,
  MapPin,
  PackageCheck,
  Phone,
  Search,
  StickyNote,
  Trash2,
  Truck,
} from "lucide-react";
import {
  deleteOrderAction,
  updateOrderNoteAction,
  updateOrderStatusAction,
  type OrderStatus,
} from "@/app/admin/actions";
import { formatBDT, toBanglaDigits } from "@/lib/format";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export interface AdminOrderRecord {
  id: string;
  customerName: string;
  phone: string;
  deliveryZone: "dhaka" | "outside";
  address: string;
  customerNote: string | null;
  adminNote: string | null;
  subtotal: number;
  deliveryCharge: number;
  total: number;
  status: OrderStatus;
  createdAt: string;
  items: {
    id: number;
    productName: string;
    unit: string;
    unitPrice: number;
    quantity: number;
    lineTotal: number;
  }[];
}

const STATUS_META: Record<
  OrderStatus,
  {
    label: string;
    badgeClass: string;
    nextStatus?: OrderStatus;
    nextLabel?: string;
  }
> = {
  pending: {
    label: "নতুন অর্ডার",
    badgeClass: "bg-amber-500/15 text-amber-800 border-amber-500/30",
    nextStatus: "confirmed",
    nextLabel: "কনফার্ম করুন",
  },
  confirmed: {
    label: "কনফার্মড",
    badgeClass: "bg-blue-500/15 text-blue-800 border-blue-500/30",
    nextStatus: "packing",
    nextLabel: "প্যাকিং শুরু",
  },
  packing: {
    label: "প্যাকিং চলছে",
    badgeClass: "bg-indigo-500/15 text-indigo-800 border-indigo-500/30",
    nextStatus: "shipped",
    nextLabel: "কুরিয়ারে দিন",
  },
  shipped: {
    label: "কুরিয়ারে আছে",
    badgeClass: "bg-purple-500/15 text-purple-800 border-purple-500/30",
    nextStatus: "delivered",
    nextLabel: "ডেলিভারড মার্ক",
  },
  delivered: {
    label: "ডেলিভারড",
    badgeClass: "bg-emerald-500/15 text-emerald-800 border-emerald-500/30",
  },
  cancelled: {
    label: "বাতিল",
    badgeClass: "bg-destructive/15 text-destructive border-destructive/30",
  },
};

const FILTER_TABS: { value: "all" | OrderStatus; label: string }[] = [
  { value: "all", label: "সব" },
  { value: "pending", label: "নতুন" },
  { value: "confirmed", label: "কনফার্মড" },
  { value: "packing", label: "প্যাকিং" },
  { value: "shipped", label: "কুরিয়ারে" },
  { value: "delivered", label: "ডেলিভারড" },
  { value: "cancelled", label: "বাতিল" },
];

function formatOrderDate(iso: string): string {
  try {
    return new Intl.DateTimeFormat("bn-BD", {
      day: "numeric",
      month: "short",
      hour: "numeric",
      minute: "2-digit",
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

export function OrderFulfillmentList({
  initialOrders,
}: {
  initialOrders: AdminOrderRecord[];
}) {
  const [orders, setOrders] = useState<AdminOrderRecord[]>(initialOrders);
  const [statusFilter, setStatusFilter] = useState<"all" | OrderStatus>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [noteDrafts, setNoteDrafts] = useState<Record<string, string>>(() =>
    Object.fromEntries(initialOrders.map((o) => [o.id, o.adminNote ?? ""]))
  );
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const counts = useMemo(() => {
    const map: Record<string, number> = { all: orders.length };
    for (const o of orders) {
      map[o.status] = (map[o.status] ?? 0) + 1;
    }
    return map;
  }, [orders]);

  const filteredOrders = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return orders.filter((order) => {
      if (statusFilter !== "all" && order.status !== statusFilter) {
        return false;
      }
      if (!q) return true;
      return (
        order.id.toLowerCase().includes(q) ||
        order.customerName.toLowerCase().includes(q) ||
        order.phone.includes(q) ||
        order.address.toLowerCase().includes(q)
      );
    });
  }, [orders, statusFilter, searchQuery]);

  const handleStatusChange = (orderId: string, nextStatus: OrderStatus) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, status: nextStatus } : o))
    );
    startTransition(async () => {
      await updateOrderStatusAction(orderId, nextStatus);
    });
  };

  const handleSaveNote = (orderId: string) => {
    const text = noteDrafts[orderId] ?? "";
    setOrders((prev) =>
      prev.map((o) =>
        o.id === orderId ? { ...o, adminNote: text.trim() || null } : o
      )
    );
    startTransition(async () => {
      await updateOrderNoteAction(orderId, text);
    });
  };

  const handleDelete = (orderId: string) => {
    setOrders((prev) => prev.filter((o) => o.id !== orderId));
    setConfirmDeleteId(null);
    startTransition(async () => {
      await deleteOrderAction(orderId);
    });
  };

  const handleCopyCourierText = (order: AdminOrderRecord) => {
    const itemSummary = order.items
      .map((i) => `${i.productName} (${i.quantity} ${i.unit})`)
      .join(", ");
    const text = `ID: ${order.id}\nনাম: ${order.customerName}\nফোন: ${order.phone}\nঠিকানা: ${order.address}\nপণ্য: ${itemSummary}\nCOD: ${order.total} টাকা`;
    navigator.clipboard?.writeText(text);
    setCopiedId(order.id);
    setTimeout(() => setCopiedId(null), 1800);
  };

  return (
    <div className="space-y-3.5 sm:space-y-5">
      {/* Header & Search */}
      <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-lg font-bold text-foreground sm:text-2xl">
            অর্ডার ব্যবস্থাপনা
          </h1>
          <p className="text-xs text-muted-foreground sm:text-sm">
            মোট {toBanglaDigits(orders.length)}টি অর্ডার · নতুন{" "}
            {toBanglaDigits(counts.pending ?? 0)}টি
          </p>
        </div>

        <div className="relative w-full sm:w-72">
          <Search
            className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
          <Input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="ID, নাম বা ফোন খুঁজুন..."
            className="h-10 rounded-[8px] pl-9 text-sm"
          />
        </div>
      </div>

      {/* Horizontal Scrollable Filter Tabs for Mobile */}
      <div className="-mx-3 flex gap-1.5 overflow-x-auto px-3 pb-1 sm:mx-0 sm:flex-wrap sm:px-0">
        {FILTER_TABS.map((tab) => {
          const active = statusFilter === tab.value;
          const count = counts[tab.value] ?? 0;
          return (
            <Button
              key={tab.value}
              type="button"
              size="sm"
              variant={active ? "default" : "outline"}
              onClick={() => setStatusFilter(tab.value)}
              className="h-9 shrink-0 rounded-[8px] px-3 text-xs font-medium"
            >
              <span>{tab.label}</span>
              <span className="ml-1.5 tabular-nums opacity-80">
                ({toBanglaDigits(count)})
              </span>
            </Button>
          );
        })}
      </div>

      {/* Orders List */}
      {filteredOrders.length === 0 ? (
        <Card className="border-border">
          <CardContent className="p-8 text-center text-sm text-muted-foreground">
            কোনো অর্ডার পাওয়া যায়নি।
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-3 sm:space-y-4">
          {filteredOrders.map((order) => {
            const meta = STATUS_META[order.status];
            return (
              <Card key={order.id} className="overflow-hidden border-border">
                <CardContent className="space-y-3 p-3.5 sm:p-5">
                  {/* Top Row: ID, Timestamp, Status & Total */}
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-2.5">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-sm font-bold text-foreground sm:text-base">
                        #{order.id}
                      </span>
                      <Badge
                        variant="outline"
                        className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold sm:text-xs ${meta.badgeClass}`}
                      >
                        {meta.label}
                      </Badge>
                    </div>

                    <div className="flex items-center gap-2.5 text-right">
                      <span className="text-[11px] text-muted-foreground sm:text-xs">
                        {formatOrderDate(order.createdAt)}
                      </span>
                      <span className="text-sm font-bold tabular-nums text-foreground sm:text-base">
                        {formatBDT(order.total)}
                      </span>
                    </div>
                  </div>

                  {/* Middle Grid: Customer Details + Ordered Items */}
                  <div className="grid grid-cols-1 gap-3 lg:grid-cols-12 lg:gap-5">
                    {/* Customer Info */}
                    <div className="space-y-1.5 text-xs sm:text-sm lg:col-span-6">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <p className="text-sm font-bold text-foreground sm:text-base">
                          {order.customerName}
                        </p>
                        <a
                          href={`tel:${order.phone}`}
                          className="inline-flex h-8 items-center gap-1.5 rounded-[6px] border border-border bg-muted/50 px-2.5 text-xs font-semibold tabular-nums text-foreground hover:bg-muted"
                        >
                          <Phone className="h-3.5 w-3.5 text-emerald-600" />
                          <span>{order.phone}</span>
                        </a>
                      </div>

                      <p className="flex items-start gap-1.5 leading-relaxed text-muted-foreground">
                        <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-foreground/70" />
                        <span>
                          {order.address}{" "}
                          <span className="font-medium text-foreground">
                            (
                            {order.deliveryZone === "dhaka"
                              ? "ঢাকা সিটি"
                              : "ঢাকার বাইরে"}
                            )
                          </span>
                        </span>
                      </p>

                      {order.customerNote && (
                        <p className="rounded-[6px] bg-amber-500/10 px-2.5 py-1.5 text-xs font-medium text-amber-900">
                          ক্রেতার নোট: {order.customerNote}
                        </p>
                      )}
                    </div>

                    {/* Items Breakdown */}
                    <div className="rounded-[8px] border border-border bg-muted/25 p-2.5 text-xs sm:p-3 sm:text-sm lg:col-span-6">
                      <ul className="space-y-1.5">
                        {order.items.map((item) => (
                          <li
                            key={item.id}
                            className="flex items-center justify-between gap-2"
                          >
                            <span className="text-foreground">
                              {item.productName}{" "}
                              <span className="tabular-nums text-muted-foreground">
                                × {toBanglaDigits(item.quantity)} {item.unit}
                              </span>
                            </span>
                            <span className="shrink-0 font-semibold tabular-nums">
                              {formatBDT(item.lineTotal)}
                            </span>
                          </li>
                        ))}
                      </ul>
                      <div className="mt-2 flex items-center justify-between border-t border-border/80 pt-1.5 text-[11px] text-muted-foreground sm:text-xs">
                        <span>
                          ডেলিভারি: {formatBDT(order.deliveryCharge)} · COD
                        </span>
                        <span className="font-bold text-foreground">
                          মোট: {formatBDT(order.total)}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Courier / Admin Note Row */}
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
                    <div className="relative flex-1">
                      <StickyNote
                        className="pointer-events-none absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground"
                        aria-hidden="true"
                      />
                      <Input
                        type="text"
                        value={noteDrafts[order.id] ?? ""}
                        onChange={(e) =>
                          setNoteDrafts((prev) => ({
                            ...prev,
                            [order.id]: e.target.value,
                          }))
                        }
                        placeholder="কুরিয়ার কনসাইনমেন্ট ID বা কল নোট লিখুন..."
                        className="h-9 rounded-[8px] pl-8 text-xs sm:text-sm"
                      />
                    </div>
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      disabled={isPending}
                      onClick={() => handleSaveNote(order.id)}
                      className="h-9 rounded-[8px] px-3 text-xs font-medium"
                    >
                      নোট সেভ
                    </Button>
                  </div>

                  {/* Fulfillment Action Bar */}
                  <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border pt-2.5">
                    <div className="flex flex-wrap items-center gap-2">
                      {meta.nextStatus && meta.nextLabel && (
                        <Button
                          type="button"
                          size="sm"
                          disabled={isPending}
                          onClick={() =>
                            handleStatusChange(order.id, meta.nextStatus!)
                          }
                          className="h-9 gap-1.5 rounded-[8px] px-3 text-xs font-semibold"
                        >
                          {meta.nextStatus === "shipped" ? (
                            <Truck className="h-3.5 w-3.5" />
                          ) : meta.nextStatus === "delivered" ? (
                            <CheckCircle2 className="h-3.5 w-3.5" />
                          ) : (
                            <PackageCheck className="h-3.5 w-3.5" />
                          )}
                          <span>{meta.nextLabel}</span>
                        </Button>
                      )}

                      <select
                        aria-label="অর্ডার স্ট্যাটাস পরিবর্তন"
                        value={order.status}
                        disabled={isPending}
                        onChange={(e) =>
                          handleStatusChange(
                            order.id,
                            e.target.value as OrderStatus
                          )
                        }
                        className="h-9 rounded-[8px] border border-input bg-background px-2.5 text-xs font-medium"
                      >
                        <option value="pending">নতুন অর্ডার</option>
                        <option value="confirmed">কনফার্মড</option>
                        <option value="packing">প্যাকিং চলছে</option>
                        <option value="shipped">কুরিয়ারে আছে</option>
                        <option value="delivered">ডেলিভারড</option>
                        <option value="cancelled">বাতিল</option>
                      </select>

                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() => handleCopyCourierText(order)}
                        className="h-9 gap-1.5 rounded-[8px] px-2.5 text-xs font-medium"
                      >
                        <Copy className="h-3.5 w-3.5" />
                        <span>
                          {copiedId === order.id ? "কপি হয়েছে!" : "কপি"}
                        </span>
                      </Button>
                    </div>

                    {/* Delete Order */}
                    {confirmDeleteId !== order.id ? (
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() => setConfirmDeleteId(order.id)}
                        className="h-9 px-2.5 text-xs text-destructive hover:bg-destructive/10 hover:text-destructive"
                      >
                        <Trash2 className="mr-1 h-3.5 w-3.5" />
                        <span>ডিলিট</span>
                      </Button>
                    ) : (
                      <div className="flex items-center gap-1.5">
                        <Button
                          type="button"
                          variant="destructive"
                          size="sm"
                          disabled={isPending}
                          onClick={() => handleDelete(order.id)}
                          className="h-8 rounded-[6px] px-2.5 text-xs"
                        >
                          নিশ্চিত
                        </Button>
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          onClick={() => setConfirmDeleteId(null)}
                          className="h-8 rounded-[6px] px-2.5 text-xs"
                        >
                          বাতিল
                        </Button>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
