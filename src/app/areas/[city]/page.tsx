import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/json-ld";
import { PhotoLightbox, type LightboxPhoto } from "@/components/photo-lightbox";
import { ServiceCta } from "@/components/services/service-cta";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { ButtonLink } from "@/components/ui/button";
import { Eyebrow } from "@/components/ui/eyebrow";
import { areas, getArea } from "@/lib/areas";
import type { Photo } from "@/lib/photos";
import { getService, money, startingPrice } from "@/lib/services";
import { breadcrumbJsonLd, shareMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return areas.map((a) => ({ city: a.slug }));
}

export async function generateMetadata({ params }: PageProps<"/areas/[city]">): Promise<Metadata> {
  const { city } = await params;
  const area = getArea(city);
  if (!area) return {};
  return {
    title: area.metaTitle,
    description: area.metaDescription,
    alternates: { canonical: `/areas/${area.slug}` },
    ...shareMetadata(area.metaTitle, area.metaDescription, `/areas/${area.slug}`, {
      url: area.hero.src.src,
      width: area.hero.src.width,
      height: area.hero.src.height,
      alt: area.hero.alt,
    }),
  };
}

const trustPoints = [
  "Photos delivered by the next business day",
  "FAA Part 107 certified and fully insured",
  "Book and pay online, no account needed",
];

/** A photo that opens full screen. `index` is its place in the page's lightbox set. */
function ZoomPhoto({
  index,
  photo,
  sizes,
  className,
  preload,
}: {
  index: number;
  photo: Photo;
  sizes: string;
  className: string;
  preload?: boolean;
}) {
  return (
    <button
      type="button"
      data-lightbox-index={index}
      aria-label={`View larger: ${photo.alt}`}
      className={`group relative block w-full cursor-zoom-in overflow-hidden rounded-lg bg-midnight ${className}`}
    >
      <Image
        src={photo.src}
        alt={photo.alt}
        fill
        preload={preload}
        sizes={sizes}
        placeholder="blur"
        className="object-cover transition-transform duration-700 group-hover:scale-105"
      />
      {/* Always visible on touch screens; appears on hover or keyboard focus elsewhere. */}
      <span
        aria-hidden="true"
        className="absolute right-3 bottom-3 grid size-8 place-items-center rounded-full bg-midnight/60 text-ivory transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100 [@media(hover:hover)]:opacity-0"
      >
        <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.75">
          <path d="M14 4h6v6M20 4l-7 7M10 20H4v-6M4 20l7-7" />
        </svg>
      </span>
    </button>
  );
}

export default async function AreaPage({ params }: PageProps<"/areas/[city]">) {
  const { city } = await params;
  const area = getArea(city);
  if (!area) notFound();

  const featured = area.featuredServices.map(getService).filter((s) => s !== undefined);
  const otherAreas = areas.filter((a) => a.slug !== area.slug);
  const gallery = area.gallery.slice(0, 3);
  const neighborhoodPhotos = area.neighborhoods.flatMap((n) => (n.photo ? [{ ...n.photo, caption: n.name }] : []));
  // Every photo on the page except the service cards, in page order.
  const lightboxPhotos: LightboxPhoto[] = [area.hero, ...neighborhoodPhotos, ...gallery];
  const galleryStart = 1 + neighborhoodPhotos.length;
  const url = `${site.url}/areas/${area.slug}`;
  const travelFree = (site.coreTowns as readonly string[]).includes(area.town);

  return (
    <>
      <SiteHeader />
      <main>
        <PhotoLightbox photos={lightboxPhotos}>
          {/* Intro */}
          <section className="relative overflow-hidden">
            <div aria-hidden="true" className="contours-light absolute inset-x-0 top-0 h-[480px] opacity-[0.07]" />
            <div className="relative mx-auto grid max-w-7xl gap-10 px-5 pt-10 pb-16 sm:px-8 lg:grid-cols-[1.05fr_1fr] lg:items-center lg:gap-14 lg:pt-16 lg:pb-24">
              <div>
                <nav aria-label="Breadcrumb" className="text-sm text-slate">
                  <Link href="/#service-area" className="hover:text-midnight">
                    Service area
                  </Link>
                  <span aria-hidden="true" className="mx-2">
                    /
                  </span>
                  <span className="text-charcoal">{area.town}</span>
                </nav>
                <div className="mt-6">
                  <Eyebrow>{area.eyebrow}</Eyebrow>
                </div>
                <h1 className="mt-5 font-serif text-4xl leading-[1.1] text-midnight sm:text-5xl lg:text-6xl">
                  {area.headline[0]} <em className="italic">{area.headline[1]}</em>
                </h1>
                {area.intro.map((p) => (
                  <p key={p.slice(0, 24)} className="mt-6 max-w-xl text-lg leading-8 text-slate">
                    {p}
                  </p>
                ))}
                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <ButtonLink href={site.bookUrl} newTab size="lg">
                    Book in {area.town}
                  </ButtonLink>
                  <ButtonLink href="/quote" variant="outline" size="lg">
                    Get a Quote
                  </ButtonLink>
                </div>
                <ul className="mt-8 space-y-2 text-sm text-charcoal">
                  {[travelFree ? `No travel fee in ${area.town}` : null, ...trustPoints]
                    .filter((t) => t !== null)
                    .map((t) => (
                      <li key={t} className="flex items-center gap-3">
                        <span aria-hidden="true" className="size-1.5 shrink-0 rounded-full bg-lime" />
                        {t}
                      </li>
                    ))}
                </ul>
              </div>
              <ZoomPhoto index={0} photo={area.hero} preload className="aspect-[4/3]" sizes="(min-width: 1024px) 45vw, 100vw" />
            </div>
          </section>

          {/* Neighborhoods */}
          <section className="border-y border-hairline bg-paper">
            <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
              <Eyebrow>Neighborhoods</Eyebrow>
              <h2 className="mt-5 max-w-2xl font-serif text-3xl text-midnight sm:text-4xl">
                {area.neighborhoodsHeading ?? `Every corner of ${area.town}`}
              </h2>
              <ul
                className={`mt-10 grid gap-x-10 sm:grid-cols-2 ${
                  area.neighborhoods.some((n) => n.photo) ? "gap-y-12 lg:grid-cols-4 lg:gap-x-6" : "gap-y-6 lg:grid-cols-3"
                }`}
              >
                {area.neighborhoods.map((n) => (
                  <li key={n.name} className={n.photo ? "" : "border-t border-hairline pt-4"}>
                    {n.photo && (
                      <ZoomPhoto
                        index={1 + neighborhoodPhotos.findIndex((p) => p.caption === n.name)}
                        photo={n.photo}
                        className="mb-4 aspect-[3/2]"
                        sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                      />
                    )}
                    <h3 className="font-semibold text-charcoal">{n.name}</h3>
                    <p className="mt-1 text-sm leading-6 text-slate">{n.note}</p>
                  </li>
                ))}
              </ul>
              {otherAreas.length > 0 && (
                <p className="mt-12 leading-7 text-slate">
                  {area.nearbyNote} See also:{" "}
                  {otherAreas.map((a, i) => (
                    <span key={a.slug}>
                      {i > 0 && ", "}
                      <Link
                        href={`/areas/${a.slug}`}
                        className="font-semibold text-midnight underline decoration-lime decoration-2 underline-offset-4"
                      >
                        {a.town} real estate photography
                      </Link>
                    </span>
                  ))}
                </p>
              )}
            </div>
          </section>

          {/* Approach */}
          <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
            <h2 className="font-serif text-3xl text-midnight sm:text-4xl">How we shoot {area.town} listings</h2>
            <div className="mt-10 grid gap-10 md:grid-cols-3">
              {area.approach.map((a) => (
                <div key={a.title}>
                  <h3 className="text-lg font-semibold text-charcoal">{a.title}</h3>
                  <p className="mt-3 leading-7 text-slate">{a.body}</p>
                </div>
              ))}
            </div>
            {gallery.length > 0 && (
              <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {gallery.map((p, i) => (
                  <li key={p.alt}>
                    <ZoomPhoto
                      index={galleryStart + i}
                      photo={p}
                      className="aspect-[4/3]"
                      sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    />
                  </li>
                ))}
              </ul>
            )}
          </section>
        </PhotoLightbox>

        {/* Services */}
        <section className="border-y border-hairline bg-paper">
          <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
            <h2 className="font-serif text-3xl text-midnight sm:text-4xl">Services in {area.town}</h2>
            <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {featured.map((s) => (
                <li key={s.slug}>
                  <Link
                    href={`/services/${s.slug}`}
                    className="group flex h-full flex-col overflow-hidden rounded-lg border border-hairline bg-ivory transition-shadow hover:shadow-[0_8px_30px_rgba(32,36,39,0.10)]"
                  >
                    <div className="relative aspect-[4/3] overflow-hidden bg-midnight">
                      <Image
                        src={s.hero.src}
                        alt={s.hero.alt}
                        fill
                        sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                        placeholder="blur"
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>
                    <div className="flex flex-1 flex-col p-5">
                      <h3 className="font-semibold text-charcoal">{s.name}</h3>
                      <p className="mt-2 flex-1 text-sm leading-6 text-slate">{s.tagline}</p>
                      <p className="mt-4 text-xs font-semibold tracking-[0.16em] text-midnight uppercase">
                        From {money(startingPrice(s))}
                      </p>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-8">
              <Link
                href="/services"
                className="font-semibold text-midnight underline decoration-lime decoration-2 underline-offset-4"
              >
                See all services →
              </Link>
            </p>
          </div>
        </section>

        {/* FAQ */}
        <section className="bg-ivory">
          <div className="mx-auto max-w-3xl px-5 py-20 sm:px-8">
            <h2 className="font-serif text-3xl text-midnight sm:text-4xl">{area.town} questions</h2>
            <div className="mt-8 divide-y divide-charcoal/15 border-y border-charcoal/15">
              {area.faqs.map((faq) => (
                <details key={faq.q} className="group py-5">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-semibold text-charcoal">
                    {faq.q}
                    <span aria-hidden="true" className="text-xl text-slate transition-transform before:content-['+'] group-open:rotate-45" />
                  </summary>
                  <p className="mt-3 leading-7 text-slate">{faq.a}</p>
                </details>
              ))}
            </div>
            <p className="mt-8">
              <Link href="/faq" className="font-semibold text-midnight underline decoration-lime decoration-2 underline-offset-4">
                More questions and answers →
              </Link>
            </p>
          </div>
        </section>
      </main>
      <ServiceCta heading={`Listing in ${area.town}?`} />
      <SiteFooter />

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: `Real estate photography in ${area.town}, CA`,
          serviceType: "Real estate photography",
          description: area.metaDescription,
          url,
          image: `${site.url}${area.hero.src.src}`,
          provider: { "@type": "ProfessionalService", name: site.name, url: site.url, telephone: site.phoneE164 },
          areaServed: { "@type": "City", name: `${area.town}, CA` },
        }}
      />
      <JsonLd data={breadcrumbJsonLd([{ name: area.town, path: `/areas/${area.slug}` }])} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: area.faqs.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }}
      />
    </>
  );
}
