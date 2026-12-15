import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticleView } from "@/components/features/history/ArticleView";
import { HISTORY_ARTICLES, getHistoryArticle } from "@/content/historia/articles";

export function generateStaticParams() {
  return HISTORY_ARTICLES.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const article = getHistoryArticle(slug);
  if (!article) return {};
  return {
    title: article.title.es,
    description: article.summary.es,
    robots: { index: false, follow: false },
  };
}

export default async function HistoryArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = getHistoryArticle(slug);
  if (!article) notFound();
  return <ArticleView slug={article.slug} />;
}
