import type { Metadata } from "next";
import HomePage from "./HomePage";

const title = "FireReel | AI Video Ad Agency for Monthly Video Ads";
const description =
  "FireReel is an AI video ad agency. We make scroll-stopping video ads every month, with AI production and human creative direction. Plans from $590. No lock-in contracts.";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "https://firereel.net",
  },
  openGraph: {
    title,
    description,
    url: "https://firereel.net",
    siteName: "FireReel",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "FireReel AI video ad agency",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/og-image.png"],
  },
};

export default function Page() {
  return <HomePage />;
}
