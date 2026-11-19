import type { Metadata, Viewport } from "next";
import { headers } from "next/headers";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme/ThemeProvider";

const fontSans = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "600", "700", "800"],
});

const fontMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f8fafc" },
    { media: "(prefers-color-scheme: dark)", color: "#030508" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL("https://tapbez.in"),
  title: "tapbez | Smart Contactless NFC Business Cards & Executive Identity",
  description:
    "Universal contactless NFC business cards and digital identity platform for leaders. Instant 0.4s vCard transmission, real-time tap telemetry, dynamic multi-profile routing, and remote freeze lock.",
  alternates: {
    canonical: "https://tapbez.in",
  },
  verification: {
    google: "sES3B-tu9B6cZHtHYy8MT54krhcF4Xs3e85TAFdqGmk",
  },
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/favicon.png", sizes: "32x32", type: "image/png" },
      { url: "/icon-192x192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon-512x512.png", sizes: "512x512", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
  openGraph: {
    title: "tapbez | Smart Contactless NFC Business Cards & Executive Identity",
    description:
      "Universal contactless NFC business cards and digital identity platform for leaders. Instant 0.4s vCard transmission, zero app needed.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "tapbez | Smart Contactless NFC Business Cards & Executive Identity",
    description:
      "Universal contactless NFC business cards and digital identity platform for leaders.",
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  let pathname = "";
  try {
    const headersList = await headers();
    pathname = headersList.get("x-pathname") || "";
  } catch {}

  const match = pathname.match(/^\/p\/([^/?#]+)/);
  const profileSlug = match ? match[1].toLowerCase() : null;
  const manifestHref = profileSlug ? `/api/manifest/${profileSlug}` : "/manifest.json";

  return (
    <html lang="en" className="light scroll-smooth" suppressHydrationWarning>
      <head>
        <meta name="google-site-verification" content="sES3B-tu9B6cZHtHYy8MT54krhcF4Xs3e85TAFdqGmk" />
        <link
          rel="preload"
          as="image"
          href="/landing/hero-composition.jpg"
          fetchPriority="high"
        />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        <link rel="manifest" href={manifestHref} />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              // Standalone app launcher redirect: Always open the user profile instead of marketing website
              (function() {
                try {
                  var isStandalone = window.matchMedia('(display-mode: standalone)').matches || 
                                     window.navigator.standalone === true ||
                                     window.location.search.indexOf('mode=app') !== -1;
                  if (isStandalone && (window.location.pathname === '/' || window.location.pathname === '')) {
                    var slug = localStorage.getItem('last_profile_slug') || 
                               localStorage.getItem('installed_profile_slug') || 
                               (document.cookie.match(/(?:^|;\s*)last_profile_slug=([^;]+)/) || [])[1] ||
                               'htt-5311';
                    if (slug) {
                      window.location.replace('/p/' + slug);
                    }
                  }
                } catch(e) {}
              })();

              // Early capture of PWA beforeinstallprompt
              window.addEventListener('beforeinstallprompt', function(e) {
                e.preventDefault();
                window.__pwaInstallPrompt = e;
                try {
                  window.dispatchEvent(new CustomEvent('pwa-prompt-ready'));
                } catch(err) {}
              });
              if ('serviceWorker' in navigator) {
                var regSw = function() {
                  navigator.serviceWorker.register('/sw.js', { scope: '/' }).catch(function() {});
                };
                if (document.readyState === 'complete') {
                  regSw();
                } else {
                  window.addEventListener('load', regSw);
                }
              }
              (function() {
                try {
                  // Website is strictly locked to Light Mode
                  document.documentElement.classList.add('light');
                  document.documentElement.classList.remove('dark');
                  localStorage.setItem('theme', 'light');
                } catch(e) {}
              })();
            `,
          }}
        />
      </head>
      <body
        className={`${fontSans.variable} ${fontMono.variable} antialiased bg-slate-50 dark:bg-[#030508] text-slate-900 dark:text-slate-100 selection:bg-amber-400 selection:text-slate-950 font-sans transition-colors duration-150`}
      >
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
