import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Marsil | Assessoria em Comércio Exterior — Versão 2",
  description:
    "Assessoria aduaneira, logística internacional e negócios internacionais apresentados de forma clara e objetiva.",
  alternates: {
    canonical: "/",
  },
  robots: {
    index: false,
    follow: true,
  },
};

export default function VersionTwoLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
