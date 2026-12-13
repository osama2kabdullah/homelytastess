import { Suspense } from "react";
import { redirect } from "next/navigation";
import { desc, inArray } from "drizzle-orm";
import { db } from "@/db";
import { orders, orderItems } from "@/db/schema";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import {
  OrderFulfillmentList,
  type AdminOrderRecord,
} from "@/components/admin/order-fulfillment-list";

async function OrdersLoader() {
  if (!(await isAdminAuthenticated())) {
    redirect("/admin/login?next=/admin/orders");
  }

  const orderRows = await db
    .select()
    .from(orders)
    .orderBy(desc(orders.createdAt));

  const orderIds = orderRows.map((o) => o.id);
  const itemRows =
    orderIds.length > 0
      ? await db
          .select()
          .from(orderItems)
          .where(inArray(orderItems.orderId, orderIds))
      : [];

  const itemsByOrder = new Map<string, AdminOrderRecord["items"]>();
  for (const item of itemRows) {
    const list = itemsByOrder.get(item.orderId) ?? [];
    list.push({
      id: item.id,
      productName: item.productName,
      unit: item.unit,
      unitPrice: item.unitPrice,
      quantity: item.quantity,
      lineTotal: item.lineTotal,
    });
    itemsByOrder.set(item.orderId, list);
  }

  const serializedOrders: AdminOrderRecord[] = orderRows.map((row) => ({
    id: row.id,
    customerName: row.customerName,
    phone: row.phone,
    deliveryZone: row.deliveryZone,
    address: row.address,
    customerNote: row.customerNote,
    adminNote: row.adminNote,
    subtotal: row.subtotal,
    deliveryCharge: row.deliveryCharge,
    total: row.total,
    status: row.status,
    createdAt: row.createdAt.toISOString(),
    items: itemsByOrder.get(row.id) ?? [],
  }));

  return <OrderFulfillmentList initialOrders={serializedOrders} />;
}

export default function AdminOrdersPage() {
  return (
    <Suspense
      fallback={
        <div className="space-y-3">
          <div className="h-8 w-44 animate-pulse rounded bg-muted" />
          <div className="h-40 w-full animate-pulse rounded-[10px] bg-muted" />
          <div className="h-40 w-full animate-pulse rounded-[10px] bg-muted" />
        </div>
      }
    >
      <OrdersLoader />
    </Suspense>
  );
}
