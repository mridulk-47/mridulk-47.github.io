import type { Metadata } from "next";
import { Inter, Source_Serif_4 } from "next/font/google";
import type { ReactNode } from "react";
import { getConfig, siteUrl } from "@/lib/content";
import { AnchorNav } from "@/components/AnchorNav";
import { BackToTop } from "@/components/BackToTop";
import { CustomCursor } from "@/components/CustomCursor";
import { MobileProfileHeader } from "@/components/MobileProfileHeader";
import { MotionProvider } from "@/components/motion/MotionProvider";
import { ProfilePanel } from "@/components/ProfilePanel";
import { ScrollProgress } from "@/components/ScrollProgress";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const sourceSerif = Source_Serif_4({
  subsets: ["latin"],
  variable: "--font-source-serif",
  display: "swap",
});

export function generateMetadata(): Metadata {
  const config = getConfig();
  const base = siteUrl();
  const title = `${config.name} | ${config.title}`;
  const description = config.tagline;
  return {
    metadataBase: new URL(base),
    title: {
      default: title,
      template: `%s | ${config.name}`,
    },
    description,
    openGraph: {
      title,
      description,
      type: "profile",
      url: base,
      siteName: config.name,
      images: [{ url: "/og-image.png", width: 1200, height: 630, alt: config.name }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

export default function RootLayout({ children }: { children: ReactNode }) {
  const config = getConfig();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: config.name,
    jobTitle: config.title,
    worksFor: {
      "@type": "Organization",
      name: config.institution,
      department: config.department,
    },
    email: `mailto:${config.email}`,
    address: { "@type": "PostalAddress", addressLocality: config.location },
    sameAs: Object.values(config.links).filter(Boolean),
  };

  const accentVars = {
    "--accent": config.accent_color,
    "--accent-soft": `color-mix(in srgb, ${config.accent_color} 10%, #ffffff)`,
    "--accent-strong": `color-mix(in srgb, ${config.accent_color} 78%, #000000)`,
  } as React.CSSProperties;

  return (
    <html lang="en" className={`${inter.variable} ${sourceSerif.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <MotionProvider defaultIntensity={config.motion_intensity}>
          <CustomCursor />
          <ScrollProgress />
          <BackToTop />
          <MobileProfileHeader config={config} />
          <div className="mx-auto flex min-h-screen w-full max-w-6xl flex-col lg:flex-row">
            {/* Sticky profile panel — desktop */}
            <aside className="no-print hidden w-[28%] min-w-[280px] max-w-[360px] shrink-0 border-r border-border lg:block">
              <div className="sticky top-0 h-screen overflow-y-auto">
                <ProfilePanel config={config} />
              </div>
            </aside>
            {/* Scrollable main column */}
            <div className="print-main min-w-0 flex-1" style={accentVars}>
              <AnchorNav />
              <main className="px-5 pb-10 pt-2 sm:px-8 lg:px-10">{children}</main>
            </div>
          </div>
        </MotionProvider>
      </body>
    </html>
  );
}
