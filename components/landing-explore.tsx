import Image from "next/image";
import Link from "next/link";

/**
 * Homepage "explore" section. Shown when there are no live, bookable Curated
 * Deals (deal pricing expires; we never show a stale price). Every card routes
 * the visitor to a human advisor — no prices, no invented availability.
 */

const unsplash = (id: string) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=900&q=75`;

const DESTINATIONS = [
  {
    title: "Caribbean & Bahamas",
    blurb: "Sun-soaked islands, easy departures from Florida ports.",
    image: unsplash("1519046904884-53103b34b206"),
    alt: "Palm trees on a white-sand Caribbean beach",
  },
  {
    title: "Mediterranean & Greek Isles",
    blurb: "Santorini, Amalfi, Barcelona — history at every port.",
    image: unsplash("1570077188670-e3a8d69ac5ff"),
    alt: "Whitewashed village of Santorini above the Aegean Sea",
  },
  {
    title: "European River Cruises",
    blurb: "Storybook towns along the Rhine, Danube and Seine.",
    image: unsplash("1467269204594-9661b134dd2b"),
    alt: "Historic half-timbered old town street in Europe",
  },
  {
    title: "Scenic & Expedition",
    blurb: "Fjords, glaciers and mountain coastlines up close.",
    image: unsplash("1501785888041-af3ef285b470"),
    alt: "Turquoise mountain lake surrounded by peaks",
  },
  {
    title: "South Pacific & Luxury",
    blurb: "Overwater villas, small ships and all-inclusive suites.",
    image: unsplash("1514282401047-d79a71a590e8"),
    alt: "Overwater bungalows in a turquoise lagoon",
  },
  {
    title: "Group & Themed Cruises",
    blurb: "Reunions, clubs, music and lifestyle sailings — 10 to 500+.",
    image: unsplash("1529156069898-49953e39b3ac"),
    alt: "Group of friends with arms around each other on vacation",
  },
];

export function LandingExplore() {
  return (
    <section className="bg-background px-6 py-16 md:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-sky-600">
            Where to next?
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Pick a direction. We&apos;ll find the sailing.
          </h2>
          <p className="mt-4 text-base leading-7 text-muted-foreground">
            Tell us where you want to go and when. An advisor shops every line for the
            best fare and perks, then sends you real options — no obligation.
          </p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {DESTINATIONS.map((destination) => (
            <Link
              key={destination.title}
              href="/contact"
              className="group relative block aspect-[4/3] overflow-hidden rounded-2xl shadow-sm ring-1 ring-black/5 transition-shadow hover:shadow-xl focus:outline-none focus-visible:ring-4 focus-visible:ring-sky-400"
            >
              <Image
                src={destination.image}
                alt={destination.alt}
                fill
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                <h3 className="text-xl font-bold">{destination.title}</h3>
                <p className="mt-1 text-sm text-white/85">{destination.blurb}</p>
                <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-sky-300 transition-transform group-hover:translate-x-1">
                  Get options →
                </span>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-16 overflow-hidden rounded-3xl bg-gradient-to-r from-sky-600 via-blue-700 to-indigo-700 px-6 py-10 text-center text-white shadow-lg sm:px-12 md:py-14">
          <h2 className="text-2xl font-bold sm:text-3xl">
            Fresh deals are hand-picked every season
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-base text-white/85">
            Our advisors are lining up the next round of curated sailings. Tell us your
            travel dates and budget and we&apos;ll send you the best price we can find first.
          </p>
          <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              href="/contact"
              className="inline-flex items-center rounded-full bg-white px-7 py-3 text-base font-semibold text-blue-700 shadow transition hover:bg-sky-50"
            >
              Talk to an advisor
            </Link>
            <a
              href="tel:9042573134"
              className="inline-flex items-center rounded-full border border-white/70 px-7 py-3 text-base font-semibold text-white transition hover:bg-white/10"
            >
              Call 904-257-3134
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
