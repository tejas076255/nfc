import React from "react";
import type { Metadata } from "next";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { getCurrentSession } from "@/lib/auth/session";
import { TapbezLovableLanding } from "@/components/landing/TapbezLovableLanding";

export const metadata: Metadata = {
  title: "Tapbez | Smart Contactless NFC Business Cards & Executive Identity",
  description:
    "Universal contactless NFC business cards and digital identity platform for leaders. Instant 0.4s vCard transmission, zero app needed, real-time tap telemetry, and free delivery across India.",
  keywords: [
    "NFC Business Card",
    "Smart Business Card",
    "Digital Business Card India",
    "Contactless Business Card",
    "Tapbez",
    "Executive Identity",
    "Metal NFC Card",
    "PVC NFC Card",
  ],
  alternates: {
    canonical: "https://tapbez.in",
  },
  openGraph: {
    title: "Tapbez | Smart Contactless NFC Business Cards & Executive Identity",
    description:
      "Universal contactless NFC business cards and digital identity platform for leaders. Instant 0.4s vCard transmission, zero app needed.",
    url: "https://tapbez.in",
    siteName: "Tapbez",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "https://tapbez.in/landing/hero-composition.jpg",
        width: 1200,
        height: 630,
        alt: "Tapbez Smart NFC Business Cards",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Tapbez | Smart Contactless NFC Business Cards & Executive Identity",
    description:
      "Universal contactless NFC business cards and digital identity platform for leaders. Instant 0.4s vCard transmission, zero app needed.",
    images: ["https://tapbez.in/landing/hero-composition.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  manifest: "/manifest.json",
};

export default async function HomePage({
  searchParams,
}: {
  searchParams?: Promise<{ mode?: string; source?: string }>;
}) {
  const params = searchParams ? await searchParams : {};
  if (params.mode === "app" || params.source === "pwa") {
    const cookieStore = await cookies();
    let slug = cookieStore.get("last_profile_slug")?.value || "htt-5311";
    if (slug === "htt") slug = "htt-5311";
    redirect(`/p/${slug}`);
  }

  const session = await getCurrentSession();

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": "https://tapbez.in/#organization",
        name: "Tapbez",
        url: "https://tapbez.in",
        logo: {
          "@type": "ImageObject",
          url: "https://tapbez.in/landing/tapbez-logo-header.png",
        },
      },
      {
        "@type": "WebSite",
        "@id": "https://tapbez.in/#website",
        url: "https://tapbez.in",
        name: "Tapbez",
        publisher: {
          "@id": "https://tapbez.in/#organization",
        },
      },
      {
        "@type": "Product",
        name: "Customized Metal NFC Business Card",
        image: "https://tapbez.in/landing/card-metal.jpg",
        description: "Premium laser-etched metal NFC smart business card with tap-to-share digital profile.",
        brand: {
          "@type": "Brand",
          name: "Tapbez",
        },
        offers: {
          "@type": "Offer",
          priceCurrency: "INR",
          price: "1999",
          availability: "https://schema.org/InStock",
        },
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <TapbezLovableLanding sessionUser={session?.user} />
    </>
  );
}
