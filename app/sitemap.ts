import type { MetadataRoute } from "next";
import portfolio from "@/lib/portifolios.json";

const siteUrl = "https://www.mariosatech.com.br";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["/", "/portifolio", "/contato", "/politics"];
  const projectPages = portfolio.map(({ id }) => `/portifolio/${id}`);
  return [...new Set([...pages, ...projectPages])].map((path) => ({
    url: new URL(path, siteUrl).href,
  }));
}