import Image from "next/image";
import { ButtonLink } from "@/components/ui/button";
import { heroPhotos } from "@/lib/photos";
import { site } from "@/lib/site";

export function Hero() {
  return (
    <section
      data-hero
      className="relative flex min-h-svh items-center justify-center overflow-hidden bg-midnight text-white"
    >
      <div data-hero-media className="absolute -inset-y-[10%] inset-x-0">
        {heroPhotos.map((photo, index) => (
          <div
            key={photo.alt}
            data-hero-slide
            className={`absolute inset-0 ${index === 0 ? "" : "opacity-0"}`}
            style={{ transform: "scale(1.12)" }}
          >
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              // The hero is 120% of the screen tall, zoomed 12%, and cropped to fill it. On anything
              // narrower than very wide desktop screens the photo is drawn about 2.4 screen-heights
              // wide, so ask for that much detail instead of just the screen width (which made
              // phones get a small, blurry version).
              sizes="(min-aspect-ratio: 213/100) 112vw, 239vh"
              quality={85}
              placeholder="blur"
              preload={index === 0}
              className="object-cover"
            />
          </div>
        ))}
      </div>
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(20,43,59,0.55)_0%,rgba(20,43,59,0.24)_70%),linear-gradient(180deg,rgba(20,43,59,0.38)_0%,rgba(20,43,59,0.12)_45%,rgba(20,43,59,0.55)_100%)]"
      />

      <div className="relative z-10 mx-auto max-w-4xl px-5 py-24 text-center [text-shadow:0_1px_14px_rgba(10,22,30,0.55)] sm:px-8">
        {/* The small line is the page's main heading so Google reads the service and the place;
            the big line is the slogan. */}
        <h1 className="text-[13px] font-semibold tracking-[0.28em] text-lime uppercase">
          Sonoma County real estate photography
        </h1>
        <p
          className="mt-6 font-serif text-5xl leading-[1.05] font-light tracking-tight sm:text-7xl lg:text-[5.5rem]"
        >
          Wine country listings, <em className="font-light italic">shot to sell.</em>
        </p>
        <p
          className="mx-auto mt-7 max-w-xl text-base leading-8 text-white/85 sm:text-lg"
        >
          Photography, video, aerials, twilight, and 3D tours for real estate agents. Book
          online in minutes.
        </p>
        <div
          className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row"
        >
          <ButtonLink href={site.bookUrl} newTab size="lg">
            Book a Shoot
          </ButtonLink>
          <ButtonLink href="#work" variant="outline-light" size="lg">
            See our work
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
