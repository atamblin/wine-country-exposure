import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { JsonLd } from "@/components/json-ld";
import { ServiceCta } from "@/components/services/service-cta";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { ButtonLink } from "@/components/ui/button";
import { Eyebrow } from "@/components/ui/eyebrow";
import { photos, type Photo } from "@/lib/photos";
import { addons, packages } from "@/lib/pricing";
import { getService, money, startingPrice } from "@/lib/services";
import { breadcrumbJsonLd, shareMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

const path = "/services/realsee-3d-tours";
const title = "LiDAR 3D Scanning & Realsee Tours, Sonoma County";
const description =
  "LiDAR 3D scanning in Sonoma County: 3D tours for homes, wineries and venues, plus E57 point clouds and measured floor plans for architects and builders.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: path },
  ...shareMetadata(title, description, path),
};

const tourSrc = "https://realsee.ai/d4XXO79n";

const lowest = (tiers: { price: number }[]) => Math.min(...tiers.map((t) => t.price));
const tourAddon = addons.find((a) => a.id === "matterport")!;
const homeTourFrom = lowest(tourAddon.tiers);

/* ------------------------------------------------------------------ */
/* What one scan creates                                                */
/* ------------------------------------------------------------------ */

type Creation = {
  name: string;
  body: string;
  visual: React.ReactNode;
};

function PhotoFill({ photo, className = "" }: { photo: Photo; className?: string }) {
  return (
    <Image
      src={photo.src}
      alt={photo.alt}
      fill
      sizes="(min-width: 1024px) 30vw, (min-width: 640px) 50vw, 100vw"
      placeholder="blur"
      className={`object-cover ${className}`}
    />
  );
}

/** Walk-to hotspot like the ones viewers tap in a tour. */
function Hotspot({ className }: { className: string }) {
  return (
    <span aria-hidden="true" className={`absolute ${className}`}>
      <span className="absolute -inset-3 animate-ping rounded-full bg-white/30" />
      <span className="relative block size-6 rounded-full border-2 border-white bg-white/25 backdrop-blur-sm" />
    </span>
  );
}

const creations: Creation[] = [
  {
    name: "A walk-through 3D tour",
    body: "Viewers tap a spot on the floor to move there and drag to look around, room by room, on any phone or computer.",
    visual: (
      <>
        <PhotoFill photo={photos.oceanViewGreatRoom} />
        <Hotspot className="bottom-[22%] left-[38%]" />
        <Hotspot className="bottom-[30%] left-[68%]" />
      </>
    ),
  },
  {
    name: "Dollhouse view",
    body: "The whole property at once, so people see how every room, stair and patio connects before they visit.",
    visual: <PhotoFill photo={photos.matterportDollhouse} />,
  },
  {
    name: "Measured floor plan",
    body: "Drawn from the laser measurements, with room names. Ready for the MLS, a brochure or an event planner.",
    visual: <PhotoFill photo={photos.floorPlan} className="!object-contain bg-white p-4" />,
  },
  {
    name: "Measure tool",
    body: "Anyone can check the width of a room or a wall right inside the tour, accurate to about 0.4 inch.",
    visual: (
      <>
        <PhotoFill photo={photos.familyRoomKitchen} />
        <span aria-hidden="true" className="absolute inset-x-[14%] top-[58%] flex items-center">
          <span className="size-2.5 rounded-full border-2 border-white bg-lime" />
          <span className="h-0.5 flex-1 bg-lime" />
          <span className="size-2.5 rounded-full border-2 border-white bg-lime" />
        </span>
        <span
          aria-hidden="true"
          className="absolute top-[47%] left-1/2 -translate-x-1/2 rounded bg-charcoal/85 px-2 py-0.5 text-xs font-semibold text-white"
        >
          18&prime; 4&Prime;
        </span>
      </>
    ),
  },
  {
    name: "24K panoramas, 8x zoom",
    body: "Each scan spot is a 300-megapixel panorama. Zoom in on a fireplace, a label on a barrel or the view out the window.",
    visual: (
      <>
        <PhotoFill photo={photos.patioValleyView} />
        <span
          aria-hidden="true"
          className="absolute right-3 bottom-3 size-24 overflow-hidden rounded-full border-2 border-white shadow-lg"
        >
          <Image
            src={photos.patioValleyView.src}
            alt=""
            fill
            sizes="300px"
            className="scale-[3] object-cover object-[70%_40%]"
          />
        </span>
      </>
    ),
  },
  {
    name: "Aerial view, linked in",
    body: "We fly a drone panorama of the land and link it into the tour, so viewers can jump from the living room to the sky.",
    visual: (
      <>
        <PhotoFill photo={photos.vineyardEstate} />
        <span
          aria-hidden="true"
          className="absolute top-3 left-3 rounded-full bg-charcoal/80 px-3 py-1 text-xs font-semibold text-white"
        >
          View from above
        </span>
      </>
    ),
  },
  {
    name: "Google Street View",
    body: "With the owner's okay, we publish the tour to Google Maps, so it shows up right on the business or property listing.",
    visual: (
      <div aria-hidden="true" className="absolute inset-0 bg-[#e8eadf]">
        <svg viewBox="0 0 320 240" className="h-full w-full">
          <path d="M0 150 L320 110" stroke="#fff" strokeWidth="22" />
          <path d="M120 0 L170 240" stroke="#fff" strokeWidth="16" />
          <path d="M0 60 Q160 40 320 70" stroke="#fff" strokeWidth="8" fill="none" />
          <rect x="190" y="150" width="70" height="50" rx="6" fill="#cfd8c0" />
          <rect x="30" y="170" width="60" height="45" rx="6" fill="#cfd8c0" />
          <g transform="translate(160 118)">
            <path d="M0 -46 C-22 -46 -34 -30 -34 -14 C-34 10 0 30 0 30 C0 30 34 10 34 -14 C34 -30 22 -46 0 -46 Z" fill="#142b3b" />
            <circle cx="0" cy="-15" r="12" fill="#9dc42f" />
          </g>
          <g transform="translate(232 52)">
            <circle r="16" fill="#f5b400" />
            <circle cy="-6" r="5" fill="#fff" />
            <path d="M-7 10 Q0 -2 7 10" fill="#fff" />
          </g>
        </svg>
      </div>
    ),
  },
  {
    name: "Point cloud and CAD files",
    body: "For builders, architects and designers: E57 and PLY point clouds and CAD-ready files of the existing space, quoted per project.",
    visual: (
      <div aria-hidden="true" className="absolute inset-0 bg-midnight">
        <svg viewBox="0 0 320 240" className="h-full w-full">
          <defs>
            <pattern id="pc" width="7" height="7" patternUnits="userSpaceOnUse">
              <circle cx="3.5" cy="3.5" r="1.5" fill="#9dc42f" />
            </pattern>
          </defs>
          {/* floor */}
          <path d="M60 170 L160 210 L280 160 L180 125 Z" fill="url(#pc)" />
          {/* back walls */}
          <path d="M60 170 L60 70 L180 30 L180 125 Z" fill="url(#pc)" opacity="0.55" />
          <path d="M180 125 L180 30 L280 62 L280 160 Z" fill="url(#pc)" opacity="0.8" />
          {/* window */}
          <path d="M205 70 L250 84 L250 120 L205 108 Z" fill="#142b3b" />
          {/* doorway */}
          <path d="M95 160 L95 100 L125 90 L125 150 Z" fill="#142b3b" />
          <path d="M60 170 L160 210 L280 160" stroke="#f5f2ea" strokeWidth="1" fill="none" opacity="0.5" />
        </svg>
      </div>
    ),
  },
];

/* ------------------------------------------------------------------ */
/* Who it's for                                                          */
/* ------------------------------------------------------------------ */

const audiences: { name: string; body: string; photo?: Photo }[] = [
  {
    name: "Real estate agents",
    body: "Out-of-area buyers walk the home before they book a flight. Great for estates, vineyard properties and vacant homes.",
    photo: photos.vineyardWinter,
  },
  {
    name: "Wineries and tasting rooms",
    body: "Show the tasting room, patio and cave before guests plan a trip, and give club members a reason to come back.",
    photo: photos.wineryVineyard,
  },
  {
    name: "Wedding and event venues",
    body: "Couples and planners compare layouts long before they visit. Labeled spaces and a floor plan answer the first questions.",
    photo: photos.stoneBuilding,
  },
  {
    name: "Hotels and resorts",
    body: "Rooms, suites, meeting rooms and event lawns for guests and planners booking from somewhere else.",
    photo: photos.guernevillePool,
  },
  {
    name: "Vacation rentals",
    body: "Guests book with confidence when they can walk the home first. Managers can scan a whole portfolio.",
    photo: photos.guernevilleCabin,
  },
  { name: "Commercial leasing", body: "Show vacant offices, retail and industrial space to tenants remotely, with a measured floor plan." },
  { name: "Landmarks and museums", body: "Preserve a historic building, document a rebuild or open a space to people who can't visit." },
  {
    name: "Architects, builders and designers",
    body: "Existing-conditions scans before a remodel, with E57 point clouds and CAD-ready plans. See the technical details below.",
  },
];

/* ------------------------------------------------------------------ */
/* For architects, builders and other professionals                     */
/* ------------------------------------------------------------------ */

const proUses: [string, string][] = [
  ["Existing conditions", "Scan a home or building before design starts, so you draw from measurements instead of a tape and a sketch."],
  ["Remodels and additions", "Check wall positions, ceiling heights, openings and stair runs from your desk, without another site visit."],
  ["Construction progress", "Scan at framing, rough-in and finish to keep a record of what's behind the walls and share progress with owners."],
  ["Facilities and property managers", "A measured, walkable record of every room for planning, tenant improvements and maintenance."],
  ["Insurance and pre-loss records", "A dated, room-by-room visual record of a property and its contents, kept online."],
  ["Historic buildings", "Document a landmark or a fire rebuild in detail before work changes it."],
];

const proDeliverables: [string, string][] = [
  ["Point cloud (quoted extra)", "E57 and PLY. E57 is the open standard that opens in Autodesk ReCap, Revit and AutoCAD, Rhino and most point cloud software."],
  ["CAD-ready files (quoted extra)", "Drawings exported from the scan for your CAD workflow."],
  ["Measured floor plan", "Generated from the laser data, with room names and dimensions."],
  ["24K panoramas", "Up to 300 megapixels per scan spot, for close-up reference of finishes, fixtures and details."],
  ["3D tour with measure tool", "A shareable link the whole team and the client can open in a browser, with point-to-point measuring."],
];

const steps = [
  ["We plan the walk", "We confirm which rooms and outdoor areas to include, what to skip, and the best time of day for the light."],
  ["You get the space ready", "Lights on, doors open, clutter and people out of the frame. The same prep as listing photos."],
  ["We scan, spot by spot", "The scanner moves through the property every few steps. Each spot takes about 16 seconds."],
  ["We check coverage on site", "We review the scan on the scanner's own screen before we leave, so nothing is missed."],
  ["We build the tour", "We clean up the model, label rooms or event spaces, make the floor plan and link in any aerial view."],
  ["You get your links", "A tour link for the MLS, your site and social, plus embed code and the floor plan."],
] as const;

const specs: [string, string][] = [
  ["Scanner type", "LiDAR with a built-in camera"],
  ["Laser scan speed", "125,600 points per second"],
  ["Scan range", "About 4 inches to 328 feet"],
  ["Measurement accuracy", "Within about 0.4 inch at room distances"],
  ["Camera", "About 47 megapixels, 4/3 inch sensor"],
  ["HDR", "5 exposures blended per frame"],
  ["Panoramas", "24K, up to 300 megapixels, 8x lossless zoom"],
  ["Capture speed", "About 8 minutes per 1,000 sq ft"],
  ["Laser safety", "Class 1, eye safe"],
  ["File outputs", "3D tour, floor plan, panoramas, point cloud (E57, PLY), CAD"],
];

const faqs = [
  {
    q: "How is this different from a Matterport or Zillow 3D tour?",
    a: "All three let people walk a property online. The Galois P4 adds LiDAR and a high-resolution camera, which suits large homes, estates and outdoor spaces. If your listing is a Zillow Showcase listing, choose our Zillow 3D Home tour, since Zillow requires its own.",
  },
  {
    q: "How long does a scan take?",
    a: "Most homes take well under an hour on site. Wineries and venues depend on how many spaces and how much ground you want covered.",
  },
  {
    q: "How accurate are the measurements?",
    a: "Realsee rates the scanner within about 10 mm (0.4 inch) at normal room distances. That's accurate for planning furniture, layouts and events. It doesn't replace a licensed survey or an appraiser's square footage.",
  },
  {
    q: "Can you scan outdoor spaces?",
    a: "Yes. Lawns, patios, courtyards and vineyard views all scan well. We schedule outdoor areas for even light, usually morning or an overcast day.",
  },
  { q: "Do viewers need an app?", a: "No. The tour opens in any web browser on a phone, tablet or computer." },
  {
    q: "Is this survey-grade scanning?",
    a: "No. The Galois P4 is rated within about 10 mm (0.4 inch) at 0.1 to 15 meters, which is right for existing-conditions drawings, space planning and design reference. Work that needs a licensed survey, such as property lines or structural tolerances, still needs a surveyor or engineer.",
  },
  {
    q: "What file formats do you deliver?",
    a: "Every scan includes the 3D tour link and a measured floor plan. E57 and PLY point clouds and CAD-ready files are extras, priced in your project quote rather than in online booking. Tell us your software when you ask for a quote and we'll confirm the best format for it.",
  },
  {
    q: "Can you scan an occupied building or an active job site?",
    a: "Yes. The scanner is Class 1 eye safe and each spot takes about 16 seconds. We'll work around your schedule and keep people out of the frame where we can.",
  },
  {
    q: "Can the tour show on Google Maps?",
    a: "Yes. With the owner's okay, we can publish it to Google Street View so it appears with the business or property on Google.",
  },
];

export default function RealseePage() {
  const pkgRows = ["reserve-3d", "grand-reserve"].map((id) => {
    const pkg = packages.find((p) => p.id === id)!;
    return { name: pkg.name, summary: pkg.summary, price: `From ${money(lowest(pkg.tiers))}` };
  });
  const related = ["3d-virtual-tours", "aerial-drone-photography", "floor-plans"]
    .map(getService)
    .filter((s) => s !== undefined);
  const url = `${site.url}${path}`;

  return (
    <>
      <SiteHeader />
      <main>
        {/* Intro */}
        <section className="relative overflow-hidden">
          <div aria-hidden="true" className="contours-light absolute inset-x-0 top-0 h-[480px] opacity-[0.07]" />
          <div className="relative mx-auto grid max-w-7xl gap-10 px-5 pt-10 pb-16 sm:px-8 lg:grid-cols-[1fr_1.1fr] lg:items-center lg:gap-14 lg:pt-16 lg:pb-24">
            <div>
              <nav aria-label="Breadcrumb" className="text-sm text-slate">
                <Link href="/services" className="hover:text-midnight">
                  Services
                </Link>
                <span aria-hidden="true" className="mx-2">/</span>
                <Link href="/services/3d-virtual-tours" className="hover:text-midnight">
                  3D Tours
                </Link>
                <span aria-hidden="true" className="mx-2">/</span>
                <span className="text-charcoal">Realsee</span>
              </nav>
              <div className="mt-6">
                <Eyebrow>Realsee LiDAR 3D Tours</Eyebrow>
              </div>
              <h1 className="mt-5 font-serif text-4xl leading-[1.1] text-midnight sm:text-5xl lg:text-6xl">
                3D tours, <em className="italic">scanned with laser precision</em>
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-8 text-slate">
                We scan homes, wineries, event spaces and job sites with the Realsee Galois P4, a professional LiDAR scanner
                with a high-resolution camera built in. It measures the space with a laser while it photographs it,
                so the tour is sharp, true to scale and easy to walk through from any phone or computer.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <ButtonLink href={site.bookUrl} newTab size="lg">
                  Book a Shoot
                </ButtonLink>
                <ButtonLink href="/quote" variant="outline" size="lg">
                  Get a Quote
                </ButtonLink>
                <span className="text-sm font-semibold text-charcoal sm:ml-2">Homes from {money(homeTourFrom)}</span>
              </div>
              <p className="mt-6">
                <a
                  href="#professional"
                  className="font-semibold text-midnight underline decoration-lime decoration-2 underline-offset-4"
                >
                  Architect, builder or designer? See point clouds and CAD files →
                </a>
              </p>
            </div>
            <div>
              <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-midnight">
                <iframe
                  src={tourSrc}
                  title="Realsee LiDAR 3D tour scanned by Wine Country Exposure"
                  allow="fullscreen; xr-spatial-tracking; gyroscope; accelerometer"
                  allowFullScreen
                  className="absolute inset-0 h-full w-full border-0"
                />
              </div>
              <p className="mt-3 flex flex-wrap items-center justify-between gap-2 text-sm text-slate">
                <span>One of our own Galois P4 scans. Drag to look around, tap the floor to walk.</span>
                <a href={tourSrc} target="_blank" rel="noopener" className="font-semibold text-midnight underline underline-offset-4">
                  Open full screen
                </a>
              </p>
            </div>
          </div>
        </section>

        {/* What one scan creates */}
        <section className="border-y border-hairline bg-paper">
          <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
            <div className="max-w-2xl">
              <Eyebrow>One visit, eight deliverables</Eyebrow>
              <h2 className="mt-4 font-serif text-3xl text-midnight sm:text-4xl">
                What a single scan <em className="italic">creates</em>
              </h2>
              <p className="mt-4 leading-7 text-slate">
                At every spot the Galois P4 records a full 360 degree photo and a laser map of every wall, doorway and
                ceiling. Realsee joins those spots into one model, and that model turns into all of this.
              </p>
            </div>
            <ul className="mt-12 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
              {creations.map((c, i) => (
                <li key={c.name}>
                  <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-midnight">{c.visual}</div>
                  <p className="mt-4 text-xs font-semibold tracking-[0.18em] text-slate uppercase">
                    {String(i + 1).padStart(2, "0")}
                  </p>
                  <h3 className="mt-1 font-semibold text-charcoal">{c.name}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate">{c.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Who it's for */}
        <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
          <h2 className="font-serif text-3xl text-midnight sm:text-4xl">
            Not just for listings. <em className="italic">Who it&rsquo;s for</em>
          </h2>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {audiences.map((a) => (
              <li key={a.name} className="overflow-hidden rounded-lg border border-hairline bg-paper">
                {a.photo && (
                  <div className="relative aspect-[16/10] bg-midnight">
                    <PhotoFill photo={a.photo} />
                  </div>
                )}
                <div className="p-5">
                  <h3 className="font-semibold text-charcoal">{a.name}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate">{a.body}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        {/* For architects and builders */}
        <section id="professional" className="scroll-mt-24 border-y border-hairline bg-paper">
          <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
            <div className="grid gap-14 lg:grid-cols-[1fr_1.1fr]">
              <div>
                <Eyebrow>For architects, builders and designers</Eyebrow>
                <h2 className="mt-4 font-serif text-3xl text-midnight sm:text-4xl">
                  Measured LiDAR scans <em className="italic">for design and construction</em>
                </h2>
                <p className="mt-4 leading-7 text-slate">
                  The same scan that makes a 3D tour is also a laser-measured record of the space: walls, openings,
                  ceilings and grades, captured at 125,600 points per second and accurate to about 0.4 inch at
                  room distances. Point clouds and CAD files are priced per project, so send us the address and what you need
                  and we&rsquo;ll quote the scan and the formats your office already uses.
                </p>
                <ul className="mt-8 grid gap-6 sm:grid-cols-2">
                  {proUses.map(([name, body]) => (
                    <li key={name}>
                      <h3 className="font-semibold text-charcoal">{name}</h3>
                      <p className="mt-1 text-sm leading-6 text-slate">{body}</p>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-lg bg-midnight p-6 text-ivory sm:p-8">
                <h3 className="text-sm font-semibold tracking-[0.18em] text-lime uppercase">What you can receive</h3>
                <p className="mt-2 text-sm leading-6 text-stone">
                  Professional scans are quoted per project, not booked online. Point cloud and CAD exports are
                  priced in your quote.
                </p>
                <dl className="mt-4 divide-y divide-white/15">
                  {proDeliverables.map(([name, body]) => (
                    <div key={name} className="py-4">
                      <dt className="font-semibold">{name}</dt>
                      <dd className="mt-1 text-sm leading-6 text-stone">{body}</dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-4 border-t border-white/15 pt-5 text-sm leading-6 text-stone">
                  Design-grade, not survey-grade: rated within about 10 mm (0.4 inch) at 0.1 to 15 meters. Work
                  that needs a licensed survey still needs a surveyor.
                </p>
                <div className="mt-6">
                  <ButtonLink href={`mailto:${site.email}?subject=LiDAR%20scan%20quote`} size="lg">
                    Request a project quote
                  </ButtonLink>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* How it works */}
        <section className="relative overflow-hidden bg-midnight text-ivory">
          <div aria-hidden="true" className="contours-dark absolute inset-0 opacity-[0.06]" />
          <div className="relative mx-auto max-w-7xl px-5 py-20 sm:px-8">
            <Eyebrow tone="dark">Most homes take under an hour on site</Eyebrow>
            <h2 className="mt-4 font-serif text-3xl sm:text-4xl">
              How a scan works, <em className="italic">step by step</em>
            </h2>
            <ol className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {steps.map(([name, body], i) => (
                <li key={name} className="border-t border-white/15 pt-5">
                  <span className="font-serif text-3xl text-lime">{i + 1}</span>
                  <h3 className="mt-2 font-semibold">{name}</h3>
                  <p className="mt-2 text-sm leading-6 text-stone">{body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Equipment + pricing */}
        <section className="mx-auto grid max-w-7xl gap-14 px-5 py-20 sm:px-8 lg:grid-cols-2">
          <div>
            <h2 className="font-serif text-3xl text-midnight sm:text-4xl">
              The equipment: <em className="italic">Realsee Galois P4</em>
            </h2>
            <p className="mt-3 text-sm text-slate">Specifications as published by Realsee.</p>
            <dl className="mt-6 divide-y divide-hairline border-y border-hairline">
              {specs.map(([k, v]) => (
                <div key={k} className="grid grid-cols-[10rem_1fr] gap-4 py-3 text-sm">
                  <dt className="font-semibold text-charcoal">{k}</dt>
                  <dd className="text-slate">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div>
            <h2 className="font-serif text-3xl text-midnight sm:text-4xl">Pricing</h2>
            <dl className="mt-6 divide-y divide-hairline border-y border-hairline">
              <div className="flex items-baseline justify-between gap-6 py-4">
                <dt>
                  <span className="font-semibold text-charcoal">Realsee 3D Tour for homes</span>
                  <span className="mt-1 block text-sm leading-6 text-slate">
                    Homes up to 3,000 sq ft, with one year of hosting. Larger homes are priced in the{" "}
                    <Link href="/quote" className="text-midnight underline decoration-lime decoration-2 underline-offset-4">
                      quote builder
                    </Link>
                    .
                  </span>
                </dt>
                <dd className="shrink-0 text-sm font-semibold text-midnight">From {money(homeTourFrom)}</dd>
              </div>
              {pkgRows.map((row) => (
                <div key={row.name} className="flex items-baseline justify-between gap-6 py-4">
                  <dt>
                    <span className="font-semibold text-charcoal">{row.name}</span>
                    <span className="mt-1 block text-sm leading-6 text-slate">{row.summary}</span>
                  </dt>
                  <dd className="shrink-0 text-sm font-semibold text-midnight">{row.price}</dd>
                </div>
              ))}
              <div className="flex items-baseline justify-between gap-6 py-4">
                <dt>
                  <span className="font-semibold text-charcoal">Wineries, venues, hotels and commercial</span>
                  <span className="mt-1 block text-sm leading-6 text-slate">
                    Priced by the size of the property and the spaces you want included.
                  </span>
                </dt>
                <dd className="shrink-0 text-sm font-semibold text-midnight">Custom quote</dd>
              </div>
              <div className="flex items-baseline justify-between gap-6 py-4">
                <dt>
                  <span className="font-semibold text-charcoal">Point clouds and CAD files</span>
                  <span className="mt-1 block text-sm leading-6 text-slate">
                    E57 and PLY point clouds and CAD-ready files for architects and builders.{" "}
                    <a href="#professional" className="text-midnight underline decoration-lime decoration-2 underline-offset-4">
                      Details
                    </a>
                  </span>
                </dt>
                <dd className="shrink-0 text-sm font-semibold text-midnight">Quoted per project</dd>
              </div>
              <div className="flex items-baseline justify-between gap-6 py-4">
                <dt>
                  <span className="font-semibold text-charcoal">Hosting after the first year</span>
                  <span className="mt-1 block text-sm leading-6 text-slate">Keeps the tour live.</span>
                </dt>
                <dd className="shrink-0 text-sm font-semibold text-midnight">$25 / year</dd>
              </div>
            </dl>
          </div>
        </section>

        {/* FAQ */}
        <section className="bg-[#ebe6da]">
          <div className="mx-auto max-w-3xl px-5 py-20 sm:px-8">
            <h2 className="font-serif text-3xl text-midnight sm:text-4xl">Questions people ask</h2>
            <div className="mt-8 divide-y divide-charcoal/15 border-y border-charcoal/15">
              {faqs.map((faq) => (
                <details key={faq.q} className="group py-5">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-semibold text-charcoal">
                    {faq.q}
                    <span aria-hidden="true" className="text-xl text-slate transition-transform group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <p className="mt-3 leading-7 text-slate">{faq.a}</p>
                </details>
              ))}
              <details className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-semibold text-charcoal">
                  Where do you work?
                  <span aria-hidden="true" className="text-xl text-slate transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-3 leading-7 text-slate">
                  Central and west Sonoma County: {site.coreTowns.join(", ")} with no travel fee, plus{" "}
                  {site.extendedTowns.join(", ")} with a small travel fee.
                </p>
              </details>
            </div>
          </div>
        </section>

        {/* Related */}
        <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
          <h2 className="font-serif text-3xl text-midnight sm:text-4xl">Pairs well with</h2>
          <ul className="mt-8 grid gap-4 sm:grid-cols-3">
            {related.map((r) => (
              <li key={r.slug}>
                <Link
                  href={`/services/${r.slug}`}
                  className="group flex items-center gap-4 rounded-lg border border-hairline bg-paper p-3 transition-shadow hover:shadow-[0_8px_30px_rgba(32,36,39,0.10)]"
                >
                  <span className="relative size-20 shrink-0 overflow-hidden rounded-md bg-midnight">
                    <Image src={r.hero.src} alt={r.hero.alt} fill sizes="80px" className="object-cover" />
                  </span>
                  <span>
                    <span className="block font-semibold text-charcoal">{r.name}</span>
                    <span className="mt-1 block text-sm text-slate">From {money(startingPrice(r))}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </main>
      <ServiceCta heading="Ready to show your space?" />
      <SiteFooter />

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: "Realsee LiDAR 3D Tours",
          serviceType: "LiDAR 3D scanning and virtual tours",
          description,
          url,
          provider: { "@type": "ProfessionalService", name: site.name, url: site.url, telephone: site.phoneE164 },
          areaServed: [...site.coreTowns, ...site.extendedTowns].map((t) => ({ "@type": "City", name: `${t}, CA` })),
          offers: { "@type": "Offer", priceCurrency: "USD", price: homeTourFrom, url },
        }}
      />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Services", path: "/services" },
          { name: "3D Tours", path: "/services/3d-virtual-tours" },
          { name: "Realsee", path },
        ])}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
        }}
      />
    </>
  );
}
