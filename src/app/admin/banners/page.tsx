"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { getBanners, setBanners } from "@/lib/storage";
import { seedBanners } from "@/lib/seed-data";
import type { HomeBanner } from "@/types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Plus, Pencil, Trash2 } from "lucide-react";
import { toast } from "sonner";

export default function AdminBannersPage() {
  const [banners, setBannersState] = useState<HomeBanner[]>([]);

  useEffect(() => {
    let b = getBanners();
    if (b.length === 0) {
      setBanners(seedBanners);
      b = seedBanners;
    }
    setBannersState(b);
  }, []);

  const handleSave = (banner: HomeBanner) => {
    const updated = banners.map((b) => (b.id === banner.id ? banner : b));
    setBanners(updated);
    setBannersState(updated);
    toast.success("Banner updated");
  };

  const handleAdd = (banner: Omit<HomeBanner, "id">) => {
    const newBanner: HomeBanner = {
      ...banner,
      id: `banner-${Date.now()}`,
    };
    const updated = [...banners, newBanner];
    setBanners(updated);
    setBannersState(updated);
    toast.success("Banner added");
  };

  const handleDelete = (id: string) => {
    const updated = banners.filter((b) => b.id !== id);
    setBanners(updated);
    setBannersState(updated);
    toast.success("Banner deleted");
  };

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <h1 className="font-[family-name:var(--font-cinzel)] text-3xl font-bold">
          Homepage Banners
        </h1>
        <BannerFormDialog onSave={handleAdd} trigger={<Button className="bg-amber-600 hover:bg-amber-500 text-black"><Plus className="h-4 w-4 mr-2" />Add Banner</Button>} />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {banners.map((banner) => (
          <div
            key={banner.id}
            className="rounded-lg border border-amber-900/30 overflow-hidden bg-amber-950/10"
          >
            <div className="relative aspect-video">
              <Image
                src={banner.imageUrl}
                alt={banner.title}
                fill
                className="object-cover"
              />
            </div>
            <div className="p-4">
              <h3 className="font-semibold">{banner.title}</h3>
              <p className="text-sm text-amber-200/70">{banner.subtitle}</p>
              <div className="flex gap-2 mt-4">
                <BannerFormDialog
                  banner={banner}
                  onSave={handleSave}
                  trigger={
                    <Button variant="outline" size="sm">
                      <Pencil className="h-4 w-4 mr-1" />
                      Edit
                    </Button>
                  }
                />
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-red-400 hover:text-red-300"
                  onClick={() => handleDelete(banner.id)}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function BannerFormDialog({
  banner,
  onSave,
  trigger,
}: {
  banner?: HomeBanner;
  onSave: (b: HomeBanner) => void;
  trigger: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({
    title: banner?.title ?? "",
    subtitle: banner?.subtitle ?? "",
    imageUrl: banner?.imageUrl ?? "",
    ctaText: banner?.ctaText ?? "",
    ctaLink: banner?.ctaLink ?? "",
    isActive: banner?.isActive ?? true,
  });

  useEffect(() => {
    if (banner) {
      setForm({
        title: banner.title,
        subtitle: banner.subtitle,
        imageUrl: banner.imageUrl,
        ctaText: banner.ctaText,
        ctaLink: banner.ctaLink,
        isActive: banner.isActive,
      });
    }
  }, [banner]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (banner) {
      onSave({ ...banner, ...form });
    } else {
      (onSave as (b: Omit<HomeBanner, "id">) => void)(form);
    }
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{trigger}</DialogTrigger>
      <DialogContent className="bg-black border-amber-900/30 max-w-md">
        <DialogHeader>
          <DialogTitle>{banner ? "Edit Banner" : "Add Banner"}</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label>Title</Label>
            <Input
              value={form.title}
              onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
              className="bg-black/50 border-amber-900/30 mt-2"
            />
          </div>
          <div>
            <Label>Subtitle</Label>
            <Input
              value={form.subtitle}
              onChange={(e) =>
                setForm((f) => ({ ...f, subtitle: e.target.value }))
              }
              className="bg-black/50 border-amber-900/30 mt-2"
            />
          </div>
          <div>
            <Label>Image URL</Label>
            <Input
              value={form.imageUrl}
              onChange={(e) =>
                setForm((f) => ({ ...f, imageUrl: e.target.value }))
              }
              className="bg-black/50 border-amber-900/30 mt-2"
            />
          </div>
          <div>
            <Label>CTA Text</Label>
            <Input
              value={form.ctaText}
              onChange={(e) =>
                setForm((f) => ({ ...f, ctaText: e.target.value }))
              }
              className="bg-black/50 border-amber-900/30 mt-2"
            />
          </div>
          <div>
            <Label>CTA Link</Label>
            <Input
              value={form.ctaLink}
              onChange={(e) =>
                setForm((f) => ({ ...f, ctaLink: e.target.value }))
              }
              className="bg-black/50 border-amber-900/30 mt-2"
            />
          </div>
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={form.isActive}
              onChange={(e) =>
                setForm((f) => ({ ...f, isActive: e.target.checked }))
              }
            />
            Active
          </label>
          <Button
            type="submit"
            className="w-full bg-amber-600 hover:bg-amber-500 text-black"
          >
            {banner ? "Save" : "Add"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
