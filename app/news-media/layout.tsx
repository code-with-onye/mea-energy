import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'News & Media — Latest Updates',
  description:
    'Stay up to date with MEA Energy\'s latest news, press releases, industry insights, and announcements. Discover our projects, strategic alliances, and sustainability initiatives across Africa.',
  keywords: [
    'MEA Energy news',
    'oil gas Africa news',
    'energy industry updates Nigeria',
    'MEA Energy press release',
    'West Africa energy news',
  ],
  alternates: {
    canonical: '/news-media',
  },
  openGraph: {
    title: 'MEA Energy News & Media — Latest Insights & Announcements',
    description:
      'Stay up to date with MEA Energy\'s latest projects, strategic alliances, and industry insights as we power the future of Africa.',
    url: '/news-media',
  },
};

export default function NewsMediaLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
