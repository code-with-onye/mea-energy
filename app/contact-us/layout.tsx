import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Contact Us — Get in Touch',
  description:
    'Contact MEA Energy for partnership opportunities, sales inquiries, or general support. Reach our team in West Africa via email, phone, or our online contact form.',
  keywords: [
    'contact MEA Energy',
    'energy company Nigeria contact',
    'oil and gas partnership',
    'MEA Energy email',
    'energy inquiry West Africa',
  ],
  alternates: {
    canonical: '/contact-us',
  },
  openGraph: {
    title: 'Contact MEA Energy — Start a Conversation',
    description:
      'Whether you have a question about our services, want to explore a partnership, or need support, our team is ready to help.',
    url: '/contact-us',
  },
};

export default function ContactUsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
