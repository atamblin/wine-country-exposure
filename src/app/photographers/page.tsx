import type { Metadata } from "next";
import Image from "next/image";
import { PhotographerForm } from "@/components/join/photographer-form";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { ButtonLink } from "@/components/ui/button";
import { Eyebrow } from "@/components/ui/eyebrow";
import { photos } from "@/lib/photos";
import { shareMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

const path = "/photographers";
const title = "Join Our Team: Real Estate Photographers, Sonoma County";
const description =
  "We're looking for independent real estate photographers in Sonoma County. Pick the jobs you want, we handle the booking, billing and editing.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: path },
  ...shareMetadata(title, description, path),
};

const perks = [
  {
    name: "Steady work, close to home",
    body: "Listings across Santa Rosa, Healdsburg, Sebastopol and west county. We bring the agents, you bring the eye.",
  },
  {
    name: "Pick your own jobs",
    body: "Accept the shoots that fit your week and pass on the rest. No minimums, and you can step away any time.",
  },
  {
    name: "We handle the business side",
    body: "Booking, payment, editing and delivery all run through our system. You shoot, upload and get paid.",
  },
  {
    name: "Grow with us",
    body: "Add video, aerials, twilights and 3D tours as you go. We share our shot lists, checklists and editing standards.",
  },
];

const requirements = [
  "Your own photography business (sole proprietor, LLC or similar)",
  "A full-frame or APS-C camera, a wide-angle lens and a sturdy tripod",
  "Reliable transportation around Sonoma County",
  "General liability insurance",
  "FAA Part 107 license, if you want aerial jobs",
];

const steps = [
  { name: "Apply", body: "Fill out the form below. It takes about five minutes." },
  { name: "Meet", body: "If it looks like a fit, we'll set up a call and look at your work together." },
  { name: "Test shoot", body: "Shoot one home with us so we can see your style and walk you through our standards." },
  { name: "Start booking", body: "We add you to the schedule and send jobs your way." },
];

export default function PhotographersPage() {
  return (
    <>
      <SiteHeader />
      <main>
        {/* Hero */}
        <section className="relative overflow-hidden">
          <div aria-hidden="true" className="contours-light absolute inset-x-0 top-0 h-[480px] opacity-[0.07]" />
          <div className="relative mx-auto grid max-w-7xl gap-10 px-5 pt-10 pb-16 sm:px-8 lg:grid-cols-[1fr_1.1fr] lg:items-center lg:gap-14 lg:pt-16 lg:pb-24">
            <div>
              <Eyebrow>Join our team</Eyebrow>
              <h1 className="mt-5 font-serif text-4xl leading-[1.1] text-midnight sm:text-5xl lg:text-6xl">
                Shoot Sonoma County homes <em className="italic">with us</em>
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-8 text-slate">
                We&rsquo;re growing and looking for independent real estate photographers who live in or near
                Sonoma County. You choose the jobs. We take care of the agents, the scheduling and the billing.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <ButtonLink href="#apply" size="lg">
                  Apply now
                </ButtonLink>
                <ButtonLink href={`mailto:${site.email}`} variant="outline" size="lg">
                  Ask us a question
                </ButtonLink>
              </div>
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-midnight">
              <Image
                src={photos.vineyardEstate.src}
                alt={photos.vineyardEstate.alt}
                fill
                priority
                sizes="(min-width: 1024px) 55vw, 100vw"
                placeholder="blur"
                className="object-cover"
              />
            </div>
          </div>
        </section>

        {/* Perks */}
        <section className="border-y border-hairline bg-paper">
          <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
            <div className="max-w-2xl">
              <Eyebrow>Why work with us</Eyebrow>
              <h2 className="mt-4 font-serif text-3xl text-midnight sm:text-4xl">
                Your camera, <em className="italic">our clients</em>
              </h2>
            </div>
            <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {perks.map((p) => (
                <li key={p.name} className="rounded-lg border border-hairline bg-white p-6">
                  <span aria-hidden="true" className="block size-2 rounded-full bg-lime" />
                  <h3 className="mt-4 font-semibold text-charcoal">{p.name}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate">{p.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Requirements + how it works */}
        <section className="mx-auto grid max-w-7xl gap-14 px-5 py-20 sm:px-8 lg:grid-cols-2">
          <div>
            <h2 className="font-serif text-3xl text-midnight sm:text-4xl">
              What you&rsquo;ll <em className="italic">need</em>
            </h2>
            <ul className="mt-8 space-y-4">
              {requirements.map((r) => (
                <li key={r} className="flex gap-3 leading-7 text-charcoal">
                  <svg aria-hidden="true" viewBox="0 0 20 20" className="mt-1.5 size-4 shrink-0 text-lime">
                    <path d="M4 10.5l4 4 8-9" fill="none" stroke="currentColor" strokeWidth="2.5" />
                  </svg>
                  {r}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="font-serif text-3xl text-midnight sm:text-4xl">
              How it <em className="italic">works</em>
            </h2>
            <ol className="mt-8 space-y-6">
              {steps.map((s, i) => (
                <li key={s.name} className="flex gap-4">
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-midnight text-sm font-semibold text-ivory">
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="font-semibold text-charcoal">{s.name}</h3>
                    <p className="mt-1 text-sm leading-6 text-slate">{s.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Application form */}
        <section id="apply" className="scroll-mt-24 border-t border-hairline bg-paper">
          <div className="mx-auto grid max-w-7xl gap-10 px-5 py-20 sm:px-8 lg:grid-cols-[1fr_2fr]">
            <div>
              <Eyebrow>Apply</Eyebrow>
              <h2 className="mt-4 font-serif text-3xl text-midnight sm:text-4xl">
                Tell us about <em className="italic">your work</em>
              </h2>
              <p className="mt-4 leading-7 text-slate">
                We read every application. Questions first? Email{" "}
                <a href={`mailto:${site.email}`} className="font-semibold text-midnight underline underline-offset-4">
                  {site.email}
                </a>{" "}
                or call{" "}
                <a href={site.phoneHref} className="font-semibold text-midnight underline underline-offset-4">
                  {site.phoneDisplay}
                </a>
                .
              </p>
            </div>
            <PhotographerForm />
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
