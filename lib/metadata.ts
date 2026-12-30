import type { Metadata } from "next";

export const siteOrigin = "https://websolutions.zeconic.com";
const siteName = "Zeconic Web Solutions";

// Always share the public page, leaving inquiry and tracking parameters behind.
export function pageMetadata(
  path: string,
  name: string,
  description: string,
): Metadata {
  const title = name ? name + " | " + siteName : siteName;
  const image = {
    url: "/zeconic-share.jpg",
    width: 1200,
    height: 630,
    alt: "Zeconic Web Solutions. Websites that bring in work.",
  };
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName,
      locale: "en_US",
      title,
      description,
      url: path,
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}
