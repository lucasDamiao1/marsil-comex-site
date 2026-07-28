import type { Metadata } from "next";
import { headers } from "next/headers";
import { DM_Sans, Newsreader } from "next/font/google";
import "./globals.css";

const dmSans = DM_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

const newsreader = Newsreader({
  variable: "--font-editorial",
  subsets: ["latin"],
  display: "swap",
});

export async function generateMetadata(): Promise<Metadata> {
  const requestHeaders = await headers();
  const host =
    requestHeaders.get("x-forwarded-host") ??
    requestHeaders.get("host") ??
    "marsilcomex.com.br";
  const protocol =
    requestHeaders.get("x-forwarded-proto") ??
    (host.includes("localhost") ? "http" : "https");
  const siteUrl = `${protocol}://${host}`;
  const title = "Marsil | Logística e Consultoria em Comércio Exterior";
  const description =
    "Assessoria aduaneira, logística internacional e negócios internacionais com coordenação da origem ao destino.";

  return {
    metadataBase: new URL(siteUrl),
    title,
    description,
    icons: {
      icon: "/brand/marsil-logo.webp",
      shortcut: "/brand/marsil-logo.webp",
    },
    alternates: {
      canonical: "/",
    },
    openGraph: {
      type: "website",
      locale: "pt_BR",
      url: siteUrl,
      siteName: "Marsil Comércio Exterior",
      title,
      description,
      images: [
        {
          url: `${siteUrl}/og.png`,
          width: 1536,
          height: 1024,
          alt: "Marsil — Comércio exterior conduzido com precisão",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [`${siteUrl}/og.png`],
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className={`${dmSans.variable} ${newsreader.variable}`}>
        {children}
      </body>
    </html>
  );
}
