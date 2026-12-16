"use client";

import { ClerkProvider } from "@clerk/nextjs";
import { Suspense, ReactNode } from "react";
import { usePathname } from "next/navigation";
import Loading from "./(dashboard)/loading";

import { ModalProvider } from "@/components/modal-provider";
import { ToasterProvider } from "@/components/toaster-provider";
import { CrispProvider } from "@/components/crisp-provider";
import { BookingProvider } from "./contexts/BookingContext";

export function RootLayoutClient({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  // The public landing page and trip offer pages do not need authentication.
  // Keep them renderable even if the Clerk script or credentials are unavailable.
  if (pathname === "/" || pathname?.startsWith("/trip-options/")) {
    return <>{children}</>;
  }

  return (
    <ClerkProvider>
      <CrispProvider />
      <ModalProvider />
      <ToasterProvider />
      <BookingProvider>
        <Suspense fallback={<Loading />}>{children}</Suspense>
      </BookingProvider>
    </ClerkProvider>
  );
}
