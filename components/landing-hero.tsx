"use client";
import Link from "next/link";
import { Button } from "./ui/button";
import "@/app/(landing)/landing.css";
import Image from "next/image";

const HERO_IMAGE_URL =
  "https://images.unsplash.com/photo-1548574505-5e239809ee19?auto=format&fit=crop&w=2070&q=80";

export const LandingHero = ({ hasDeals = false }: { hasDeals?: boolean }) => {
  return (
    <div>
      {/* min-h reserves room for the bottom-anchored content below regardless
          of the image's own aspect ratio (was clipping on mobile). */}
      <div className="image-container relative min-h-[560px] sm:min-h-[620px] md:min-h-[720px] max-h-[800px] overflow-hidden">
        <Image
          alt="Luxury cruise ship on turquoise waters"
          src={HERO_IMAGE_URL}
          fill
          sizes="100vw"
          className="object-cover"
          priority
        />

        {/* Layered gradient overlay — light at top-center, deep at bottom */}
        <div
          className="overlay"
          style={{
            background:
              "linear-gradient(to bottom, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0.15) 22%, rgba(0,0,0,0.35) 55%, rgba(0,0,0,0.82) 100%)",
          }}
        />

        {/* Hero content */}
        <div className="inner-content">
          <div className="flex flex-col items-center justify-end w-full h-full pb-10 md:pb-16 px-4 space-y-4 md:space-y-6 text-center z-50">
            <p className="text-xs md:text-sm font-semibold uppercase tracking-[0.3em] text-sky-200">
              Luxury · Themed · Group cruises
            </p>

            {/* Static, always-complete headline (the old typewriter left the
                second line blank for part of every cycle). Fixed yellow→blue
                gradient is theme-independent. */}
            <h1 className="max-w-4xl text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold leading-[1.05] tracking-tight text-white drop-shadow-lg">
              Your next cruise,{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-sky-400">
                handled by experts.
              </span>
            </h1>

            <p className="text-base md:text-xl text-zinc-100 max-w-2xl">
              Leisure Life Vacations is a full-service travel agency specializing in
              luxury, themed and group cruises — we find the sailing, the price and
              the perks, so you just show up.
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
              <Link href="/search">
                <Button
                  variant="premium"
                  className="p-4 font-semibold rounded-full md:text-lg md:p-6"
                >
                  Search Cruises
                </Button>
              </Link>
              {hasDeals && (
                <a href="#deals">
                  <Button
                    variant="outline"
                    className="p-4 font-semibold rounded-full md:text-lg md:p-6 bg-transparent text-white border-white/70 hover:bg-white/10"
                  >
                    View Deals ↓
                  </Button>
                </a>
              )}
            </div>

            <p className="text-xs md:text-sm text-zinc-300 pt-1">
              Trusted by thousands of travelers since 2009
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
{
  /* <div className="flex flex-col justify-start space-y-5 font-bold text-center h-[900px] text-white -mt-9 mx-auto ">
     
     <div className=" flex flex-col  justify-end justify-items-end w-full space-y-4 md:space-y-16 lg:space-y-24 xl:space-y-28 text-4xl font-extrabold sm:text-4xl md:text-6xl lg:text-7xl absolute md:mt-14  z-50 text-center">
     
     <div></div>
      <h1>Your source for finding</h1>

      <div className="text-transparent bg-clip-text bg-gradient-to-r from-primary-foreground to-primary ">
        <TypewriterComponent
          options={{
            strings: [
              "Cruise Deals",
              "Travel Packages",
              "Themed Cruises",
              "Group Cruises",
              "Luxury Cruises",
            ],
            autoStart: true,
            loop: true,
            delay: 50,
            deleteSpeed: 50,
          }}
        />
      </div>
      <div className="text-sm font-light md:text-xl text-zinc-100 hidden md:block">
        <p>
          Leisure Life Vacations is a full service travel agency that
          specializes in all-inclusive vacation cruises.
        </p>
      </div>
      <div>
        <Link href="/sign-up">
          <Button
            variant="premium"
            className="p-4 font-semibold rounded-full md:text-lg md:p-6"
          >
            Search Cruises
          </Button>
        </Link>
      </div>
    </div>
    <div className="bg-blue-600 h-[300px] md:h-[600px] lg:h-[600px] xl:h-[600px]  top-0">
      <div className="md:h-[700px] lg:h-[800px] xl:h-[850px] h-[300px] overflow-hidden absolute ">
        <Image alt="2 ships" width={2000} height={800} src={heroImage} />
      </div>
    </div>
  </div> */
}
