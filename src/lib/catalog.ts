export type Category = {
  slug: string;
  title: string;
  description: string;
  imageSrc?: string;
};

export type Product = {
  slug: string;
  title: string;
  category: string;
  priceTry: number;
  isNew?: boolean;
  isBestSeller?: boolean;
  isSale?: boolean;
  shopierUrl?: string;
  imageSrc?: string;
};

export const shopierStoreUrl = "https://www.shopier.com/gulishe";

export const categories: Category[] = [
  {
    slug: "elbiseler",
    title: "Elbiseler",
    description: "Günlükten gece şıklığına zamansız elbiseler.",
    imageSrc: "/collections/collection-1.svg",
  },
  {
    slug: "ust-giyim",
    title: "Üst Giyim",
    description: "Bluz, gömlek ve trikolarla güçlü kombinler.",
    imageSrc: "/collections/collection-2.svg",
  },
  {
    slug: "alt-giyim",
    title: "Alt Giyim",
    description: "Pantolon, etek ve şortlarda modern kesimler.",
    imageSrc: "/collections/collection-3.svg",
  },
  {
    slug: "dis-giyim",
    title: "Dış Giyim",
    description: "Blazer, trençkot ve kabanlarla tamamla.",
    imageSrc: "/collections/collection-2.svg",
  },
  {
    slug: "takimlar",
    title: "Takımlar",
    description: "İkili setler ve takım kombinler.",
    imageSrc: "/collections/collection-1.svg",
  },
];

export const products: Product[] = [
  {
    slug: "saten-elbise",
    title: "Saten Elbise",
    category: "elbiseler",
    priceTry: 1490,
    isNew: true,
    isBestSeller: true,
    shopierUrl: shopierStoreUrl,
    imageSrc: "/products/placeholder-1.svg",
  },
  {
    slug: "mini-siyah-elbise",
    title: "Mini Siyah Elbise",
    category: "elbiseler",
    priceTry: 1390,
    isBestSeller: true,
    shopierUrl: shopierStoreUrl,
    imageSrc: "/products/placeholder-2.svg",
  },
  {
    slug: "kusakli-midi-elbise",
    title: "Kuşaklı Midi Elbise",
    category: "elbiseler",
    priceTry: 1690,
    isNew: true,
    shopierUrl: shopierStoreUrl,
    imageSrc: "/products/placeholder-3.svg",
  },
  {
    slug: "oversize-blazer",
    title: "Oversize Blazer",
    category: "dis-giyim",
    priceTry: 2190,
    isBestSeller: true,
    shopierUrl: shopierStoreUrl,
    imageSrc: "/products/placeholder-2.svg",
  },
  {
    slug: "kisa-trenckot",
    title: "Kısa Trençkot",
    category: "dis-giyim",
    priceTry: 2490,
    isNew: true,
    shopierUrl: shopierStoreUrl,
    imageSrc: "/products/placeholder-1.svg",
  },
  {
    slug: "kase-kaban",
    title: "Kaşe Kaban",
    category: "dis-giyim",
    priceTry: 3190,
    shopierUrl: shopierStoreUrl,
    imageSrc: "/products/placeholder-3.svg",
  },
  {
    slug: "keten-pantolon",
    title: "Keten Pantolon",
    category: "alt-giyim",
    priceTry: 1290,
    isBestSeller: true,
    shopierUrl: shopierStoreUrl,
    imageSrc: "/products/placeholder-1.svg",
  },
  {
    slug: "yuksek-bel-pantolon",
    title: "Yüksek Bel Pantolon",
    category: "alt-giyim",
    priceTry: 1190,
    shopierUrl: shopierStoreUrl,
    imageSrc: "/products/placeholder-2.svg",
  },
  {
    slug: "triko-takim",
    title: "Triko Takım",
    category: "takimlar",
    priceTry: 1990,
    isBestSeller: true,
    shopierUrl: shopierStoreUrl,
    imageSrc: "/products/placeholder-3.svg",
  },
  {
    slug: "keten-takim",
    title: "Keten Takım",
    category: "takimlar",
    priceTry: 2290,
    isNew: true,
    isBestSeller: true,
    shopierUrl: shopierStoreUrl,
    imageSrc: "/products/placeholder-2.svg",
  },
  {
    slug: "minimal-gomlek",
    title: "Minimal Gömlek",
    category: "ust-giyim",
    priceTry: 990,
    isNew: true,
    shopierUrl: shopierStoreUrl,
    imageSrc: "/products/placeholder-1.svg",
  },
  {
    slug: "ipek-saten-bluz",
    title: "İpek Saten Bluz",
    category: "ust-giyim",
    priceTry: 1090,
    isBestSeller: true,
    shopierUrl: shopierStoreUrl,
    imageSrc: "/products/placeholder-3.svg",
  },
  {
    slug: "balon-kol-bluz",
    title: "Balon Kol Bluz",
    category: "ust-giyim",
    priceTry: 890,
    isSale: true,
    shopierUrl: shopierStoreUrl,
    imageSrc: "/products/placeholder-2.svg",
  },
  {
    slug: "pileli-etek",
    title: "Pileli Etek",
    category: "alt-giyim",
    priceTry: 890,
    isSale: true,
    shopierUrl: shopierStoreUrl,
    imageSrc: "/products/placeholder-3.svg",
  },
  {
    slug: "saten-etek",
    title: "Saten Etek",
    category: "alt-giyim",
    priceTry: 990,
    isNew: true,
    shopierUrl: shopierStoreUrl,
    imageSrc: "/products/placeholder-1.svg",
  },
  {
    slug: "triko-kazak",
    title: "Triko Kazak",
    category: "ust-giyim",
    priceTry: 1290,
    shopierUrl: shopierStoreUrl,
    imageSrc: "/products/placeholder-2.svg",
  },
];

export function formatTry(amount: number) {
  return new Intl.NumberFormat("tr-TR", {
    style: "currency",
    currency: "TRY",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function getCategory(slug: string) {
  return categories.find((c) => c.slug === slug);
}

export function getProductsByCategory(slug: string) {
  return products.filter((p) => p.category === slug);
}

export function getProduct(slug: string) {
  return products.find((p) => p.slug === slug);
}

export function getNewArrivals() {
  return products.filter((p) => p.isNew);
}

export function getBestSellers() {
  return products.filter((p) => p.isBestSeller);
}

export function getSaleProducts() {
  return products.filter((p) => p.isSale);
}
