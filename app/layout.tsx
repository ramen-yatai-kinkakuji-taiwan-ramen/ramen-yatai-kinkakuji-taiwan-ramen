import "./google-name.css";
import type { Metadata } from "next";
import "./globals.css";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  "https://ramen-yatai-kinkakuji-taiwan-ramen.vercel.app";

const title =
  "らーめん屋台｜金閣寺 Taiwan Ramen | 京都・北野白梅町の台湾ラーメン";
const description = "京都・大将軍、北野白梅町から歩いて約5分。台湾ラーメンと一品料理を楽しむ夜の屋台。夕食から深夜の一杯まで、18時から翌2時まで営業しています。";

const originalMetadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  alternates: {
    canonical: siteUrl
  },
  openGraph: {
    title,
    description,
    url: siteUrl,
    siteName: "らーめん屋台｜金閣寺 Taiwan Ramen",
    locale: "ja_JP",
    type: "website", images: ["https://ramen-yatai-kinkakuji-taiwan-ramen.vercel.app/images/refresh-hero.jpg"]
  },
  twitter: {
    card: "summary",
    title,
    description
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  );
}

export const metadata = {...originalMetadata, title:"らーめん屋台", openGraph:{...originalMetadata.openGraph,title:"らーめん屋台"},twitter:{...originalMetadata.twitter,title:"らーめん屋台"}};
