"use client";

import { useActionState, useState } from "react";
import { Trash2 } from "lucide-react";
import {
  createProductAction,
  deleteProductAction,
  updateProductAction,
  type ActionState,
} from "@/app/admin/actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";

export interface AdminProductFormData {
  id?: string;
  slug?: string;
  name?: string;
  price?: number;
  originalPrice?: number | null;
  unit?: string;
  image?: string;
  category?: string;
  shortNote?: string | null;
  inStock?: boolean;
  status?: "active" | "archived";
  badge?: string | null;
  gallery?: string[];
  facebookVideos?: { facebookUrl: string; thumbnail: string }[];
  reviews?: string[];
}

const initialState: ActionState = {};

export function ProductForm({
  mode,
  initialData,
}: {
  mode: "create" | "edit";
  initialData?: AdminProductFormData;
}) {
  const action = mode === "create" ? createProductAction : updateProductAction;
  const [state, formAction, pending] = useActionState(action, initialState);
  const [deleteState, deleteFormAction, deleting] = useActionState(
    deleteProductAction,
    initialState
  );
  const [confirmDelete, setConfirmDelete] = useState(false);

  const defaultGallery = (initialData?.gallery ?? []).join("\n");
  const defaultVideos = (initialData?.facebookVideos ?? [])
    .map((v) => `${v.facebookUrl} | ${v.thumbnail}`)
    .join("\n");
  const defaultReviews = (initialData?.reviews ?? []).join("\n");

  const showDelete = Boolean(mode === "edit" && initialData?.id);

  return (
    <Card className="border-border">
      <CardContent className="p-3 sm:p-5 lg:p-6">
        <form id="product-form" action={formAction} className="space-y-3.5 sm:space-y-4">
          {mode === "edit" && initialData?.id && (
            <>
              <input type="hidden" name="id" value={initialData.id} />
              <input type="hidden" name="slug" value={initialData.slug ?? ""} />
            </>
          )}

          {/* Basic Info */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4 sm:gap-4">
            <div className="space-y-1 sm:col-span-2">
              <Label htmlFor="name">পণ্যের নাম *</Label>
              <Input
                id="name"
                name="name"
                defaultValue={initialData?.name ?? ""}
                placeholder="যেমন: ফয়েল গুড়"
                required
                className="h-11 text-base"
              />
            </div>

            <div className="space-y-1 sm:col-span-2">
              <Label htmlFor="slug">
                স্লাগ (ইংরেজি URL) {mode === "create" ? "*" : ""}
              </Label>
              <Input
                id="slug"
                name="slug"
                defaultValue={initialData?.slug ?? ""}
                placeholder="foil-gur"
                required={mode === "create"}
                disabled={mode === "edit"}
                className="h-11 text-base"
              />
            </div>
          </div>

          {/* Category, Unit & Pricing */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4 sm:gap-4">
            <div className="space-y-1">
              <Label htmlFor="category">ক্যাটাগরি *</Label>
              <select
                id="category"
                name="category"
                defaultValue={initialData?.category ?? "gur"}
                className="flex h-11 w-full rounded-[8px] border border-input bg-background px-3 text-sm"
              >
                <option value="gur">খেজুরের গুড় (gur)</option>
                <option value="achar">আচার ও আমসত্ত্ব (achar)</option>
                <option value="kumro-bori">কুমড়োবড়ি (kumro-bori)</option>
                <option value="noodles">নুডুলস (noodles)</option>
                <option value="semai">সেমাই (semai)</option>
              </select>
            </div>

            <div className="space-y-1">
              <Label htmlFor="unit">ইউনিট *</Label>
              <Input
                id="unit"
                name="unit"
                defaultValue={initialData?.unit ?? "কেজি"}
                placeholder="কেজি / জার / প্যাকেট"
                required
                className="h-11 text-base"
              />
            </div>

            <div className="space-y-1">
              <Label htmlFor="price">বর্তমান মূল্য (৳) *</Label>
              <Input
                id="price"
                name="price"
                type="number"
                inputMode="numeric"
                min={1}
                defaultValue={initialData?.price ?? ""}
                required
                className="h-11 text-base"
              />
            </div>

            <div className="space-y-1">
              <Label htmlFor="originalPrice">আগের মূল্য (ঐচ্ছিক)</Label>
              <Input
                id="originalPrice"
                name="originalPrice"
                type="number"
                inputMode="numeric"
                min={0}
                defaultValue={initialData?.originalPrice ?? ""}
                className="h-11 text-base"
              />
            </div>
          </div>

          {/* Main Image & Badge */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 sm:gap-4">
            <div className="space-y-1 lg:col-span-2">
              <Label htmlFor="image">মূল ছবির পাথ/URL *</Label>
              <Input
                id="image"
                name="image"
                defaultValue={initialData?.image ?? "/images/"}
                required
                className="h-11 text-base"
              />
            </div>

            <div className="space-y-1">
              <Label htmlFor="badge">ব্যাজ</Label>
              <select
                id="badge"
                name="badge"
                defaultValue={initialData?.badge ?? ""}
                className="flex h-11 w-full rounded-[8px] border border-input bg-background px-3 text-sm"
              >
                <option value="">নেই</option>
                <option value="best-seller">best-seller</option>
                <option value="winter-special">winter-special</option>
                <option value="popular">popular</option>
                <option value="pitha-best">pitha-best</option>
                <option value="out-of-stock">out-of-stock</option>
              </select>
            </div>
          </div>

          {/* Short Description */}
          <div className="space-y-1">
            <Label htmlFor="shortNote">সংক্ষিপ্ত বিবরণ</Label>
            <Textarea
              id="shortNote"
              name="shortNote"
              rows={2}
              defaultValue={initialData?.shortNote ?? ""}
              className="min-h-16 text-base"
            />
          </div>

          {/* Media Lists: 2-column on desktop for quicker editing */}
          <div className="grid grid-cols-1 gap-3 sm:gap-4 lg:grid-cols-2">
            <div className="space-y-1">
              <Label htmlFor="gallery">গ্যালারি ছবি (প্রতি লাইনে একটি URL)</Label>
              <Textarea
                id="gallery"
                name="gallery"
                rows={2}
                defaultValue={defaultGallery}
                placeholder="/images/patali-catagory.jpg"
                className="min-h-16 font-mono text-xs sm:text-sm"
              />
            </div>

            <div className="space-y-1">
              <Label htmlFor="reviews">রিভিউ স্ক্রিনশট (প্রতি লাইনে একটি URL)</Label>
              <Textarea
                id="reviews"
                name="reviews"
                rows={2}
                defaultValue={defaultReviews}
                placeholder="/images/reviews/review-01.jpg"
                className="min-h-16 font-mono text-xs sm:text-sm"
              />
            </div>
          </div>

          <div className="space-y-1">
            <Label htmlFor="facebookVideos">
              Facebook ভিডিও (প্রতি লাইনে: facebook_url | thumbnail_url)
            </Label>
            <Textarea
              id="facebookVideos"
              name="facebookVideos"
              rows={2}
              defaultValue={defaultVideos}
              placeholder="https://www.facebook.com/reel/123456 | /videos/gallery-reels/thumbnails/reel-1.jpg"
              className="min-h-16 font-mono text-xs sm:text-sm"
            />
          </div>

          {/* Stock & Archive Flags */}
          <div className="flex flex-wrap items-center gap-4 pt-0.5 sm:gap-6">
            <label className="flex h-10 cursor-pointer items-center gap-2 text-sm font-medium">
              <input
                type="checkbox"
                name="inStock"
                defaultChecked={initialData?.inStock ?? true}
                className="h-4 w-4 rounded border-input accent-foreground"
              />
              <span>স্টকে আছে (In Stock)</span>
            </label>

            <label className="flex h-10 cursor-pointer items-center gap-2 text-sm font-medium">
              <input
                type="checkbox"
                name="status"
                value="archived"
                defaultChecked={initialData?.status === "archived"}
                className="h-4 w-4 rounded border-input accent-foreground"
              />
              <span>আর্কাইভ করুন</span>
            </label>
          </div>

          {state.error && (
            <p className="text-sm font-medium text-destructive">{state.error}</p>
          )}
          {deleteState.error && (
            <p className="text-sm font-medium text-destructive">
              {deleteState.error}
            </p>
          )}
          {state.success && (
            <p className="text-sm font-medium text-success">{state.success}</p>
          )}
        </form>

        {/* Bottom Action Row: Delete on Left, Save on Right (Mobile + Desktop) */}
        <div className="mt-4 flex items-center justify-between gap-2 pt-1">
          {showDelete ? (
            !confirmDelete ? (
              <Button
                type="button"
                variant="outline"
                disabled={pending || deleting}
                onClick={() => setConfirmDelete(true)}
                className="h-11 rounded-[8px] border-destructive/40 px-3 text-xs font-medium text-destructive hover:bg-destructive/10 hover:text-destructive sm:px-4 sm:text-sm"
              >
                <Trash2 className="mr-1.5 h-4 w-4 shrink-0" aria-hidden="true" />
                <span>পণ্য ডিলিট করুন</span>
              </Button>
            ) : (
              <form
                action={deleteFormAction}
                className="flex items-center gap-1.5 sm:gap-2"
              >
                <input type="hidden" name="id" value={initialData?.id ?? ""} />
                <input
                  type="hidden"
                  name="slug"
                  value={initialData?.slug ?? ""}
                />
                <Button
                  type="submit"
                  variant="destructive"
                  disabled={deleting}
                  className="h-11 rounded-[8px] px-3 text-xs font-medium sm:px-4 sm:text-sm"
                >
                  {deleting ? "ডিলিট হচ্ছে..." : "নিশ্চিত ডিলিট"}
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  disabled={deleting}
                  onClick={() => setConfirmDelete(false)}
                  className="h-11 rounded-[8px] px-3 text-xs font-medium sm:text-sm"
                >
                  বাতিল
                </Button>
              </form>
            )
          ) : (
            <div />
          )}

          <Button
            type="submit"
            form="product-form"
            disabled={pending || deleting}
            className="h-11 rounded-[8px] px-4 text-xs font-medium sm:px-6 sm:text-sm"
          >
            {pending
              ? "সেভ হচ্ছে..."
              : mode === "create"
              ? "নতুন পণ্য তৈরি করুন"
              : "পরিবর্তন সেভ করুন"}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
