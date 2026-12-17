"use client";

import { useId, useState, useTransition } from "react";
import { applyAsPhotographer, type ApplyState } from "@/app/photographers/actions";
import { Button } from "@/components/ui/button";

/* Sends each application to our Google Sheet + email (see app/photographers/actions.ts). */

const inputClass =
  "h-12 w-full rounded-md border border-hairline bg-paper px-3 text-charcoal placeholder:text-stone focus:border-midnight focus:outline-none";
const textareaClass =
  "w-full rounded-md border border-hairline bg-paper px-3 py-3 text-charcoal placeholder:text-stone focus:border-midnight focus:outline-none";

const services = [
  "Listing photography",
  "Video",
  "Drone / aerials",
  "Twilights",
  "3D tours (Matterport, Zillow 3D, Realsee)",
  "Floor plans",
];

function Field({
  label,
  hint,
  optional,
  children,
}: {
  label: string;
  hint?: string;
  optional?: boolean;
  children: (id: string) => React.ReactNode;
}) {
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className="text-sm font-semibold text-charcoal">
        {label}
        {optional && <span className="ml-1 font-normal text-slate">(optional)</span>}
      </label>
      {hint && <p className="mt-1 text-xs text-slate">{hint}</p>}
      <div className="mt-2">{children(id)}</div>
    </div>
  );
}

function YesNo({ name, legend }: { name: string; legend: string }) {
  return (
    <fieldset>
      <legend className="text-sm font-semibold text-charcoal">{legend}</legend>
      <div className="mt-2 flex gap-3">
        {["Yes", "No"].map((v) => (
          <label
            key={v}
            className="flex h-12 flex-1 cursor-pointer items-center gap-2 rounded-md border border-hairline bg-paper px-4 text-sm has-[:checked]:border-midnight has-[:checked]:bg-white"
          >
            <input type="radio" name={name} value={v} required className="accent-midnight" />
            {v}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

function Group({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="border-t border-hairline pt-8 first:border-t-0 first:pt-0">
      <h3 className="text-xs font-semibold tracking-[0.18em] text-slate uppercase">{title}</h3>
      <div className="mt-5 grid gap-5 sm:grid-cols-2">{children}</div>
    </div>
  );
}

export function PhotographerForm() {
  const [state, setState] = useState<ApplyState>({ status: "idle" });
  const [pending, startTransition] = useTransition();

  if (state.status === "sent") {
    return (
      <div className="rounded-lg border border-hairline bg-paper p-8 text-center">
        <p className="font-serif text-2xl text-midnight">Thanks, we got it.</p>
        <p className="mt-3 text-slate">
          We read every application and will reach out within a week if it looks like a fit.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        const data = new FormData(e.currentTarget);
        startTransition(async () => {
          try {
            setState(await applyAsPhotographer(data));
          } catch {
            setState({ status: "error", message: "Sorry, something went wrong. Please try again." });
          }
        });
      }}
      className="relative space-y-8 rounded-lg border border-hairline bg-white p-6 sm:p-8"
    >
      {/* Spam trap: hidden from people, bots fill it in. */}
      <div aria-hidden="true" className="absolute -left-[9999px]">
        <label>
          Website <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <Group title="About you">
        <Field label="Full name">
          {(id) => <input id={id} name="name" required autoComplete="name" className={inputClass} />}
        </Field>
        <Field label="Email">
          {(id) => <input id={id} name="email" type="email" required autoComplete="email" className={inputClass} />}
        </Field>
        <Field label="Phone">
          {(id) => <input id={id} name="phone" type="tel" required autoComplete="tel" className={inputClass} />}
        </Field>
        <Field label="Town you live in">
          {(id) => <input id={id} name="town" required placeholder="e.g. Sebastopol" className={inputClass} />}
        </Field>
        <Field label="Years shooting real estate">
          {(id) => (
            <select id={id} name="experience" required defaultValue="" className={inputClass}>
              <option value="" disabled>
                Choose one
              </option>
              <option>Just getting started</option>
              <option>Less than 1 year</option>
              <option>1 to 3 years</option>
              <option>3 to 5 years</option>
              <option>5+ years</option>
            </select>
          )}
        </Field>
        <Field label="Business name" optional>
          {(id) => <input id={id} name="business" className={inputClass} />}
        </Field>
      </Group>

      <Group title="What you shoot">
        <fieldset className="sm:col-span-2">
          <legend className="text-sm font-semibold text-charcoal">Services you can deliver today</legend>
          <div className="mt-2 grid gap-2 sm:grid-cols-2">
            {services.map((s) => (
              <label
                key={s}
                className="flex cursor-pointer items-center gap-3 rounded-md border border-hairline bg-paper px-4 py-3 text-sm has-[:checked]:border-midnight has-[:checked]:bg-white"
              >
                <input type="checkbox" name="services" value={s} className="accent-midnight" />
                {s}
              </label>
            ))}
          </div>
        </fieldset>
        <Field label="Portfolio, website or Instagram links" hint="Real estate work if you have it.">
          {(id) => <input id={id} name="portfolio" required placeholder="https://" className={inputClass} />}
        </Field>
        <Field label="Days you're usually free">
          {(id) => (
            <select id={id} name="availability" required defaultValue="" className={inputClass}>
              <option value="" disabled>
                Choose one
              </option>
              <option>Weekdays</option>
              <option>Weekends</option>
              <option>Both</option>
              <option>It varies</option>
            </select>
          )}
        </Field>
      </Group>

      <Group title="Your gear">
        <Field label="Camera body (make and model)">
          {(id) => <input id={id} name="camera" required placeholder="e.g. Sony A7 IV" className={inputClass} />}
        </Field>
        <Field label="Lenses">
          {(id) => <input id={id} name="lenses" required placeholder="e.g. 16-35mm f/4" className={inputClass} />}
        </Field>
        <Field label="Tripod">
          {(id) => <input id={id} name="tripod" required className={inputClass} />}
        </Field>
        <Field label="Drone" optional hint="Skip if you don't fly.">
          {(id) => <input id={id} name="drone" placeholder="e.g. DJI Mavic 3 Pro" className={inputClass} />}
        </Field>
        <YesNo name="part107" legend="FAA Part 107 drone license?" />
        <YesNo name="insurance" legend="General liability insurance?" />
      </Group>

      <Group title="A little more">
        <div className="sm:col-span-2">
          <Field label="Tell us about yourself">
            {(id) => <textarea id={id} name="about" required rows={4} className={textareaClass} />}
          </Field>
        </div>
        <div className="sm:col-span-2">
          <Field label="Why Wine Country Exposure?" optional>
            {(id) => <textarea id={id} name="why" rows={3} className={textareaClass} />}
          </Field>
        </div>
      </Group>

      {state.status === "error" && (
        <p role="alert" className="rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
          {state.message}
        </p>
      )}

      <div className="flex flex-col gap-4 border-t border-hairline pt-8 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs leading-5 text-slate">
          We only use this to review your application. We never sell or share it.
        </p>
        <Button type="submit" size="lg" disabled={pending} className="disabled:opacity-60">
          {pending ? "Sending..." : "Send application"}
        </Button>
      </div>
    </form>
  );
}
