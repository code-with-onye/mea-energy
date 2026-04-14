export const contactHero = {
  label: 'Contact Us',
  heading: "Let's start a",
  headingBold: 'conversation.',
  description:
    'Whether you have a question about our services, want to explore a partnership, or need support, our team is ready to help.',
  backgroundImage:
    'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=2000',
};

export const contactInfoCards = [
  {
    iconName: 'MapPin' as const,
    title: 'Headquarters',
    line1: 'MEA Energy Headquarters',
    line2: 'West Africa',
  },
  {
    iconName: 'Mail' as const,
    title: 'Email Us',
    line1: 'info@mea-energy.com',
    line2: 'support@mea-energy.com',
  },
  {
    iconName: 'Phone' as const,
    title: 'Call Us',
    line1: '+234 (0) 123 456 7890',
    line2: 'Mon-Fri, 8am - 5pm (WAT)',
  },
];

export const subjectOptions = [
  { value: '', label: 'Select a topic...' },
  { value: 'partnership', label: 'Partnership Opportunities' },
  { value: 'sales', label: 'Sales & Trading' },
  { value: 'support', label: 'General Support' },
  { value: 'other', label: 'Other' },
];
