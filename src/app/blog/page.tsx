import { createOpenGraph, createTwitter } from "@/lib/seo";
import type { Metadata } from "next";
import NewsHero from "@/components/news/NewsHero";
import BlogsSection from "@/components/news/BlogsSection";
import FeaturedNews from "@/components/news/FeaturedNews";
import LatestNews from "@/components/news/LatestNews";
import KnowledgeBanner from "@/components/news/KnowledgeBanner";
import CommunityVoices from "@/components/news/CommunityVoices";
import NewsCTA from "@/components/news/NewsCTA";
import { fetchBlogs, fetchNews } from "@/lib/backendApi";

export const metadata: Metadata = {
  title: "Human Rights News & Legal Blog | HRSJM India",
  description:
    "Latest human rights news, legal updates, grassroots campaign reports, and constitutional justice articles from HRSJM leaders across India.",
  keywords: [
    "Human Rights News India",
    "HRSJM Blog",
    "Social Justice News India",
    "Legal Rights Articles",
    "Human Rights Violations News",
    "NGO Ground Reports India",
  ],
  alternates: {
    canonical: "/blog",
  },
  openGraph: createOpenGraph({
    title: "Human Rights News & Legal Blog | HRSJM India",
    description:
      "Latest human rights news, legal updates, grassroots campaign reports, and constitutional justice articles from HRSJM leaders across India.",
    urlPath: "/blog",
    image: "/logo.png",
    imageAlt: "Human Rights News & Legal Blog | HRSJM India",
  }),
  twitter: createTwitter({
    title: "Human Rights News & Legal Blog | HRSJM India",
    description:
      "Latest human rights news, legal updates, grassroots campaign reports, and constitutional justice articles from HRSJM leaders across India.",
    image: "/logo.png",
  }),
};

export const revalidate = 60;

export default async function BlogPage() {
  const [blogsData, newsData] = await Promise.all([
    fetchBlogs({ status: "PUBLISHED", limit: 20 }),
    fetchNews({ status: "PUBLISHED", limit: 20 }),
  ]);
  const featured = newsData.items.length > 0 ? newsData.items[0] : null;
  const latest = newsData.items.length > 1 ? newsData.items.slice(1) : [];

  return (
    <>
      <NewsHero />
      <BlogsSection initialBlogs={blogsData.items} />
      <FeaturedNews initialArticle={featured} />
      <LatestNews initialArticles={latest} />
      <KnowledgeBanner />
      <CommunityVoices />
      <NewsCTA />
    </>
  );
}
