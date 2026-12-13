import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { ProductForm } from "@/components/admin/product-form";
import { Suspense } from "react";

export default function NewProductPage() {
  return (
    <Suspense fallback={<div className="p-6 text-sm text-muted-foreground">লোড হচ্ছে…</div>}>
      <NewProductContent />
    </Suspense>
  );
}

async function NewProductContent() {
  if (!(await isAdminAuthenticated())) {
    redirect("/admin/login?next=/admin/products/new");
  }

  return (
    <div className="mx-auto max-w-[950px] space-y-5">
      <div>
        <Link
          href="/admin"
          className="inline-flex h-10 items-center gap-1.5 rounded-[8px] px-2 text-sm font-medium text-muted-foreground hover:bg-muted hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>পণ্য তালিকায় ফিরুন</span>
        </Link>
      </div>

      <h1 className="text-xl font-bold sm:text-2xl">নতুন পণ্য যোগ করুন</h1>
      <ProductForm mode="create" />
    </div>
  );
}