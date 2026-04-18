import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { ArrowLeft, Calendar, Clock, Share2 } from 'lucide-react';
import Section from '../../components/Section';
import { articles, relatedArticles, getAllSlugs } from '../../data/news-detail';

function LinkedinIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

function TwitterIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
    </svg>
  );
}

function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

export function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = articles[slug];
  if (!article) return {};

  return {
    title: article.title,
    description: article.subtitle,
    alternates: {
      canonical: `/news-media/${slug}`,
    },
    openGraph: {
      type: 'article',
      title: article.title,
      description: article.subtitle,
      url: `/news-media/${slug}`,
      publishedTime: article.date,
      authors: ['MEA Energy'],
      tags: article.tags,
      images: [
        {
          url: article.heroImage,
          width: 1200,
          height: 630,
          alt: article.title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: article.title,
      description: article.subtitle,
      images: [article.heroImage],
    },
  };
}

export default async function NewsDetail({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = articles[slug];

  if (!article) {
    notFound();
  }

  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'NewsArticle',
    headline: article.title,
    description: article.subtitle,
    image: article.heroImage,
    datePublished: article.date,
    author: {
      '@type': 'Organization',
      name: 'MEA Energy',
      url: 'https://mea-energy.com',
    },
    publisher: {
      '@type': 'Organization',
      name: 'MEA Energy',
      url: 'https://mea-energy.com',
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `https://mea-energy.com/news-media/${slug}`,
    },
    keywords: article.tags.join(', '),
  };

  return (
    <div className="pt-28 pb-24 bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      {/* Article Header */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 pt-8 sm:pt-12 mb-12">
        <Link href="/news-media" className="inline-flex items-center gap-2 text-[#2E6B4F] hover:text-[#23533D] font-medium mb-8 transition-colors">
          <ArrowLeft className="w-4 h-4" />
          Back to News &amp; Media
        </Link>

        <div className="flex flex-wrap items-center gap-3 sm:gap-4 mb-6">
          <span className="px-4 py-1.5 rounded-full bg-[#2E6B4F]/10 text-[#2E6B4F] text-sm font-medium">{article.category}</span>
          <div className="flex items-center gap-3 sm:gap-4 text-zinc-500 text-sm">
            <span className="flex items-center gap-1.5"><Calendar className="w-4 h-4" /> {article.date}</span>
            <span className="flex items-center gap-1.5"><Clock className="w-4 h-4" /> {article.readTime}</span>
          </div>
        </div>

        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light text-zinc-900 leading-tight mb-8">
          {article.title}
        </h1>

        <p className="text-xl text-zinc-600 leading-relaxed font-light">
          {article.subtitle}
        </p>
      </div>

      {/* Hero Image */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 mb-16">
        <div className="rounded-2xl sm:rounded-[2.5rem] overflow-hidden aspect-video sm:aspect-21/9 relative w-full">
          <Image
            src={article.heroImage}
            alt={article.title}
            fill
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      {/* Article Content & Sidebar */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col lg:flex-row gap-12 sm:gap-16">
        {/* Main Content */}
        <div className="lg:w-2/3">
          <div className="prose prose-lg max-w-none text-zinc-700 space-y-8">
            {article.content.map((block, index) => {
              if (block.type === 'paragraph') {
                return (
                  <p key={index} className="text-lg leading-relaxed" dangerouslySetInnerHTML={{ __html: block.text || '' }} />
                );
              }
              if (block.type === 'heading') {
                return (
                  <h2 key={index} className="text-3xl font-light text-zinc-900 mt-12 mb-6">{block.text}</h2>
                );
              }
              if (block.type === 'blockquote') {
                return (
                  <blockquote key={index} className="border-l-4 border-[#2E6B4F] pl-6 py-6 my-10 bg-zinc-50 rounded-r-2xl italic text-xl text-zinc-800 font-light">
                    {block.text}
                    {block.footer && (
                      <footer className="text-base font-medium text-zinc-500 mt-4 not-italic">{block.footer}</footer>
                    )}
                  </blockquote>
                );
              }
              if (block.type === 'list') {
                return (
                  <ul key={index} className="list-disc pl-6 space-y-3 text-lg text-zinc-700 marker:text-[#2E6B4F]">
                    {block.items?.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                );
              }
              return null;
            })}
          </div>

          {/* Tags & Share */}
          <div className="mt-16 pt-8 border-t border-zinc-200 flex flex-col sm:flex-row justify-between items-center gap-6">
            <div className="flex flex-wrap gap-3">
              {article.tags.map((tag) => (
                <span key={tag} className="px-4 py-2 rounded-full bg-zinc-100 text-zinc-600 text-sm font-medium hover:bg-zinc-200 cursor-pointer transition-colors">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="lg:w-1/3">
          <div className="sticky top-32">
            {/* Share Widget */}
            <div className="bg-zinc-50 rounded-4xl p-8 mb-8 border border-zinc-100">
              <h3 className="text-lg font-medium text-zinc-900 mb-6 flex items-center gap-2">
                <Share2 className="w-5 h-5 text-[#2E6B4F]" />
                Share this article
              </h3>
              <div className="flex gap-4">
                <button className="w-12 h-12 rounded-full bg-white border border-zinc-200 flex items-center justify-center text-zinc-600 hover:text-[#2E6B4F] hover:border-[#2E6B4F] transition-all hover:shadow-md">
                  <LinkedinIcon className="w-5 h-5" />
                </button>
                <button className="w-12 h-12 rounded-full bg-white border border-zinc-200 flex items-center justify-center text-zinc-600 hover:text-[#2E6B4F] hover:border-[#2E6B4F] transition-all hover:shadow-md">
                  <TwitterIcon className="w-5 h-5" />
                </button>
                <button className="w-12 h-12 rounded-full bg-white border border-zinc-200 flex items-center justify-center text-zinc-600 hover:text-[#2E6B4F] hover:border-[#2E6B4F] transition-all hover:shadow-md">
                  <FacebookIcon className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Related Articles */}
            <div className="bg-[#2E6B4F] rounded-4xl p-8 text-white">
              <h3 className="text-xl font-light mb-6">Related <span className="font-medium text-white">News</span></h3>

              <div className="space-y-6">
                {relatedArticles.map((related, index) => (
                  <div key={related.slug}>
                    <Link href={`/news-media/${related.slug}`} className="group block">
                      <span className="text-white/80 text-xs font-medium uppercase tracking-wider mb-2 block">{related.category}</span>
                      <h4 className="text-lg font-medium text-white/90 group-hover:text-white leading-snug mb-2 transition-colors">
                        {related.title}
                      </h4>
                      <span className="text-white/50 text-sm flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5" /> {related.date}
                      </span>
                    </Link>
                    {index < relatedArticles.length - 1 && (
                      <div className="h-px w-full bg-white/10 mt-6"></div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
