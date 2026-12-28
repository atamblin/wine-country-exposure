import type { StaticImageData } from "next/image";
// Source files live in Dropbox "Photos - Homes/WCE - PHOTOS/<folder>". These are resized copies.
import areaSantaRosaAerial from "@/assets/photos/area-santa-rosa-aerial.jpg";
import areaSantaRosaDrone from "@/assets/photos/area-santa-rosa-drone.jpg";
import areaSantaRosaHills from "@/assets/photos/area-santa-rosa-hills.jpg";
import areaSebastopolHero from "@/assets/photos/area-sebastopol-hero.jpg";
import areaSebastopolBodegaHighway from "@/assets/photos/area-sebastopol-bodega-highway.jpg";
import areaSebastopolDowntown from "@/assets/photos/area-sebastopol-downtown.jpg";
import areaSebastopolFlorence from "@/assets/photos/area-sebastopol-florence.jpg";
import areaSebastopolBarlow from "@/assets/photos/area-sebastopol-barlow.jpg";
import areaSebastopolWelcomeSign from "@/assets/photos/area-sebastopol-welcome-sign.jpg";
import areaSebastopolRagle from "@/assets/photos/area-sebastopol-ragle.jpg";
import areaSebastopolRoadsideSign from "@/assets/photos/area-sebastopol-roadside-sign.jpg";
import areaSebastopolGraton from "@/assets/photos/area-sebastopol-graton.jpg";
import areaSebastopolAerial from "@/assets/photos/area-sebastopol-aerial.jpg";
import areaSebastopolVictorian from "@/assets/photos/area-sebastopol-victorian.jpg";
import areaSebastopolFog from "@/assets/photos/area-sebastopol-fog.jpg";
import bedroomCornerWindows from "@/assets/photos/bedroom-corner-windows.jpg";
import bodegaBayAerial from "@/assets/photos/bodega-bay-aerial.jpg";
import cloverdaleAerial from "@/assets/photos/cloverdale-aerial.jpg";
import diningOceanView from "@/assets/photos/dining-ocean-view.jpg";
import diningTableBlue from "@/assets/photos/dining-table-blue.jpg";
import familyRoomKitchen from "@/assets/photos/family-room-kitchen.jpg";
import farmVineyardAerial from "@/assets/photos/farm-vineyard-aerial.jpg";
import floorPlanImg from "@/assets/photos/floor-plan.jpg";
import guernevilleCabin from "@/assets/photos/guerneville-cabin.jpg";
import guernevillePool from "@/assets/photos/guerneville-pool.jpg";
import heroCoastTwilight from "@/assets/photos/hero-coast-twilight.jpg";
import heroCoveredPatio from "@/assets/photos/hero-covered-patio.jpg";
import heroForestvilleVineyard from "@/assets/photos/hero-forestville-vineyard.jpg";
import heroPoolAerial from "@/assets/photos/hero-pool-aerial.jpg";
import heroSantaRosaTwilight from "@/assets/photos/hero-santa-rosa-twilight.jpg";
import hillsLakeAerial from "@/assets/photos/hills-lake-aerial.jpg";
import kitchenDiningBeams from "@/assets/photos/kitchen-dining-beams.jpg";
import lakeHouseDock from "@/assets/photos/lake-house-dock.jpg";
import livingRoomWindowSeat from "@/assets/photos/living-room-window-seat.jpg";
import matterportDollhouse from "@/assets/photos/matterport-dollhouse.jpg";
import oakmontAerialImg from "@/assets/photos/oakmont-aerial.jpg";
import oceanViewGreatRoom from "@/assets/photos/ocean-view-great-room.jpg";
import patioValleyView from "@/assets/photos/patio-valley-view.jpg";
import primaryBedroomImg from "@/assets/photos/primary-bedroom.jpg";
import rusticGreatRoom from "@/assets/photos/rustic-great-room.jpg";
import santaRosaBackyardTwilight from "@/assets/photos/santa-rosa-backyard-twilight.jpg";
import santaRosaHillsideViews from "@/assets/photos/santa-rosa-hillside-views.jpg";
import santaRosaVineyardAerial from "@/assets/photos/santa-rosa-vineyard-aerial.jpg";
import santaRosaHomeExterior from "@/assets/photos/santa-rosa-home-exterior.jpg";
import serviceStaging from "@/assets/photos/service-staging.jpg";
import stoneBuildingGarden from "@/assets/photos/stone-building-garden.jpg";
import vineyardEstateAerial from "@/assets/photos/vineyard-estate-aerial.jpg";
import vineyardHillsAerial from "@/assets/photos/vineyard-hills-aerial.jpg";
import vineyardWinterHouse from "@/assets/photos/vineyard-winter-house.jpg";
import wineryVineyard from "@/assets/photos/winery-vineyard.jpg";

export type Photo = { src: StaticImageData; alt: string };

const p = (src: StaticImageData, alt: string): Photo => ({ src, alt });

// Every photo the site uses, by name. Pages pick from here.
export const photos = {
  coastTwilight: p(heroCoastTwilight, "Oceanfront cliffs and homes glowing at dusk"),
  poolAerial: p(heroPoolAerial, "Aerial view of a pool and lodge among oak-covered hills"),
  forestvilleVineyard: p(heroForestvilleVineyard, "Aerial view of vineyards and forest near Forestville at golden hour"),
  santaRosaTwilight: p(heroSantaRosaTwilight, "Aerial view of a Santa Rosa home at twilight with a lit pergola, fire pit, and vineyard"),
  coveredPatio: p(heroCoveredPatio, "Covered patio with lounge seating overlooking a pool deck"),
  vineyardEstate: p(vineyardEstateAerial, "Aerial view of a vineyard estate with a pool, surrounded by oaks"),
  oceanViewGreatRoom: p(oceanViewGreatRoom, "Great room with a dining table, fireplace, and ocean-view windows"),
  primaryBedroom: p(primaryBedroomImg, "Primary bedroom with a tray ceiling and an iron bed"),
  familyRoomKitchen: p(familyRoomKitchen, "Family room with a white sectional open to the kitchen"),
  rusticGreatRoom: p(rusticGreatRoom, "Great room with reclaimed wood walls, a long dining table, and a kitchen"),
  hillsLake: p(hillsLakeAerial, "Aerial view over green hills, pastures, and a lake"),
  backyardTwilight: p(santaRosaBackyardTwilight, "Home at twilight with a lit patio, fire pit, and garden"),
  matterportDollhouse: p(matterportDollhouse, "3D dollhouse view of a home's floor plan"),
  kitchenDiningBeams: p(kitchenDiningBeams, "Kitchen and dining area with a wood beam and white oak floors"),
  oakmontAerial: p(oakmontAerialImg, "Aerial view of Oakmont in Santa Rosa with the Mayacamas Mountains beyond"),
  santaRosaVineyard: p(santaRosaVineyardAerial, "Aerial view of vineyards, farmland, and oaks on the edge of Santa Rosa"),
  santaRosaHillsideViews: p(santaRosaHillsideViews, "Aerial view of Santa Rosa hillside homes looking toward the Mayacamas Mountains"),
  livingWindowSeat: p(livingRoomWindowSeat, "Living room with a built-in window seat and a tiled fireplace"),
  santaRosaExterior: p(santaRosaHomeExterior, "Santa Rosa home with a long driveway, mature oaks, and drought-tolerant garden"),
  diningTableBlue: p(diningTableBlue, "Farmhouse dining table set with blue plates and velvet chairs"),
  farmVineyard: p(farmVineyardAerial, "Aerial view of a farm and vineyard beside a country highway"),
  patioValleyView: p(patioValleyView, "Stone patio with two lounge chairs overlooking a valley"),
  bedroomCornerWindows: p(bedroomCornerWindows, "Bedroom with corner windows looking out to trees"),
  lakeHouseDock: p(lakeHouseDock, "Lake house with a private dock at dusk"),
  stoneBuilding: p(stoneBuildingGarden, "Stone building with a gravel courtyard and flower garden under oaks"),
  vineyardHills: p(vineyardHillsAerial, "Aerial view of a vineyard among wooded hills and ponds"),
  guernevilleCabin: p(guernevilleCabin, "Aerial view of a cabin and deck among redwoods near Guerneville"),
  vineyardWinter: p(vineyardWinterHouse, "Farmhouse behind winter vines with mountains beyond"),
  guernevillePool: p(guernevillePool, "Pool and patio of a Guerneville resort under redwoods"),
  bodegaBay: p(bodegaBayAerial, "Aerial view of Bodega Bay homes and the coastline"),
  wineryVineyard: p(wineryVineyard, "Winery buildings behind vineyard rows and green hills"),
  cloverdale: p(cloverdaleAerial, "Aerial view of a Cloverdale neighborhood in autumn color"),
  diningOceanView: p(diningOceanView, "Dining area with a wood table and floor-to-ceiling ocean-view windows"),
  floorPlan: p(floorPlanImg, "First-floor plan with room names and measurements"),
  staging: p(serviceStaging, "Before and after: an empty great room and the same room virtually staged"),
} satisfies Record<string, Photo>;

export const heroPhotos: Photo[] = [
  photos.coastTwilight,
  photos.santaRosaTwilight,
  photos.poolAerial,
  photos.forestvilleVineyard,
  photos.coveredPatio,
];

export const introPhotos = {
  main: photos.vineyardEstate,
  top: photos.oceanViewGreatRoom,
  bottom: photos.primaryBedroom,
} satisfies Record<string, Photo>;

// Columns 1-2 show on phones, 1-3 on tablets, all five on desktop, so the strongest work goes first.
// No photo here repeats elsewhere on the homepage.
export const wallColumns: Photo[][] = [
  [photos.santaRosaExterior, photos.diningTableBlue, photos.farmVineyard],
  [photos.patioValleyView, photos.lakeHouseDock, photos.bedroomCornerWindows],
  [photos.stoneBuilding, photos.diningOceanView, photos.vineyardHills],
  [photos.guernevilleCabin, photos.vineyardWinter, photos.bodegaBay],
  [photos.guernevillePool, photos.wineryVineyard, photos.cloverdale],
];

export const serviceAreaPhoto: Photo = photos.santaRosaVineyard;

export const servicePhotos = {
  photography: photos.familyRoomKitchen,
  photoVideo: photos.rusticGreatRoom,
  aerial: photos.hillsLake,
  twilight: photos.backyardTwilight,
  matterport: photos.matterportDollhouse,
  zillow: photos.kitchenDiningBeams,
  staging: photos.staging,
} satisfies Record<string, Photo>;

// The AB 723 note on the homepage shows a furnished room.
export const ab723Photo: Photo = photos.livingWindowSeat;

// Photos for /areas/[city] pages (source files: Dropbox "WCE - PHOTOS/CITY PHOTOS/<Town>").
export const areaPhotos = {
  santaRosa: {
    src: areaSantaRosaAerial,
    alt: "Aerial view of a Santa Rosa hillside neighborhood with newer homes and the Mayacamas foothills beyond",
  },
  santaRosaDrone: {
    src: areaSantaRosaDrone,
    alt: "Drone view of the new Sonoma County courthouse in Santa Rosa with oak-covered hills beyond",
  },
  santaRosaHills: {
    src: areaSantaRosaHills,
    alt: "Aerial view of Fountaingrove in Santa Rosa being rebuilt after the 2017 fires, with golden hills beyond",
  },
  sebastopolHero: {
    src: areaSebastopolHero,
    alt: "Yellow bungalow with red steps and a jackrabbit sculpture in the front yard in Sebastopol",
  },
  sebastopolDowntown: {
    src: areaSebastopolDowntown,
    alt: "Aerial view of downtown Sebastopol with hills beyond",
  },
  sebastopolFlorence: {
    src: areaSebastopolFlorence,
    alt: "Green bungalow with a teal door and a recycled-metal superhero sculpture in Sebastopol",
  },
  sebastopolBarlow: {
    src: areaSebastopolBarlow,
    alt: "Aerial view of The Barlow market district in Sebastopol",
  },
  sebastopolWelcomeSign: {
    src: areaSebastopolWelcomeSign,
    alt: "Welcome to Sebastopol sign beside a gravel path and green grass",
  },
  sebastopolRagle: {
    src: areaSebastopolRagle,
    alt: "Aerial view of homes and green park fields near Ragle Ranch in Sebastopol",
  },
  sebastopolRoadsideSign: {
    src: areaSebastopolRoadsideSign,
    alt: "Welcome to Sebastopol sign in a golden field with a red building behind",
  },
  sebastopolGraton: {
    src: areaSebastopolGraton,
    alt: "Aerial view of the small town of Graton with homes, shops, and wooded hills",
  },
  sebastopolAerial: {
    src: areaSebastopolAerial,
    alt: "Aerial view over Sebastopol homes, a school, and tall trees toward open country",
  },
  sebastopolVictorian: {
    src: areaSebastopolVictorian,
    alt: "White Victorian cottage with a front porch and mature trees in Sebastopol",
  },
  sebastopolBodegaHighway: {
    src: areaSebastopolBodegaHighway,
    alt: "Pond, golden grass, and misty hills along Bodega Highway west of Sebastopol",
  },
  sebastopolFog: {
    src: areaSebastopolFog,
    alt: "Sun rays breaking through fog over wooded hills and a vineyard along Bodega Highway near Sebastopol",
  },
} satisfies Record<string, Photo>;
