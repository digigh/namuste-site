import type { Metadata, Viewport } from "next";
import Script from "next/script";
import ThemeScript from "@/components/ThemeScript";
import LeadTrialModal from "@/components/LeadTrialModal";
import MobileTabBar from "@/components/MobileTabBar";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.namuste.com"),
  title: "Namuste — AI Voice & Chat Assistants for Customer Conversations",
  description: "Namuste turns customer conversations into organised business outcomes across Voice, WhatsApp and Web. Industry-agnostic AI assistants for clinics, professional services, distribution, and enterprise groups.",
  icons: {
    icon: "/logo-icon.png",
    shortcut: "/logo-icon.png",
    apple: "/logo-icon.png",
  },
  openGraph: {
    title: "Namuste — AI Voice & Chat Assistants for Customer Conversations",
    description: "Every conversation receives an intelligent response and a clear next step. Purpose-built Voice, WhatsApp and Web AI assistants.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Namuste — AI Voice & Chat Assistants for Customer Conversations",
    description: "Turn customer enquiries into organised business outcomes across Voice, WhatsApp and Web.",
  },
  verification: {
    other: {
      "facebook-domain-verification": "4j116jf3okw1x4p3x0qm86ihthhwyr",
    },
  },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <ThemeScript />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Newsreader:ital,opsz,wght@0,6..72,300..800;1,6..72,300..800&family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&family=Caveat:wght@600;700&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "Namuste",
              url: "https://www.namuste.com",
              logo: "https://www.namuste.com/logo-icon.png",
              sameAs: [],
            }),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "SoftwareApplication",
              name: "Namuste",
              applicationCategory: "BusinessApplication",
              operatingSystem: "Web",
              url: "https://www.namuste.com",
              description:
                "AI voice, WhatsApp and web assistants that answer calls, book appointments, and follow up with customers for clinics, salons, distributors, and enterprises.",
              offers: [
                { "@type": "Offer", name: "Solo", price: "999", priceCurrency: "INR", url: "https://www.namuste.com/pricing" },
                { "@type": "Offer", name: "Pro", price: "4999", priceCurrency: "INR", url: "https://www.namuste.com/pricing" },
                { "@type": "Offer", name: "Clinic", price: "9999", priceCurrency: "INR", url: "https://www.namuste.com/pricing" },
              ],
              hasOfferCatalog: {
                "@type": "OfferCatalog",
                name: "Free Trial",
                itemListElement: [{ "@type": "Offer", name: "7-Day Free Trial", price: "0", priceCurrency: "INR" }],
              },
            }),
          }}
        />
      </head>
      <body>
        {/* Google Tag Manager (noscript) */}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-M6D769MW"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        {/* End Google Tag Manager (noscript) */}
        <LeadTrialModal />
        {children}
        <MobileTabBar />

        {/* OpenAI (ChatGPT) Pixel */}
        <Script
          id="openai-pixel"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `!function(w,d,s,u){if(w.oaiq)return;var q=function(){q.q.push(arguments)};q.q=[];w.oaiq=q;var j=d.createElement(s);j.async=1;j.src=u;var f=d.getElementsByTagName(s)[0];f.parentNode.insertBefore(j,f)}(window,document,"script","https://bzrcdn.openai.com/sdk/oaiq.min.js");oaiq("init",{pixelId:"VQmUSmizkyC5HFBpuY5fYR",debug:true});`,
          }}
        />
        {/* End OpenAI (ChatGPT) Pixel */}
        {/* Google Tag Manager */}
        <Script
          id="google-tag-manager"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-M6D769MW');`,
          }}
        />
        {/* End Google Tag Manager */}
      </body>
    </html>
  );
}
