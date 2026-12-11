import { useEffect, useRef, useState } from "react";
import {
  createBrowserRouter,
  Link,
  NavLink,
  Outlet,
  RouterProvider,
  useLocation,
  useParams,
  useSearchParams,
} from "react-router";
import {
  businesses,
  categories,
  contactLinks,
  whatsappLink,
  type Business,
  type Category,
} from "./businesses";

const iconPaths = {
  shop: "M3 10l2-6h14l2 6M3 10v2a3 3 0 006 0 3 3 0 006 0 3 3 0 006 0v-2H3m2 5v5h14v-5m-9 5v-4h4v4M9 10l1-6m5 6-1-6",
  pin: "M20 10c0 5-8 10-8 10s-8-5-8-10a8 8 0 1116 0Z M12 7a3 3 0 100 6 3 3 0 000-6Z",
  arrow: "M4 12h15m-6-6 6 6-6 6",
  back: "M20 12H5m6 6-6-6 6-6",
  up: "M7 17 17 7M7 7h10v10",
  grid: "M3 3h7v7H3zm11 0h7v7h-7zM3 14h7v7H3zm11 0h7v7h-7z",
  people:
    "M16 21v-2a4 4 0 00-4-4H6a4 4 0 00-4 4v2m20 0v-2a4 4 0 00-3-4m-2-11a4 4 0 010 8M9 4a4 4 0 100 8 4 4 0 000-8Z",
  food: "M4 3v6a3 3 0 006 0V3M7 3v18M20 21V3c-4 1-5 5-5 9v2h5",
  case: "M3 7h18v13H3zm5 0V4h8v3M3 12c5 3 13 3 18 0m-9 1v3",
  leaf: "M3 21c2-6 6-10 12-13M7 15C3 5 15 3 21 3c0 9-3 17-14 12Z",
  search: "M10.5 4a6.5 6.5 0 100 13 6.5 6.5 0 000-13Zm5 11.5L21 21",
  menu: "M3 6h18M3 12h18M3 18h18",
  close: "m6 6 12 12M18 6 6 18",
  image: "M3 4h18v16H3zm0 13 5-5 4 4 3-3 6 6M15 8h.01",
  chat: "M21 11.5a9 9 0 01-13 8L3 21l1.5-4.5A9 9 0 1121 11.5Z M9 8c0 3 2 5 5 6l1-1",
};

function Icon({
  name,
  className = "size-5",
}: {
  name: keyof typeof iconPaths;
  className?: string;
}) {
  return (
    <svg
      aria-hidden="true"
      className={`shrink-0 ${className}`}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={iconPaths[name]} />
    </svg>
  );
}

const shell =
  "mx-auto w-[calc(100%-2rem)] max-w-[1280px] sm:w-[calc(100%-4rem)] xl:w-[calc(100%-7rem)]";
const primary =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-gold px-5 text-sm font-bold text-navy transition-colors hover:bg-[#ffda8d]";
const outline =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-navy/20 bg-white px-4 text-sm font-semibold text-navy transition-colors hover:bg-[#edf1f7]";
const area = "Padukuhan Salakan, Potorono, Banguntapan, Bantul, DI Yogyakarta";
const mapsLink = (query = area) =>
  (query === area && contactLinks.mapsUrl?.trim()) ||
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
const nav = [
  ["/", "Beranda"],
  ["/umkm", "Daftar UMKM"],
  ["/kategori", "Kategori"],
  ["/tentang", "Tentang"],
  ["/kontak", "Kontak"],
];

function Brand({ footer = false }: { footer?: boolean }) {
  return (
    <Link to="/" className="inline-flex min-h-11 w-fit items-center gap-3 rounded-md">
      <span
        className={`grid size-11 place-items-center rounded-[11px] ${footer ? "bg-gold text-navy" : "bg-navy text-gold"}`}
      >
        <Icon name="shop" className="size-6" />
      </span>
      <span>
        <span className="block font-display text-[17px] leading-tight font-bold">UMKM Salakan</span>
        <span className="mt-0.5 block text-sm leading-tight">Potorono, Bantul</span>
      </span>
    </Link>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const location = useLocation();
  useEffect(() => {
    setOpen(false);
  }, [location.pathname, location.search]);
  return (
    <header
      className="relative z-20 border-b border-line bg-white"
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          setOpen(false);
          menuButton.current?.focus();
        }
      }}
    >
      <div className={`${shell} flex min-h-[76px] items-center justify-between gap-4`}>
        <Brand />
        <nav aria-label="Navigasi utama" className="hidden items-center gap-1 lg:flex xl:gap-2">
          {nav.map(([path, label]) => (
            <NavLink
              key={path}
              to={path}
              end={path === "/"}
              className={({ isActive }) =>
                `flex min-h-11 items-center rounded-lg px-3 text-sm font-semibold xl:px-4 ${isActive ? "bg-[#f1f3f7] text-navy" : "text-ink hover:bg-paper hover:text-navy"}`
              }
            >
              {label}
            </NavLink>
          ))}
        </nav>
        <a
          href={mapsLink()}
          target="_blank"
          rel="noreferrer"
          className="hidden min-h-11 items-center gap-2 rounded-full border border-line bg-paper px-4 text-sm font-semibold hover:bg-[#f5ecd9] lg:inline-flex"
        >
          <Icon name="pin" className="size-[17px]" /> Potorono, Bantul
        </a>
        <button
          ref={menuButton}
          type="button"
          aria-label={open ? "Tutup menu" : "Buka menu"}
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen(!open)}
          className="grid size-11 place-items-center rounded-lg border border-line lg:hidden"
        >
          <Icon name={open ? "close" : "menu"} />
        </button>
      </div>
      <nav
        id="mobile-nav"
        aria-label="Navigasi seluler"
        hidden={!open}
        className="absolute inset-x-0 top-full border-b border-line bg-white p-4 shadow-lg lg:hidden"
      >
        {nav.map(([path, label]) => (
          <NavLink
            key={path}
            to={path}
            end={path === "/"}
            onClick={() => setOpen(false)}
            className={({ isActive }) =>
              `flex min-h-11 items-center rounded-lg px-4 text-sm font-semibold ${isActive ? "bg-[#f1f3f7]" : "hover:bg-paper"}`
            }
          >
            {label}
          </NavLink>
        ))}
      </nav>
    </header>
  );
}

function Photo({
  src,
  alt,
  className = "",
  priority = false,
}: {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
}) {
  const [failed, setFailed] = useState(false);
  return failed ? (
    <div className={`grid place-items-center bg-[#e8e5dc] text-ink ${className}`}>
      <span className="flex items-center gap-2 px-3 text-sm">
        <Icon name="image" /> Foto belum tersedia
      </span>
    </div>
  ) : (
    <img
      src={src}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : undefined}
      decoding="async"
      onError={() => setFailed(true)}
      className={`object-cover ${className}`}
    />
  );
}

function SectionHeading({
  label,
  title,
  description,
  className = "",
}: {
  label: string;
  title: string;
  description: string;
  className?: string;
}) {
  return (
    <div className={className}>
      <p className="mb-2.5 text-sm font-bold tracking-[.14em] text-[#78530e] uppercase">{label}</p>
      <h2 className="font-display text-[27px] leading-tight font-bold tracking-[-.035em] sm:text-[36px]">
        {title}
      </h2>
      <p className="mt-2.5 max-w-2xl text-sm leading-7 text-ink sm:text-base">{description}</p>
    </div>
  );
}

function CategoryCards({ showCounts = true }: { showCounts?: boolean }) {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      {categories.map((category) => {
        const count = businesses.filter((item) => item.category === category.id).length;
        return (
          <Link
            key={category.id}
            to={`/umkm?kategori=${category.id}`}
            className="group flex min-h-[114px] items-center gap-4 rounded-xl border border-line bg-white p-4 transition-colors hover:border-[#c5ad7c] lg:p-5"
          >
            <span
              className={`grid size-[50px] shrink-0 place-items-center rounded-xl ${category.tint}`}
            >
              <Icon name={category.icon} className="size-[24px]" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block font-display text-[16px] leading-tight font-semibold">
                {category.name}
              </span>
              <span className="mt-1.5 block text-sm text-ink">{showCounts ? `${count} UMKM` : ""}</span>
            </span>
            <Icon
              name="arrow"
              className="size-[19px] text-ink transition-transform group-hover:translate-x-0.5"
            />
          </Link>
        );
      })}
    </div>
  );
}

function CategoryBadge({ category }: { category: Category }) {
  return (
    <span
      className={`inline-flex w-fit items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${category.tint}`}
    >
      <Icon name={category.icon} className="size-3.5" />
      {category.name}
    </span>
  );
}

const homePhotos: Readonly<Partial<Record<string, string>>> = {
  "/images/a-0.webp": "/imports/WhatsApp_Image_2026-12-03_at_10.35.03_PM__1_-2.jpeg",
  "/images/a-1.webp": "/imports/WhatsApp_Image_2026-12-07_at_12.42.57_AM-6.jpeg",
  "/images/a-2.webp": "/imports/WhatsApp_Image_2026-12-06_at_11.00.10_PM-6.jpeg",
  "/images/a-3.webp": "/imports/WhatsApp_Image_2026-12-03_at_10.40.22_PM__1_-2.jpeg",
  "/images/a-4.webp": "/imports/WhatsApp_Image_2026-12-03_at_10.39.42_PM__1_-4.jpeg",
  "/images/a-5.webp": "/imports/Screenshot_2026-12-03_233349.png-6.jpg",
};

const listingPhotos: Readonly<Partial<Record<string, string>>> = {
  "/images/a-0.webp": "/imports/WhatsApp_Image_2026-12-03_at_10.35.03_PM__2_.jpeg",
  "/images/a-1.webp": "/imports/WhatsApp_Image_2026-12-07_at_12.42.57_AM-1.jpeg",
  "/images/a-2.webp": "/imports/WhatsApp_Image_2026-12-06_at_11.00.10_PM-1.jpeg",
  "/images/a-3.webp": "/imports/WhatsApp_Image_2026-12-03_at_10.40.22_PM-1.jpeg",
  "/images/a-4.webp": "/imports/WhatsApp_Image_2026-12-03_at_10.39.42_PM__1_.jpeg",
  "/images/a-5.webp": "/imports/Screenshot_2026-12-03_233349.png-1.jpg",
  "/images/a-6.webp": "/imports/WhatsApp_Image_2026-12-06_at_11.00.07_PM__1_-1.jpeg",
  "/images/b-1.webp": "/imports/WhatsApp_Image_2026-12-03_at_10.41.53_PM__1_.jpeg",
  "/images/b-2.webp": "/imports/WhatsApp_Image_2026-12-03_at_11.16.14_PM-1.jpeg",
  "/images/b-3.webp": "/imports/WhatsApp_Image_2026-12-01_at_12.30.46_PM.jpeg",
  "/images/b-4.webp": "/imports/WhatsApp_Image_2026-12-04_at_12.50.45_AM__2_-1.jpeg",
  "/images/b-5.webp": "/imports/WhatsApp_Image_2026-12-03_at_11.17.41_PM__1_.jpeg",
  "/images/a-7.webp": "/imports/Screenshot_2026-12-04_000229__1_-1.jpg",
  "/images/a-8.webp": "/imports/WhatsApp_Image_2026-12-03_at_11.41.46_PM.jpeg",
  "/images/b-0.webp": "/imports/WhatsApp_Image_2026-12-04_at_12.22.39_AM-1.jpeg",
};

function BusinessCard({ item, image = item.image }: { item: Business; image?: string }) {
  const category = categories.find(({ id }) => id === item.category)!;
  return (
    <article className="flex min-w-0 flex-col overflow-hidden rounded-2xl border border-line bg-white">
      <div className="overflow-hidden bg-[#eee7d8]">
        <Photo
          src={image}
          alt={`Ilustrasi produk ${item.name}`}
          className="aspect-[16/9] w-full"
        />
      </div>
      <div className="flex flex-1 flex-col p-5">
        <CategoryBadge category={category} />
        <h3 className="mt-3 font-display text-lg font-semibold">{item.name}</h3>
        <p className="mt-1.5 mb-4 flex-1 text-sm leading-6 text-ink">{item.description}</p>
        <Link
          to={`/umkm/${item.id}`}
          aria-label={`Lihat detail ${item.name}`}
          className={`${outline} w-full justify-between`}
        >
          Lihat Detail <Icon name="arrow" className="size-4" />
        </Link>
      </div>
    </article>
  );
}

function Directory({ home = false }: { home?: boolean }) {
  const [params, setParams] = useSearchParams();
  const [query, setQuery] = useState("");
  const rawCategory = params.get("kategori");
  const selected = categories.find(({ id }) => id === rawCategory)?.id ?? "";
  const changeCategory = (id: string) => {
    const next = new URLSearchParams(params);
    if (id) next.set("kategori", id);
    else next.delete("kategori");
    setParams(next, { replace: true, preventScrollReset: true });
  };
  const term = query.trim().toLocaleLowerCase("id");
  const filtered = businesses.filter(
    (item) =>
      (!selected || item.category === selected) &&
      `${item.name} ${item.description} ${categories.find(({ id }) => id === item.category)?.name}`
        .toLocaleLowerCase("id")
        .includes(term),
  );
  const shown = home && !term && !selected ? filtered.slice(0, 6) : filtered;
  return (
    <section className={home ? "border-y border-line bg-[#f5f2eb] py-14 sm:py-18" : "pb-16"}>
      <div className={shell}>
        {home && (
          <SectionHeading
            label="Direktori lokal"
            title="Daftar UMKM Salakan"
            description="Temukan produk dan layanan dari para pelaku usaha Padukuhan Salakan."
          />
        )}
        <div
          className={`${home ? "mt-6" : ""} flex flex-col gap-3 rounded-xl border border-line bg-white p-3 md:flex-row md:items-center md:p-4`}
        >
          <label className="flex min-h-11 flex-[2] items-center gap-3 rounded-lg border border-line px-3 text-ink focus-within:ring-2 focus-within:ring-navy">
            <Icon name="search" />
            <span className="sr-only">Cari UMKM</span>
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Cari nama UMKM atau produk..."
              className="min-h-11 w-full min-w-0 text-sm text-navy placeholder:text-ink focus-visible:outline-none"
            />
          </label>
          <label className="flex min-h-11 flex-1 items-center rounded-lg border border-line px-3">
            <span className="sr-only">Filter kategori</span>
            <select
              value={selected}
              onChange={(event) => changeCategory(event.target.value)}
              className="min-h-11 w-full min-w-0 bg-white text-sm font-medium"
            >
              <option value="">Semua kategori</option>
              {categories.map(({ id, name }) => (
                <option key={id} value={id}>
                  {name}
                </option>
              ))}
            </select>
          </label>
        </div>
        <p className="my-5 text-sm font-medium text-ink" role="status">
          Menampilkan {shown.length} dari {businesses.length} UMKM
        </p>
        {shown.length ? (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {shown.map((item) => (
              <BusinessCard key={item.id} item={item} image={(home ? homePhotos : listingPhotos)[item.image]} />
            ))}
          </div>
        ) : (
          <div className="grid justify-items-center gap-3 rounded-2xl border border-line bg-white p-8 text-center">
            <Icon name="search" className="size-8" />
            <h3 className="font-display text-xl font-semibold">UMKM tidak ditemukan</h3>
            <p className="text-sm text-ink">Coba kata kunci lain atau pilih kategori berbeda.</p>
            <button
              type="button"
              className={outline}
              onClick={() => {
                setQuery("");
                changeCategory("");
              }}
            >
              Atur ulang pencarian
            </button>
          </div>
        )}
        {home && !term && !selected && (
          <div className="mt-8 text-center">
            <Link to="/umkm" className={outline}>
              Lihat Semua UMKM <Icon name="arrow" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}

function Home() {
  return (
    <>
      <div className={`${shell} mt-5 sm:mt-8`}>
        <section className="relative isolate flex min-h-[420px] items-center overflow-hidden rounded-[22px] bg-[#14223a] lg:min-h-[452px]">
          <Photo
            src="/images/pasar.webp"
            alt="Ilustrasi pedagang jajanan di pasar desa"
            priority
            className="absolute inset-0 h-full w-full object-[63%_53%] lg:left-auto lg:w-[79%]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[linear-gradient(90deg,#111e32_0%,#111e32f5_22%,#111e32db_47%,#111e3266_100%)] lg:bg-[linear-gradient(90deg,#111e32_0%,#111e32_17%,#111e32ed_30%,#111e32ab_48%,#111e3218_77%,#111e322a_100%)]"
          />
          <div className="relative z-[1] w-full px-6 pt-10 pb-17 text-white sm:px-11 lg:px-[60px]">
            <p className="inline-flex min-h-8 w-fit items-center gap-2 rounded-full border border-gold/40 bg-[#17283be8] px-3 text-sm font-semibold text-[#ffe1a1]">
              <span className="size-2 rounded-full bg-gold" /> Direktori Usaha Lokal
            </p>
            <h1 className="mt-5 font-display text-[clamp(2rem,5.5vw,3.7rem)] leading-[1.13] font-bold tracking-[-.045em]">
              UMKM Padukuhan
              <br />
              <span className="text-gold">Salakan, Potorono</span>
            </h1>
            <p className="mt-4 max-w-[460px] text-sm leading-7 text-[#f3f0e8] sm:text-base">
              Kenali produk, layanan, dan para pelaku usaha lokal dari Padukuhan Salakan, Potorono,
              Bantul.
            </p>
            <Link to="/umkm" className={`${primary} mt-6`}>
              Jelajahi UMKM <Icon name="arrow" className="size-[18px]" />
            </Link>
          </div>
          <span className="absolute right-6 bottom-16 hidden items-center gap-1.5 rounded-full border border-white/35 bg-[#172536f0] px-3 py-1.5 text-sm text-white lg:inline-flex">
            <Icon name="pin" className="size-4 text-gold" /> Salakan, Bantul
          </span>
        </section>
      </div>
      <section className={`${shell} py-12 sm:py-[58px]`}>
        <SectionHeading
          label="Kategori usaha"
          title="Jelajahi Berdasarkan Kategori"
          description="Pilih kategori untuk menemukan produk dan layanan yang Anda cari."
          className="mb-6"
        />
        <CategoryCards showCounts={false} />
      </section>
      <Directory home />
      <AboutBlock home />
    </>
  );
}

function PageIntro({
  label,
  title,
  description,
}: {
  label: string;
  title: string;
  description: string;
}) {
  return (
    <div className={`${shell} py-9 sm:py-13`}>
      <Link
        to="/"
        className="mb-4 inline-flex min-h-11 items-center gap-2 rounded-md text-sm font-semibold hover:underline"
      >
        <Icon name="back" className="size-4" /> Beranda
      </Link>
      <p className="mb-3 text-sm font-bold tracking-[.14em] text-[#78530e] uppercase">{label}</p>
      <h1 className="font-display text-3xl leading-tight font-bold tracking-[-.035em] sm:text-5xl">
        {title}
      </h1>
      <p className="mt-3 max-w-2xl text-base leading-7 text-ink">{description}</p>
    </div>
  );
}

function Listing() {
  return (
    <>
      <PageIntro
        label="Direktori lokal"
        title="Daftar UMKM Salakan"
        description="Cari produk atau layanan dari 15 usaha lokal di Padukuhan Salakan."
      />
      <Directory />
    </>
  );
}

function CategoriesPage() {
  return (
    <>
      <PageIntro
        label="Direktori lokal"
        title="Kategori Usaha"
        description="Jelajahi usaha kuliner, jasa, serta agribisnis dan peternakan di Padukuhan Salakan."
      />
      <div className={`${shell} pb-18`}>
        <CategoryCards />
      </div>
    </>
  );
}

function AboutBlock({ home = false }: { home?: boolean }) {
  return (
    <section className={`${shell} ${home ? "py-14 sm:py-18" : "pb-16"}`}>
      <div className="grid items-center gap-7 overflow-hidden rounded-2xl border border-line bg-white md:grid-cols-2 md:gap-0">
        <Photo
          src="/images/b-7.webp"
          alt="Ilustrasi jalan padukuhan di Bantul"
          className="aspect-[16/9] h-full min-h-56 w-full"
        />
        <div className="px-6 pb-7 md:p-8 lg:p-11">
          {home ? (
            <SectionHeading
              label="Profil padukuhan"
              title="Mengenal Padukuhan Salakan"
              description="Salakan berada di Kalurahan Potorono, Kapanewon Banguntapan, Kabupaten Bantul. Direktori ini membantu pengunjung mengenal produk dan layanan warga setempat."
            />
          ) : (
            <>
              <h2 className="font-display text-2xl font-semibold">Usaha warga Padukuhan Salakan</h2>
              <p className="mt-3 text-base leading-7 text-ink">
                Salakan berada di Kalurahan Potorono, Kapanewon Banguntapan, Kabupaten Bantul,
                Daerah Istimewa Yogyakarta. Direktori ini memudahkan pengunjung menemukan produk dan
                layanan warga, mulai dari jajanan rumahan hingga hasil kebun.
              </p>
              <p className="mt-3 text-sm leading-6 text-ink">
                Nama usaha, profil, dan foto di situs ini adalah contoh. Alamat dan nomor kontak
                belum terverifikasi.
              </p>
            </>
          )}
          <Link to={home ? "/tentang" : "/umkm"} className={`${outline} mt-5`}>
            {home ? "Tentang Salakan" : "Jelajahi UMKM"} <Icon name="arrow" className="size-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <>
      <PageIntro
        label="Profil padukuhan"
        title="Tentang Padukuhan Salakan"
        description="Kenali wilayah Padukuhan Salakan dan tujuan direktori usaha lokal ini."
      />
      <AboutBlock />
    </>
  );
}

function MapPanel({
  query,
  specific = false,
  mapsUrl,
  showCaption = true,
}: {
  query: string;
  specific?: boolean;
  mapsUrl?: Business["mapsUrl"];
  showCaption?: boolean;
}) {
  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-white">
      <iframe
        title={
          specific
            ? "Peta lokasi usaha di Google Maps"
            : "Peta area Padukuhan Salakan di Google Maps"
        }
        src={`https://maps.google.com/maps?q=${encodeURIComponent(query)}&z=${specific ? 17 : 14}&output=embed`}
        referrerPolicy="no-referrer-when-downgrade"
        loading="lazy"
        className="block h-64 w-full border-0 bg-[#e7eee1]"
      />
      <div className="flex flex-wrap items-center justify-between gap-3 p-4">
        {showCaption && (
          <p className="text-sm text-ink">
            {specific ? "Lokasi usaha" : "Peta wilayah Salakan, bukan titik lokasi pasti."}
          </p>
        )}
        <a
          className={outline}
          href={mapsUrl?.trim() || mapsLink(query)}
          target="_blank"
          rel="noreferrer"
        >
          Buka Google Maps <Icon name="up" className="size-4" />
        </a>
      </div>
    </div>
  );
}

function ContactButton({ href }: { href: string | null }) {
  const dialog = useRef<HTMLDialogElement>(null);
  if (href)
    return (
      <a className={primary} href={href} target="_blank" rel="noreferrer">
        <Icon name="chat" /> Hubungi via WhatsApp
      </a>
    );
  return (
    <>
      <button type="button" className={primary} onClick={() => dialog.current?.showModal()}>
        <Icon name="chat" /> Hubungi via WhatsApp
      </button>
      <dialog
        ref={dialog}
        aria-labelledby="whatsapp-title"
        className="fixed inset-0 m-auto w-[calc(100%-2rem)] max-w-md rounded-2xl border border-line bg-white p-6 text-navy shadow-xl backdrop:bg-navy/65"
      >
        <h2 id="whatsapp-title" className="font-display text-xl font-semibold">
          WhatsApp belum tersedia
        </h2>
        <p className="mt-3 text-sm leading-6 text-ink">
          Nomor WhatsApp belum terverifikasi. Tidak ada pesan yang dikirim.
        </p>
        <form method="dialog" className="mt-5">
          <button autoFocus className={outline}>
            Tutup
          </button>
        </form>
      </dialog>
    </>
  );
}

function Contact() {
  return (
    <>
      <PageIntro
        label="Informasi wilayah"
        title="Kontak & Lokasi"
        description="Lihat area Padukuhan Salakan atau buka profil UMKM untuk memeriksa kontak usaha."
      />
      <div className={`${shell} grid gap-5 pb-16 lg:grid-cols-[1fr_1.5fr]`}>
        <section className="rounded-2xl border border-line bg-white p-6">
          <h2 className="font-display text-xl font-semibold">Padukuhan Salakan</h2>
          <p className="mt-3 flex gap-2 text-sm leading-6 text-ink">
            <Icon name="pin" />
            {area}
          </p>
          <p className="mt-4 text-sm leading-6 text-ink">
            Nomor WhatsApp pengelola direktori belum tersedia. Untuk pertanyaan tentang produk dan
            layanan, periksa kontak pada halaman detail usaha.
          </p>
          <Link className={`${outline} mt-5`} to="/umkm">
            Daftar UMKM <Icon name="arrow" className="size-4" />
          </Link>
        </section>
        <MapPanel query={area} />
      </div>
    </>
  );
}

function Detail() {
  const { slug } = useParams();
  const item = businesses.find(({ id }) => id === slug);
  if (!item) return <NotFound />;
  const category = categories.find(({ id }) => id === item.category)!;
  const whatsappUrl = whatsappLink(item.whatsapp);
  const hideWhatsAppNote = item.id === "Mangut-Mbah-Pono" || item.id === "Warung-MBah-Marlin";
  const detailPhotos: Partial<Record<string, string>> = {
    "Mangut-Mbah-Pono": "/imports/WhatsApp_Image_2026-12-03_at_10.35.03_PM__2_-6.jpeg",
    "Wans-Cake-&-Bakery": "/imports/WhatsApp_Image_2026-12-07_at_12.42.57_AM-5.jpeg",
    "Bakso-Cak-Min-Malang": "/imports/WhatsApp_Image_2026-12-06_at_11.00.10_PM-4.jpeg",
    "Manis-Juice": "/imports/WhatsApp_Image_2026-12-03_at_10.40.22_PM-2.jpeg",
    "Lesehan-Tunggak-Semi": "/imports/WhatsApp_Image_2026-12-03_at_10.39.42_PM__1_-3.jpeg",
    "Seblak-Maestro": "/imports/Screenshot_2026-12-03_233349.png-4.jpg",
    "Buah-Haus": "/imports/WhatsApp_Image_2026-12-06_at_11.00.07_PM__1_-2.jpeg",
    "Warung-Mba-Atun": "/imports/WhatsApp_Image_2026-12-03_at_10.41.53_PM__1_-1.jpeg",
    "Plataran-Santai-(PLASA)": "/imports/WhatsApp_Image_2026-12-03_at_11.16.14_PM__1_.jpeg",
    "Warung-MBah-Marlin": "/imports/WhatsApp_Image_2026-12-04_at_12.19.48_AM__1_-2.jpeg",
    "Kopi-Potorono": "/imports/WhatsApp_Image_2026-12-04_at_12.50.45_AM__2_-3.jpeg",
    "Warung-Kelontong-Bu-Mus": "/imports/WhatsApp_Image_2026-12-03_at_11.17.41_PM-1.jpeg",
    "Friend-Tailor": "/imports/Screenshot_2026-12-04_000229__1_-2.jpg",
    "Pakan-Burung-dan Ternak-Pak-Beni": "/imports/WhatsApp_Image_2026-12-03_at_11.18.33_PM-1.jpeg",
    "Toko-Buah-Hidroponik": "/imports/WhatsApp_Image_2026-12-04_at_12.22.39_AM-2.jpeg",
  };
  const image = detailPhotos[item.id];
  const showDetailNotes = !image;
  return (
    <div className={`${shell} py-8 sm:py-12`}>
      <Link
        to="/umkm"
        className="mb-5 inline-flex min-h-11 items-center gap-2 rounded-md text-sm font-semibold hover:underline"
      >
        <Icon name="back" className="size-4" /> Kembali ke Daftar UMKM
      </Link>
      <article className="grid gap-6 lg:grid-cols-2">
        <Photo
          key={item.id}
          src={image ?? item.image}
          alt={`Ilustrasi produk ${item.name}`}
          priority
          className="aspect-[4/3] w-full rounded-2xl"
        />
        <div className="rounded-2xl border border-line bg-white p-6 sm:p-8">
          <CategoryBadge category={category} />
          <h1 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-4xl">
            {item.name}
          </h1>
          <p className="mt-3 text-base leading-7 text-ink">
            {item.id === "Seblak-Maestro"
              ? "Seblak ala Sunda dengan sistem ambil topping sendiri (prasmanan) dan dimasak dadakan, kuahnya beraroma kencur dengan pilihan rasa pedas atau gurih."
              : item.description}
          </p>
          {showDetailNotes && <h2 className="mt-6 font-display text-lg font-semibold">Profil usaha</h2>}
          {item.id !== "Friend-Tailor" && (
            <p className="mt-1.5 text-sm leading-6 text-ink">{item.profile}</p>
          )}
          <h2 className="mt-5 font-display text-lg font-semibold">Alamat & kontak</h2>
          {showDetailNotes && (
            <p className="mt-1.5 flex items-start gap-2 text-sm leading-6 text-ink">
              <Icon name="pin" />
              {item.address ?? "Alamat lengkap dan koordinat belum tersedia."}
            </p>
          )}
          {!hideWhatsAppNote && !whatsappUrl && <p className="mt-2 text-sm text-ink">WhatsApp: belum tersedia</p>}
          <div className="mt-4">
            <ContactButton href={whatsappUrl} />
          </div>
          {showDetailNotes && <p className="mt-5 text-sm text-ink">Profil dan foto ini merupakan contoh.</p>}
        </div>
      </article>
      <section className="mt-8">
        <h2 className="mb-3 font-display text-2xl font-semibold">Lokasi</h2>
        <MapPanel
          query={item.coordinates || item.address || area}
          specific={Boolean(item.coordinates || item.address)}
          mapsUrl={item.mapsUrl}
          showCaption={showDetailNotes}
        />
      </section>
    </div>
  );
}

function NotFound() {
  return (
    <div className={`${shell} py-20 text-center`}>
      <p className="font-display text-6xl font-bold text-[#78530e]">404</p>
      <h1 className="mt-4 font-display text-3xl font-bold">Halaman tidak ditemukan</h1>
      <p className="mt-3 text-base text-ink">Tautan tidak tersedia atau alamat halaman keliru.</p>
      <Link to="/" className={`${primary} mt-6`}>
        <Icon name="back" /> Kembali ke Beranda
      </Link>
    </div>
  );
}

function Footer() {
  return (
    <footer className="bg-navy text-white">
      <div className={`${shell} grid gap-8 py-11 md:grid-cols-[1.35fr_1fr_1fr]`}>
        <div>
          <Brand footer />
          <p className="mt-3 max-w-[310px] text-sm leading-6 text-[#e2e8f1]">
            Direktori usaha lokal Padukuhan Salakan, Potorono, Bantul. Entri dan foto merupakan
            contoh.
          </p>
        </div>
        <div>
          <h2 className="font-display text-base font-semibold">Jelajahi</h2>
          <ul className="mt-2 grid grid-cols-2 gap-x-2">
            {nav.slice(1).map(([path, label]) => (
              <li key={path}>
                <Link
                  className="inline-flex min-h-11 items-center rounded text-sm text-[#e2e8f1] hover:underline"
                  to={path}
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="font-display text-base font-semibold">Lokasi</h2>
          <a
            href={mapsLink()}
            target="_blank"
            rel="noreferrer"
            className="mt-2 inline-flex min-h-11 items-center gap-2 rounded text-sm text-[#e2e8f1] hover:underline"
          >
            <Icon name="pin" className="size-4 text-gold" /> Potorono, Banguntapan, Bantul{" "}
            <Icon name="up" className="size-4" />
          </a>
        </div>
      </div>
      <div className="border-t border-white/20">
        <p className={`${shell} py-4 text-sm text-[#e2e8f1]`}>
          © {new Date().getFullYear()} UMKM Salakan · Potorono, Bantul
        </p>
      </div>
    </footer>
  );
}

function Layout() {
  const { pathname } = useLocation();
  const main = useRef<HTMLElement>(null);
  const lastPath = useRef(pathname);
  useEffect(() => {
    const name =
      businesses.find(({ id }) => pathname === `/umkm/${id}`)?.name ??
      nav.find(([path]) => path === pathname)?.[1] ??
      "Halaman tidak ditemukan";
    document.title =
      pathname === "/" ? "UMKM Salakan · Direktori Usaha Lokal Potorono" : `${name} · UMKM Salakan`;
    if (lastPath.current === pathname) return;
    lastPath.current = pathname;
    window.scrollTo(0, 0);
    main.current?.focus({ preventScroll: true });
  }, [pathname]);
  return (
    <div className="flex min-h-screen flex-col">
      <a href="#konten" className="sr-only z-30 bg-white p-3 focus:not-sr-only focus:absolute">
        Langsung ke konten
      </a>
      <Header />
      <main id="konten" ref={main} tabIndex={-1} className="flex-1 outline-none">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

const router = createBrowserRouter([
  {
    Component: Layout,
    children: [
      { index: true, Component: Home },
      { path: "umkm", Component: Listing },
      { path: "umkm/:slug", Component: Detail },
      { path: "kategori", Component: CategoriesPage },
      { path: "tentang", Component: About },
      { path: "kontak", Component: Contact },
      { path: "*", Component: NotFound },
    ],
  },
]);

export default function App() {
  return <RouterProvider router={router} />;
}
