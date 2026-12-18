import type { Category, Pickup, PickupPoint, Product, Seller } from "@/types";

export const categories: Category[] = [
  { id: "c1", slug: "clothing", name: "Одяг", image: "https://picsum.photos/seed/c1/600/600" },
  { id: "c2", slug: "footwear", name: "Взуття", image: "https://picsum.photos/seed/c2/600/600" },
  { id: "c3", slug: "accessories", name: "Аксесуари", image: "https://picsum.photos/seed/c3/600/600" },
];

export const sellers: Seller[] = [
  { id: "s1", slug: "pixel-wear", name: "PixelWear" },
  { id: "s2", slug: "maysternia", name: "Майстерня Олени" },
];

export const subcultures = [
  { id: "kyutkor", name: "К'юткор" },
  { id: "soft-goth", name: "Софт-готика" },
  { id: "y2k", name: "Аніме / Y2K" },
  { id: "grunge", name: "Гранж" },
  { id: "dreamcore", name: "Дримкор" },
];

export const productTypes = [
  { id: "hoodies", name: "Худі та світшоти", categoryId: "c1" },
  { id: "skirts-dresses", name: "Спідниці та сукні", categoryId: "c1" },
  { id: "footwear", name: "Взуття", categoryId: "c2" },
  { id: "accessories-jewelry", name: "Аксесуари та прикраси", categoryId: "c3" },
  { id: "headwear", name: "Головні убори", categoryId: "c3" },
  { id: "bags", name: "Сумки та рюкзаки", categoryId: "c3" },
];

export const sizes = [
  { id: "XS", name: "XS" },
  { id: "S", name: "S" },
  { id: "M", name: "M" },
  { id: "L", name: "L" },
  { id: "XL", name: "XL" },
  { id: "ONE", name: "Універсальний" },
];

export const colors = [
  { id: "white", name: "Білий", hex: "#FFFFFF" },
  { id: "black", name: "Чорний", hex: "#111827" },
  { id: "gray", name: "Сірий", hex: "#94A3B8" },
  { id: "blue", name: "Блакитний", hex: "#38BDF8" },
  { id: "pink", name: "Рожевий", hex: "#F9A8D4" },
  { id: "lilac", name: "Бузковий", hex: "#D8B4FE" },
  { id: "yellow", name: "Жовтий", hex: "#FEF3C7" },
];

export const materials = [
  { id: "cotton", name: "Бавовна (100%)" },
  { id: "polyester", name: "Поліестер" },
  { id: "eco-leather", name: "Екошкіра" },
  { id: "wool", name: "Вовна" },
  { id: "plush", name: "Плюш / Фліс" },
];

export const brands = sellers.map((s) => ({ id: s.id, name: s.name }));

export const products: Product[] = [
  {
    id: "p1",
    slug: "kyutkor-hoodie-bunny",
    title: "Худі «Bunny Cloud» з вушками",
    description: "Оверсайз худі з м'якого флісу, капюшон з вушками зайчика та вишивкою хмаринок на грудях.",
    images: ["https://picsum.photos/seed/p1a/800/800", "https://picsum.photos/seed/p1b/800/800"],
    price: 1450,
    stock: 12,
    categoryId: "c1",
    productTypeId: "hoodies",
    sellerId: "s2",
    sizes: ["S", "M", "L", "XL"],
    colors: ["pink", "lilac", "white"],
    subcultureIds: ["kyutkor"],
    materialIds: ["plush"],
    createdAt: "2026-11-02T10:15:00.000Z",
  },
  {
    id: "p2",
    slug: "soft-goth-lace-skirt",
    title: "Спідниця міді з мереживом «Nocturne»",
    description: "Багатошарова спідниця з мереживним низом і корсетною шнурівкою на поясі.",
    images: ["https://picsum.photos/seed/p2a/800/800", "https://picsum.photos/seed/p2b/800/800"],
    price: 1280,
    stock: 7,
    categoryId: "c1",
    productTypeId: "skirts-dresses",
    sellerId: "s2",
    sizes: ["XS", "S", "M", "L"],
    colors: ["black", "lilac"],
    subcultureIds: ["soft-goth"],
    materialIds: ["polyester"],
    createdAt: "2026-11-05T14:30:00.000Z",
  },
  {
    id: "p3",
    slug: "y2k-platform-sneakers",
    title: "Кросівки на платформі «Pixel Star»",
    description: "Масивна платформа 5 см, вставки з екошкіри та світловідбивні зірочки збоку.",
    images: ["https://picsum.photos/seed/p3a/800/800", "https://picsum.photos/seed/p3b/800/800"],
    price: 2390,
    stock: 20,
    categoryId: "c2",
    productTypeId: "footwear",
    sellerId: "s1",
    sizes: ["S", "M", "L"],
    colors: ["white", "blue", "pink"],
    subcultureIds: ["y2k"],
    materialIds: ["eco-leather"],
    createdAt: "2026-11-10T09:00:00.000Z",
  },
  {
    id: "p4",
    slug: "grunge-oversize-sweatshirt",
    title: "Світшот «Static Noise» з потертостями",
    description: "Вільний крій, ефект вареної тканини, рвані краї рукавів і принт у стилі 90-х.",
    images: ["https://picsum.photos/seed/p4a/800/800", "https://picsum.photos/seed/p4b/800/800"],
    price: 1150,
    stock: 15,
    categoryId: "c1",
    productTypeId: "hoodies",
    sellerId: "s1",
    sizes: ["M", "L", "XL"],
    colors: ["gray", "black"],
    subcultureIds: ["grunge"],
    materialIds: ["cotton"],
    createdAt: "2026-11-12T16:45:00.000Z",
  },
  {
    id: "p5",
    slug: "dreamcore-knit-beret",
    title: "В'язаний берет «Soft Dream»",
    description: "Ручна в'язка з вовни, пастельні кольори, декоративна перлинка зверху.",
    images: ["https://picsum.photos/seed/p5a/800/800"],
    price: 690,
    stock: 9,
    categoryId: "c3",
    productTypeId: "headwear",
    sellerId: "s2",
    sizes: ["ONE"],
    colors: ["yellow", "pink", "blue"],
    subcultureIds: ["dreamcore", "kyutkor"],
    materialIds: ["wool"],
    createdAt: "2026-11-18T11:20:00.000Z",
  },
  {
    id: "p6",
    slug: "soft-goth-bat-backpack",
    title: "Рюкзак «Little Bat» з крильцями",
    description: "Компактний рюкзак з екошкіри, знімні крильця кажана та металева фурнітура.",
    images: ["https://picsum.photos/seed/p6a/800/800", "https://picsum.photos/seed/p6b/800/800"],
    price: 1690,
    stock: 5,
    categoryId: "c3",
    productTypeId: "bags",
    sellerId: "s2",
    sizes: ["ONE"],
    colors: ["black"],
    subcultureIds: ["soft-goth", "kyutkor"],
    materialIds: ["eco-leather"],
    createdAt: "2026-11-25T13:10:00.000Z",
  },
  {
    id: "p7",
    slug: "y2k-star-choker",
    title: "Чокер «Starlight» із підвіскою",
    description: "Оксамитова стрічка з голографічною зіркою, регульована довжина.",
    images: ["https://picsum.photos/seed/p7a/800/800"],
    price: 320,
    stock: 40,
    categoryId: "c3",
    productTypeId: "accessories-jewelry",
    sellerId: "s1",
    sizes: ["ONE"],
    colors: ["black", "lilac", "pink"],
    subcultureIds: ["y2k", "soft-goth"],
    materialIds: ["polyester"],
    createdAt: "2026-12-01T08:40:00.000Z",
  },
  {
    id: "p8",
    slug: "dreamcore-cloud-dress",
    title: "Сукня «Cloud Nine» з рюшами",
    description: "Легка бавовняна сукня з об'ємними рукавами та принтом хмаринок і веселки.",
    images: ["https://picsum.photos/seed/p8a/800/800", "https://picsum.photos/seed/p8b/800/800"],
    price: 1590,
    stock: 0, // для перевірки стану "немає в наявності"
    categoryId: "c1",
    productTypeId: "skirts-dresses",
    sellerId: "s2",
    sizes: ["XS", "S", "M"],
    colors: ["blue", "white"],
    subcultureIds: ["dreamcore"],
    materialIds: ["cotton"],
    createdAt: "2026-12-10T17:05:00.000Z",
  },
];

export const pickupPoints: PickupPoint[] = [
  {
    id: "pp1",
    city: "Київ",
    address: "вул. Хрещатик, 22",
    schedule: "Пн–Пт 09:00–20:00, Сб–Нд 10:00–18:00",
    imageUrl: "https://picsum.photos/seed/pp1/800/500",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Київ,+вул.+Хрещатик,+22",
  },
  {
    id: "pp2",
    city: "Київ",
    address: "просп. Оболонський, 1Б",
    schedule: "Щодня 10:00–21:00",
    imageUrl: "https://picsum.photos/seed/pp2/800/500",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Київ,+просп.+Оболонський,+1Б",
  },
  {
    id: "pp3",
    city: "Львів",
    address: "вул. Городоцька, 48",
    schedule: "Пн–Сб 09:00–19:00, Нд — вихідний",
    imageUrl: "https://picsum.photos/seed/pp3/800/500",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Львів,+вул.+Городоцька,+48",
  },
  {
    id: "pp4",
    city: "Харків",
    address: "вул. Сумська, 35",
    schedule: "Пн–Пт 10:00–19:00, Сб 10:00–16:00",
    imageUrl: "https://picsum.photos/seed/pp4/800/500",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Харків,+вул.+Сумська,+35",
  },
  {
    id: "pp5",
    city: "Одеса",
    address: "вул. Дерибасівська, 12",
    schedule: "Щодня 09:00–20:00",
    imageUrl: "https://picsum.photos/seed/pp5/800/500",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Одеса,+вул.+Дерибасівська,+12",
  },
  {
    id: "pp6",
    city: "Дніпро",
    address: "просп. Дмитра Яворницького, 70",
    schedule: "Пн–Сб 10:00–20:00, Нд 11:00–17:00",
    imageUrl: "https://picsum.photos/seed/pp6/800/500",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Дніпро,+просп.+Дмитра+Яворницького,+70",
  },
];

// Список міст для селекта
export const pickupCities = [...new Set(pickupPoints.map((p) => p.city))];

// Зібрати Pickup для замовлення з вибраного пункту
export const toPickup = (point: PickupPoint): Pickup => ({
  pointId: point.id,
  address: `${point.city}, ${point.address}`,
});

// ---------- Хелпери: назви за id ----------

type Named = { id: string; name: string };

const namesByIds = (list: Named[], ids: string[]) =>
  ids.map((id) => list.find((x) => x.id === id)?.name).filter(Boolean) as string[];

export const getSeller = (p: Product) => sellers.find((s) => s.id === p.sellerId);
export const getCategory = (p: Product) => categories.find((c) => c.id === p.categoryId);
export const getProductTypeName = (p: Product) =>
  productTypes.find((t) => t.id === p.productTypeId)?.name ?? "";
export const getSubcultureNames = (p: Product) => namesByIds(subcultures, p.subcultureIds);
export const getMaterialNames = (p: Product) => namesByIds(materials, p.materialIds);
export const getColorObjects = (p: Product) => colors.filter((c) => p.colors.includes(c.id));