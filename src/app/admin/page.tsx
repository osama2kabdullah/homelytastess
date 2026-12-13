import Link from "next/link";
import Image from "next/image";
import { redirect } from "next/navigation";
import { asc, count } from "drizzle-orm";
import { ChevronLeft, ChevronRight, PlusCircle, PenLine } from "lucide-react";
import { db } from "@/db";
import { products } from "@/db/schema";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { Suspense } from "react";
import { formatBDT, toBanglaDigits } from "@/lib/format";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

const PAGE_SIZE = 6;

interface AdminPageProps {
  searchParams: Promise<{ page?: string }>;
}

export default function AdminProductsPage({ searchParams }: AdminPageProps) {
  return (
    <Suspense fallback={<div className="p-6 text-sm text-muted-foreground">লোড হচ্ছে…</div>}>
      <AdminProductsContent searchParams={searchParams} />
    </Suspense>
  );
}

async function AdminProductsContent({ searchParams }: AdminPageProps) {
  if (!(await isAdminAuthenticated())) {
    redirect("/admin/login?next=/admin");
  }

  const { page } = await searchParams;
  const requestedPage = Math.max(1, Number(page) || 1);

  const [{ total }] = await db.select({ total: count() }).from(products);
  const totalCount = Number(total);
  const totalPages = Math.max(1, Math.ceil(totalCount / PAGE_SIZE));
  const currentPage = Math.min(requestedPage, totalPages);
  const offset = (currentPage - 1) * PAGE_SIZE;

  const rows = await db
    .select()
    .from(products)
    .orderBy(asc(products.createdAt))
    .limit(PAGE_SIZE)
    .offset(offset);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-bold sm:text-2xl">পণ্য তালিকা</h1>
          <p className="text-xs text-muted-foreground sm:text-sm">
            মোট {toBanglaDigits(totalCount)}টি পণ্য · পৃষ্ঠা{" "}
            {toBanglaDigits(currentPage)} / {toBanglaDigits(totalPages)}
          </p>
        </div>

        <Button
          render={<Link href="/admin/products/new" />}
          size="sm"
          nativeButton={false}
          className="h-10 gap-1.5 rounded-[8px] px-4 text-xs font-medium sm:text-sm"
        >
          <PlusCircle className="h-4 w-4" aria-hidden="true" />
          <span>নতুন পণ্য যোগ করুন</span>
        </Button>
      </div>

      {rows.length === 0 ? (
        <Card className="border-border p-8 text-center">
          <p className="text-sm text-muted-foreground">
            এখনো কোনো পণ্য যোগ করা হয়নি।
          </p>
        </Card>
      ) : (
        <>
          {/* Mobile Cards */}
          <div className="grid grid-cols-2 gap-3 md:hidden">
            {rows.map((item) => {
              return (
                <Card key={item.id} className="min-w-0 border-border p-3">
                  <Link href={`/admin/products/${item.id}`}>
                    <CardContent className="flex min-w-0 flex-col gap-2 p-0">
                      <div className="relative aspect-square w-full overflow-hidden rounded-[8px] border border-border bg-muted">
                        <Image
                          src={item.image}
                          alt={item.name}
                          fill
                          sizes="(max-width: 768px) 50vw, 0px"
                          className="object-cover"
                        />
                      </div>

                      <div className="min-w-0 space-y-1">
                        <div className="flex items-center justify-between gap-2">
                          <p className="truncate text-sm font-bold">{item.name}</p>
                          <Badge variant={item.inStock ? "default" : "secondary"}>
                            {item.inStock ? "স্টকে আছে" : "স্টক শেষ"}
                          </Badge>
                        </div>
                        <p className="text-xs text-muted-foreground tabular-nums">
                          {formatBDT(item.price)} / {item.unit} · {item.category}
                        </p>
                        <div className="flex items-center gap-2 pt-1.5">
                          <Button
                            variant="outline"
                            size="sm"
                            nativeButton={false}
                            className="h-9 flex-1 rounded-[8px] px-2 text-xs font-medium"
                          >
                            এডিট করুন
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Link>
                </Card>
              );
            })}
          </div>

          {/* Desktop Table */}
          <div className="hidden rounded-[10px] border border-border bg-background md:block">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>পণ্য</TableHead>
                  <TableHead>ক্যাটাগরি</TableHead>
                  <TableHead>মূল্য</TableHead>
                  <TableHead>স্টক</TableHead>
                  <TableHead className="text-right">অ্যাকশন</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {rows.map((item) => {
                  return (
                    <TableRow key={item.id}>
                      <TableCell className="font-medium">
                        <div className="flex items-center gap-3">
                          <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-[6px] border border-border bg-muted">
                            <Image
                              src={item.image}
                              alt={item.name}
                              fill
                              sizes="40px"
                              className="object-cover"
                            />
                          </div>
                          <div>
                            <p className="font-semibold">{item.name}</p>
                            <p className="text-xs text-muted-foreground">
                              {item.status === "archived"
                                ? "আর্কাইভ করা"
                                : item.slug}
                            </p>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell className="text-muted-foreground">
                        {item.category}
                      </TableCell>
                      <TableCell className="font-medium tabular-nums">
                        {formatBDT(item.price)} / {item.unit}
                      </TableCell>
                      <TableCell>
                        <Badge variant={item.inStock ? "default" : "secondary"}>
                          {item.inStock ? "স্টকে আছে" : "স্টক শেষ"}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="inline-flex items-center gap-2">
                          <Button
                            render={<Link href={`/admin/products/${item.id}`} />}
                            size="sm"
                            nativeButton={false}
                            className="h-9 rounded-[8px]"
                          >
                            <PenLine />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </div>
        </>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <nav
          aria-label="অ্যাডমিন পেজিনেশন"
          className="flex flex-wrap items-center justify-center gap-2 pt-2"
        >
          {currentPage > 1 ? (
            <Button
              render={<Link href={`/admin?page=${currentPage - 1}`} />}
              variant="outline"
              size="sm"
              nativeButton={false}
              className="h-10 rounded-[8px] px-3 text-xs sm:text-sm"
            >
              <ChevronLeft className="mr-1 h-4 w-4" aria-hidden="true" />
              <span>আগে</span>
            </Button>
          ) : (
            <Button
              type="button"
              variant="outline"
              size="sm"
              disabled
              className="h-10 rounded-[8px] px-3 text-xs sm:text-sm"
            >
              <ChevronLeft className="mr-1 h-4 w-4" aria-hidden="true" />
              <span>আগে</span>
            </Button>
          )}

          <div className="flex items-center gap-1.5">
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
              <Button
                key={p}
                render={<Link href={`/admin?page=${p}`} />}
                variant={p === currentPage ? "default" : "outline"}
                size="sm"
                nativeButton={false}
                className="h-10 min-w-10 rounded-[8px] px-2.5 text-xs font-medium tabular-nums sm:text-sm"
              >
                {toBanglaDigits(p)}
              </Button>
            ))}
          </div>

          {currentPage < totalPages ? (
            <Button
              render={<Link href={`/admin?page=${currentPage + 1}`} />}
              variant="outline"
              size="sm"
              nativeButton={false}
              className="h-10 rounded-[8px] px-3 text-xs sm:text-sm"
            >
              <span>পরের</span>
              <ChevronRight className="ml-1 h-4 w-4" aria-hidden="true" />
            </Button>
          ) : (
            <Button
              type="button"
              variant="outline"
              size="sm"
              disabled
              className="h-10 rounded-[8px] px-3 text-xs sm:text-sm"
            >
              <span>পরের</span>
              <ChevronRight className="ml-1 h-4 w-4" aria-hidden="true" />
            </Button>
          )}
        </nav>
      )}
    </div>
  );
}