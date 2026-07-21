import type { MetadataRoute } from "next";
export default function sitemap(): MetadataRoute.Sitemap { return ["", "/about-me", "/portfolio", "/resume"].map((route) => ({ url: `https://istafamarshall.com${route}`, lastModified: new Date() })); }
