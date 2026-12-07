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

export const metadata: Metadata = {
  metadataBase: new URL("https://www.mariosatech.com.br"),
  title,
  description,
  openGraph: {
    title,
    description,
    url: "https://www.mariosatech.com.br/",
    locale: "pt_BR",
    images: [
      {
        url: "/MariosaLogoHorizontal.png",
        alt: "Logo da Mariosa Tech",
      },
    ],
    siteName: "Mariosa Tech",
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
