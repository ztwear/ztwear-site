// ⚠️ ملف داخلي: بيحوّل الكتالوج لشكل الموقع. متعدلش فيه. التعديل كله في catalog.js
import * as cat from '../catalog.js';

export const WA_NUMBERS = cat.WHATSAPP_NUMBERS as { intl: string; local: string }[];
export const SIZES = cat.SIZES as string[];
export const GOVERNORATES = cat.GOVERNORATES as string[];

export type Color = { name: string; hex: string };
export type SizeGuide = { rows: { size: string; weight: number }[] };
export type Product = {
    id: string; name: string; en: string; was?: number; price: number | null;
    fabric?: string; fits: string[]; colors: Color[]; sizeGuide?: SizeGuide;
};

// كل الصور الموجودة في فولدر photos (اسم الملف -> لينك الصورة)
const files = import.meta.glob('../photos/*.{jpg,jpeg,png,webp,JPG,PNG}', { eager: true, import: 'default' }) as Record<string, string>;
const byFile: Record<string, string> = {};
for (const [path, url] of Object.entries(files)) byFile[path.split('/').pop()!] = url;

const COLORS = cat.COLORS as Record<string, Color>;
export const PHOTOS: Record<string, Record<string, string>> = {};
export const DEFAULT_PHOTO: Record<string, string> = {};

export const PRODUCTS: Product[] = (cat.PRODUCTS as any[]).map(p => {
    const colors: Color[] = Object.keys(p.colors).map(k => {
        if (!COLORS[k]) console.error(`catalog.js: اللون "${k}" مش موجود في COLORS`);
        return COLORS[k] ?? { name: k, hex: '#777777' };
    });
    const photos: Record<string, string> = {};
    for (const [k, file] of Object.entries(p.colors as Record<string, string>)) {
        if (!file) continue;
        if (!byFile[file]) { console.error(`catalog.js: الصورة "${file}" مش موجودة في فولدر photos`); continue; }
        photos[(COLORS[k] ?? { name: k }).name] = byFile[file];
    }
    if (Object.keys(photos).length) PHOTOS[p.id] = photos;
    DEFAULT_PHOTO[p.id] = (COLORS[p.defaultColor] ?? colors[0]).name;
    return {
        id: p.id, name: p.name, en: p.en,
        price: p.price ?? null,
        was: p.oldPrice ?? undefined,
        fabric: p.fabric || undefined,
        fits: p.fits, colors,
        sizeGuide: p.sizeGuide || undefined,
    };
});

export const OFFER_END: string | null = cat.OFFER_END ?? null;
export const OFFER_RENEW_DAYS: number = cat.OFFER_RENEW_DAYS ?? 3;
export const BULK = cat.BULK_DISCOUNT as { minSameProduct: number; amount: number };
export const FREE_METRO = cat.FREE_METRO_SHIPPING as { minPieces: number };
export const NEWEST_ID: string | null = cat.NEWEST_PRODUCT_ID ?? null;
export const INSTAGRAM: string = cat.INSTAGRAM_URL;
export const COMING_SOON = cat.COMING_SOON as { name: string; note: string }[];
