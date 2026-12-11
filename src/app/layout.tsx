import { Suspense } from "react";

import type { Metadata } from "next";

import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Toaster } from "sonner";

import { CustomCursor } from "@/components/common/CustomCursor";
import { Footer } from "@/components/common/Footer";
import { Navbar } from "@/components/common/Navbar";
import { NavigationProgress } from "@/components/common/NavigationProgress";
import { OnekoCat } from "@/components/common/OnekoCat";
import { PreloaderWrapper } from "@/components/common/PreloaderWrapper";
import { Quote } from "@/components/common/Quote";
import { Reveal } from "@/components/common/Reveal";
import SwarmTrigger from "@/components/common/SwarmTrigger";
import { archivo } from "@/config/font";
import { generateMetaData, pageMetaData } from "@/config/meta";
import { AppProviders } from "@/providers/AppProviders";

import "./globals.css";

export const metadata: Metadata = {
  ...generateMetaData("/"),
  title: {
    default: pageMetaData["/"].title,
    template: "%s",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${archivo.className} h-full antialiased`}
      suppressContentEditableWarning
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              document.documentElement.classList.add("js");
              try {
                if (sessionStorage.getItem("has_seen_preloader") === "true") {
                  document.documentElement.dataset.preloaderSeen = "true";
                }
              } catch (e) {}
            `,
          }}
        />
      </head>
      <body className="flex min-h-full flex-col">
        <PreloaderWrapper />
        <Suspense fallback={null}>
          <AppProviders>
            <NavigationProgress />
            <Toaster
              position="top-center"
              closeButton={false}
              duration={2200}
            />
            <CustomCursor />
            <Navbar />
            <OnekoCat />
            {children}
            <SwarmTrigger />
            <Reveal delay={0.2}>
              <Quote />
            </Reveal>
            <Footer />
            <Analytics />
            <SpeedInsights />
          </AppProviders>
        </Suspense>
      </body>
    </html>
  );
}
