import { heroConfig as item } from "./hero";

const siteUrl = (
  process.env.SITE_URL || "https://shaik-kamil-portfolio.vercel.app"
).replace(/\/+$/, "");

export const siteConfig = {
  name: item.name,
  title: `${item.name} | Portfolio`,
  desc: item.description,
  url: siteUrl,
  ogImage: "/meta/og-img.png",

  author: {
    name: item.name,
    twitter: "",
    github: "kamil10x",
    linkedin: "shaik-kamil-35625038a",
    email: item.email,
  },

  keywords: [
    "portfolio",
    "backend developer",
    "full-stack developer",
    "Python",
    "FastAPI",
    "PostgreSQL",
    "Redis",
    "Docker",
    "MERN",
    item.name.toLowerCase(),
  ],
};

type PageMeta = {
  title: string;
  description: string;
  keywords?: string[];
  ogImage?: string;
  twitterCard?: "summary" | "summary_large_image";
  canonical?: string;
};

export const pageMetaData: Record<string, PageMeta> = {
  "/": {
    title: `${item.name} - Backend & Full-Stack Developer`,
    description: item.description,
    ogImage: "/meta/og-img.png",
  },

  "/projects": {
    title: "Projects - Backend Services & Full-Stack Apps",
    description:
      "Fault-tolerant FastAPI services, Redis rate-limiting, and full-stack MERN applications.",
  },

  "/resume": {
    title: "Resume - Experience & Skills",
    description: `View and download ${item.name}'s resume.`,
    ogImage: "/meta/resume.png",
  },

  "/work": {
    title: "Work - Experience",
    description: "Backend Software Development Intern at Springer Capital.",
  },

  "/contact": {
    title: "Contact - Get in Touch",
    description:
      "Get in touch about backend roles, internships, and collaborations.",
  },
};

export function getPageMetaData(pathName: string): PageMeta {
  return pageMetaData[pathName] ?? pageMetaData["/"];
}

export function generateMetaData(pathName: string) {
  const pageMeta = getPageMetaData(pathName);

  const canonicalPath = pathName.startsWith("/") ? pathName : `/${pathName}`;

  const canonicalUrl = pageMeta.canonical ?? `${siteUrl}${canonicalPath}`;

  const ogImage = pageMeta.ogImage || siteConfig.ogImage;

  return {
    metadataBase: new URL(siteUrl),

    title: pageMeta.title,
    description: pageMeta.description,
    keywords: pageMeta.keywords ?? siteConfig.keywords,

    authors: [{ name: siteConfig.author.name }],
    creator: siteConfig.author.name,
    publisher: siteConfig.author.name,

    openGraph: {
      type: "website" as const,
      url: canonicalUrl,
      title: pageMeta.title,
      description: pageMeta.description,
      siteName: siteConfig.title,
      locale: "en_US",
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: pageMeta.title,
        },
      ],
    },

    twitter: {
      card: pageMeta.twitterCard ?? "summary_large_image",
      title: pageMeta.title,
      description: pageMeta.description,
      creator: siteConfig.author.twitter,
      images: [ogImage],
    },

    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large" as const,
        "max-snippet": -1,
      },
    },

    alternates: {
      canonical: canonicalUrl,
    },
  };
}
