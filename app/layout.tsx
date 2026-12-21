import type { Metadata } from "next";
import { Suspense } from "react";
import { Montserrat, Raleway } from "next/font/google";
import Script from "next/script";
import { Footer } from "@/components/Footer";
import { Header, HeaderFallback } from "@/components/Header";
import { SummitPlanProvider } from "@/components/SummitPlanProvider";
import "./globals.css";
import "./site.css";

const GTM_ID = "GTM-NDZ3PF6P";

const raleway = Raleway({
  subsets: ["latin"],
  variable: "--font-raleway",
  display: "swap",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Southeastern Packaging Summit",
    template: "%s · Southeastern Packaging Summit",
  },
  description:
    "Work on your packaging with the people who can improve it. April 19–20, 2027 at Clemson University.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${raleway.variable} ${montserrat.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <Script id="google-tag-manager" strategy="afterInteractive">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','${GTM_ID}');`}
        </Script>
        <noscript>
          <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        <Suspense fallback={<HeaderFallback />}>
          <Header />
        </Suspense>
        <SummitPlanProvider>
          <main id="main" className="flex-1">{children}</main>
        </SummitPlanProvider>
        <Footer />
      </body>
    </html>
  );
}
