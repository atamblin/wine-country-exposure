import { areaPhotos, photos, type Photo } from "@/lib/photos";
import type { ServiceFaq } from "@/lib/services";

// Content for /areas/[city]. Add a town by adding an entry here; the page, sitemap, footer link,
// and structured data all follow. Write each one from local knowledge: Google rewards pages that
// say something specific about the town, and ignores ones that only swap the name.


export type Area = {
  slug: string;
  /** Town name exactly as it appears in site.coreTowns / site.extendedTowns. */
  town: string;
  /** e.g. "Sonoma County seat" — shown above the heading. */
  eyebrow: string;
  metaTitle: string;
  metaDescription: string;
  headline: [string, string];
  intro: string[];
  hero: Photo;
  gallery: Photo[];
  /** Neighborhoods H2; defaults to "Every corner of {town}". */
  neighborhoodsHeading?: string;
  /** Short line about surrounding communities, shown under the neighborhoods. */
  nearbyNote?: string;
  /** Optional photo per card; cards without one render as text only. */
  neighborhoods: { name: string; note: string; photo?: Photo }[];
  /** How we approach listings in this town. */
  approach: { title: string; body: string }[];
  /** Service slugs to feature, most relevant first. */
  featuredServices: string[];
  faqs: ServiceFaq[];
};

export const areas: Area[] = [
  {
    slug: "santa-rosa",
    town: "Santa Rosa",
    eyebrow: "Santa Rosa, CA",
    metaTitle: "Santa Rosa Real Estate Photography",
    metaDescription:
      "Listing photos, video, drone, and 3D tours for Santa Rosa agents, from Fountaingrove and Oakmont to Bennett Valley and the West End. No travel fee, next-day delivery.",
    headline: ["Real estate photography in", "Santa Rosa"],
    intro: [
      "Santa Rosa is home base for us, so there's never a travel fee here. We shoot everything from Craftsman bungalows near McDonald Avenue to view homes in Fountaingrove and single-level homes in Oakmont, and we know which side of the street gets the morning light.",
      "Book online, pay upfront by square footage, and get your photos on a branded property page by the next business day.",
    ],
    hero: areaPhotos.santaRosa,
    gallery: [
      photos.santaRosaHillsideViews,
      photos.kitchenDiningBeams,
      areaPhotos.santaRosaDrone,
    ],
    neighborhoods: [
      { name: "Fountaingrove", note: "Hillside homes with long views, many rebuilt since 2017." },
      { name: "Oakmont", note: "Active-adult community with golf, trails, and single-level living." },
      { name: "Bennett Valley", note: "Larger lots and golf course frontage below Taylor Mountain." },
      { name: "Rincon Valley", note: "Established family neighborhoods near Spring Lake and Annadel." },
      { name: "McDonald Avenue & Junior College", note: "Victorians and Craftsman homes on tree-lined streets." },
      { name: "West End & Railroad Square", note: "Older cottages close to downtown, SMART, and restaurants." },
      { name: "Coffey Park", note: "A neighborhood almost entirely rebuilt, so most homes are newer construction." },
      { name: "Skyhawk & Montecito Heights", note: "East side homes backing onto hills and open space." },
      { name: "Roseland & southwest", note: "Starter homes and newer subdivisions with quick freeway access." },
    ],
    approach: [
      {
        title: "Views are the selling point",
        body: "In Fountaingrove, Skyhawk, and Montecito Heights the view is often worth more than any room. We balance every exposure so the windows show the hills instead of a white glare, and add aerials when the panorama is the story.",
      },
      {
        title: "Rebuilt homes, new finishes",
        body: "Many homes in Coffey Park and Fountaingrove were rebuilt after the 2017 fires. Buyers want to see the new kitchens, solar, and outdoor living, so we photograph those details along with the wide shots.",
      },
      {
        title: "Drone near the airport",
        body: "North Santa Rosa sits close to Charles M. Schulz–Sonoma County Airport. We're FAA Part 107 certified and get airspace authorization before every flight that needs it, so you don't have to think about it.",
      },
    ],
    featuredServices: ["listing-photography", "aerial-drone-photography", "twilight-photography", "3d-virtual-tours"],
    faqs: [
      {
        q: "Is there a travel fee in Santa Rosa?",
        a: "No. Santa Rosa is in our core area, along with Healdsburg, Windsor, Rohnert Park, Sebastopol, and Forestville, so there's never a travel fee.",
      },
      {
        q: "Can you fly a drone in north Santa Rosa?",
        a: "Yes. Parts of north Santa Rosa and Larkfield are in the airport's controlled airspace. We're FAA Part 107 certified and request authorization before the shoot, which is usually approved quickly.",
      },
      {
        q: "How soon can you shoot?",
        a: "Most Santa Rosa listings can be booked within a few days, often sooner. Pick an open time when you book online, and photos are delivered by the next business day.",
      },
      {
        q: "Do you shoot Oakmont homes?",
        a: "Often. Oakmont homes tend to be single-level with golf course or hillside views, and the best light there is usually late morning or late afternoon. We'll suggest a time when you book.",
      },
    ],
  },
  {
    slug: "sebastopol",
    town: "Sebastopol",
    eyebrow: "West County",
    metaTitle: "Sebastopol Real Estate Photographer",
    metaDescription:
      "Listing photos, drone, twilight and 3D tours for Sebastopol agents, from downtown bungalows to orchard acreage. No travel fee, next business day delivery.",
    headline: ["Real estate photography in", "Sebastopol"],
    intro: [
      "Looking for a real estate photographer in Sebastopol? We know the town's streets and back roads well, from the bungalows a few blocks off Main Street to orchard properties out on Gravenstein Highway. Sebastopol is inside our no travel fee area.",
      "Choose listing photos, drone, twilight, video or a 3D tour, and your media lands on a branded property page by the next business day.",
    ],
    hero: areaPhotos.sebastopolHero,
    // First photo is temporary: Adrian is shooting an orchard/acreage aerial to replace it.
    gallery: [areaPhotos.sebastopolAerial, areaPhotos.sebastopolVictorian, areaPhotos.sebastopolFog],
    neighborhoodsHeading: "From Main Street to the orchards",
    nearbyNote:
      "We shoot real estate photography across West County, including Forestville, Occidental, Bodega Bay and Jenner.",
    neighborhoods: [
      {
        name: "Downtown and the Plaza",
        note: "The walkable core where Highway 12 and Highway 116 meet, with shops, cafes and older homes within a few blocks.",
        photo: areaPhotos.sebastopolDowntown,
      },
      {
        name: "Florence Avenue and the historic streets",
        note: "Oak shaded blocks of 1910s to 1930s bungalows, and the front yard sculptures by Patrick Amiot and Brigitte Laurent.",
        photo: areaPhotos.sebastopolFlorence,
      },
      {
        name: "The Barlow and the east side",
        note: "The old cannery district turned market on the east edge of town, with homes and townhomes nearby.",
        photo: areaPhotos.sebastopolBarlow,
      },
      {
        name: "Near the Laguna de Santa Rosa",
        note: "Homes on the wetland edge between Sebastopol and Santa Rosa, with big open views.",
        photo: areaPhotos.sebastopolWelcomeSign,
      },
      {
        name: "Ragle Ranch and the west side",
        note: "Established neighborhoods near Ragle Ranch Regional Park, many of them 1950s to 1970s ranch homes.",
        photo: areaPhotos.sebastopolRagle,
      },
      {
        name: "Gravenstein Highway and orchard country",
        note: "Farmhouse style homes, small vineyards and apple orchards on larger parcels north and south of town.",
        photo: areaPhotos.sebastopolRoadsideSign,
      },
      {
        name: "Bodega Highway and Freestone",
        note: "Wooded rural properties and country homes heading west toward the coast.",
        photo: areaPhotos.sebastopolBodegaHighway,
      },
      {
        name: "Graton and Green Valley",
        note: "The small town and hills to the north, with homes on acreage among redwoods and vineyards.",
        photo: areaPhotos.sebastopolGraton,
      },
    ],
    approach: [
      {
        title: "Acreage needs an aerial",
        body: "On orchard and country properties, the land is often the story. We fly the parcel to show its size, the trees, outbuildings and any second unit, then pair it with ground shots of the house.",
      },
      {
        title: "Character homes, real light",
        body: "Older bungalows sit under big oaks, so interiors can be dark. We balance each exposure so wood floors and original details look warm and windows show the garden, not glare.",
      },
      {
        title: "Timing around fog and seasons",
        body: "West County mornings are often foggy, so we plan exteriors and aerials for when it lifts, and twilights for clear evenings. Spring bloom and the late summer Gravenstein harvest make the strongest exteriors.",
      },
    ],
    featuredServices: ["aerial-drone-photography", "listing-photography", "twilight-photography", "3d-virtual-tours"],
    faqs: [
      {
        q: "Is there a travel fee in Sebastopol?",
        a: "No. There is no travel fee in Sebastopol, and that includes nearby Graton, Freestone, Ragle Ranch and the Laguna. Our other no travel fee towns are Santa Rosa, Healdsburg, Windsor, Rohnert Park and Forestville.",
      },
      {
        q: "Can you fly a drone over orchard and acreage properties?",
        a: "Yes. Every flight is by an FAA Part 107 certified pilot with liability insurance. We launch from the property itself, since county regional parks like Ragle Ranch don't allow drones.",
      },
      {
        q: "Do you offer real estate video and 3D tours in Sebastopol?",
        a: "Yes. Along with listing photos, we shoot real estate video, Matterport 3D tours, Zillow 3D Home tours and floor plans in Sebastopol. You can book them together in one visit.",
      },
      {
        q: "How soon can you shoot and deliver?",
        a: "Most Sebastopol listings can be booked within a few days, often sooner. Photos, video, 3D tours and floor plans are delivered by the next business day.",
      },
      {
        q: "Do you shoot rural properties with outbuildings, ADUs or vineyards?",
        a: "Yes. Aerials and a floor plan help buyers understand the whole parcel. Very large estates are quoted individually.",
      },
      {
        q: "Do you label virtually staged photos?",
        a: "Yes. Every virtually staged or virtual twilight image is labeled and the original is included, as AB 723 requires.",
      },
    ],
  },
];

export function getArea(slug: string) {
  return areas.find((a) => a.slug === slug);
}

/** Link for a town: its local page if it has one, otherwise the homepage service area section. */
export function townHref(town: string) {
  const area = areas.find((a) => a.town === town);
  return area ? `/areas/${area.slug}` : "/#service-area";
}
