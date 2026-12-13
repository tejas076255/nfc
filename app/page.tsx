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
        alternateName: ["tapbez", "Tapbez India", "tapbez.in"],
        url: "https://tapbez.in",
        email: "info.upmark.in@gmail.com",
        logo: {
          "@type": "ImageObject",
          url: "https://tapbez.in/landing/tapbez-logo-header.png",
        },
        contactPoint: {
          "@type": "ContactPoint",
          email: "info.upmark.in@gmail.com",
          contactType: "customer support",
          areaServed: "IN",
          availableLanguage: ["English", "Hindi"],
        },
      },
      {
        "@type": "WebSite",
        "@id": "https://tapbez.in/#website",
        url: "https://tapbez.in",
        name: "Tapbez",
        alternateName: ["tapbez", "tapbez.in"],
        description:
          "Tapbez smart contactless NFC business cards and digital business profile platform in India.",
        inLanguage: "en-IN",
        publisher: {
          "@id": "https://tapbez.in/#organization",
        },
      },
      {
        "@type": "Product",
        name: "Tapbez Classic PVC NFC Business Card",
        image: "https://tapbez.in/landing/card-custom-pvc.jpg",
        description: "Custom matte PVC smart NFC business card with QR code and instant digital profile sharing.",
        brand: {
          "@type": "Brand",
          name: "Tapbez",
        },
        offers: {
          "@type": "Offer",
          priceCurrency: "INR",
          price: "999",
          availability: "https://schema.org/InStock",
        },
      },
      {
        "@type": "Product",
        name: "Tapbez Customized Metal NFC Business Card",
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
      {
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: "What is an NFC business card?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "An NFC business card looks like a regular card but carries a small NFC chip. When someone taps it against their smartphone, your digital business profile opens instantly — no typing, no searching, no app required.",
            },
          },
          {
            "@type": "Question",
            name: "How does an NFC card work?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Your card stores a link to your digital profile. When it is tapped on a compatible smartphone, the phone reads the card and opens your profile in the browser. You can also share the same profile through its unique link or QR code.",
            },
          },
          {
            "@type": "Question",
            name: "Does the other person need an app?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "No. The person receiving your details does not need any app. Modern smartphones open NFC links directly in their default browser when the card is tapped.",
            },
          },
          {
            "@type": "Question",
            name: "Can I update my contact details later?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes. Your digital profile is editable, so you can update your phone number, role, links, photos and services anytime — the physical card keeps working without reprinting.",
            },
          },
          {
            "@type": "Question",
            name: "What happens if someone's phone does not support NFC?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Every Tapbez card also carries a high-contrast QR code and a unique profile link, so anyone can open your profile by simply scanning the card with their camera or clicking the link.",
            },
          },
        ],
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
