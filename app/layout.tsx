import type { Metadata } from "next";
import "./globals.css";
import { LanguageProvider } from "@/context/LanguageContext";
import Footer from "@/components/footer";
import Header from "@/components/header";
import Whatsapp from "@/components/whatsapp";
import { GoogleTagManager } from "@next/third-parties/google";
import { Toaster } from "@/components/ui/toaster";
import ScrollToTop from "@/components/animations/scroll-to-top";


const title = "Mariosa Tech | Desenvolvimento de aplicativos e sistemas sob medida";
const description = "Desenvolvemos aplicativos para iOS e Android, sistemas web sob medida e sites para empresas. Conheça nossos projetos e solicite um orçamento.";

const siteUrl = "https://www.mariosatech.com.br";
const shareImage = {
  url: "/brand/mariosa-share-v2.jpg",
  width: 1200,
  height: 630,
  type: "image/jpeg",
  alt: "Logo da Mariosa Tech",
};

const organization = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Mariosa Tech",
  url: siteUrl,
  logo: new URL("/brand/mariosa-icon-v2.png", siteUrl).href,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  openGraph: {
    title,
    description,
    url: "https://www.mariosatech.com.br/",
    locale: "pt_BR",
    type: "website",
    images: [shareImage],
    siteName: "Mariosa Tech",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [shareImage],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {

  return (
    <html lang="pt-BR">
      <body className="scroll-smooth">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organization) }} />
        <LanguageProvider>
          <ScrollToTop />
          <Header />
          {children}
          <Whatsapp />
          <Footer />
          <Toaster />
          <GoogleTagManager gtmId="G-LKHHD7X6N2" />
        </LanguageProvider>
      </body>
    </html>
  );
}
