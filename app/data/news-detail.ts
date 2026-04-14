export interface ArticleData {
  slug: string;
  category: string;
  date: string;
  readTime: string;
  title: string;
  subtitle: string;
  heroImage: string;
  content: {
    type: 'paragraph' | 'heading' | 'blockquote' | 'list';
    text?: string;
    footer?: string;
    items?: string[];
  }[];
  tags: string[];
}

export const articles: Record<string, ArticleData> = {
  'mea-energy-expands-storage': {
    slug: 'mea-energy-expands-storage',
    category: 'Press Release',
    date: 'February 03, 2026',
    readTime: '5 min read',
    title: 'MEA Energy Expands Oil & Gas Storage Infrastructure in West Africa',
    subtitle:
      'In a major move to bolster regional energy security, MEA Energy has announced the completion of its state-of-the-art storage facility, significantly increasing capacity and operational efficiency across the supply chain.',
    heroImage:
      'https://images.unsplash.com/photo-1556761175-4b46a572b786?auto=format&fit=crop&q=80&w=2000',
    content: [
      {
        type: 'paragraph',
        text: '<strong>LAGOS, NIGERIA</strong> — MEA Energy today announced the successful commissioning of its newly expanded oil and gas storage terminal. This strategic infrastructure development represents a significant milestone in the company\'s commitment to enhancing energy security and supply chain resilience across West Africa.',
      },
      {
        type: 'heading',
        text: 'Strategic Importance of the Expansion',
      },
      {
        type: 'paragraph',
        text: 'The new facility, which adds over 500,000 cubic meters of storage capacity, is designed to meet the growing regional demand for refined petroleum products. By increasing local storage capabilities, MEA Energy aims to buffer against global supply chain disruptions and price volatilities.',
      },
      {
        type: 'blockquote',
        text: '"This expansion is not just about increasing our capacity; it\'s about reinforcing our promise to be a reliable global energy partner. We are building the infrastructure necessary to support the economic growth of the region."',
        footer: '— CEO, MEA Energy',
      },
      {
        type: 'heading',
        text: 'Technological Advancements',
      },
      {
        type: 'paragraph',
        text: 'The terminal incorporates state-of-the-art automation and safety systems. Key features include:',
      },
      {
        type: 'list',
        items: [
          'Advanced leak detection and environmental monitoring systems.',
          'Automated inventory management for real-time tracking and distribution efficiency.',
          'Enhanced vapor recovery units to minimize environmental impact and reduce emissions.',
        ],
      },
      {
        type: 'heading',
        text: 'Looking Ahead',
      },
      {
        type: 'paragraph',
        text: 'With this project completed ahead of schedule, MEA Energy is already looking toward its next phase of infrastructure investments, focusing on renewable energy integration and sustainable logistics solutions.',
      },
    ],
    tags: ['Infrastructure', 'West Africa', 'Expansion'],
  },
  'strategic-alliances-announced': {
    slug: 'strategic-alliances-announced',
    category: 'Press Release',
    date: 'January 27, 2026',
    readTime: '4 min read',
    title: 'Facilitating the Energy Transition: New Strategic Alliances Announced',
    subtitle:
      'MEA Energy has signed a landmark agreement with global partners to accelerate the deployment of sustainable energy solutions across the African continent.',
    heroImage:
      'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=80&w=2000',
    content: [
      {
        type: 'paragraph',
        text: '<strong>LAGOS, NIGERIA</strong> — MEA Energy has officially announced a series of new strategic alliances with leading global energy companies. These partnerships are designed to accelerate the deployment of sustainable energy solutions and drive the energy transition across the African continent.',
      },
      {
        type: 'heading',
        text: 'Building Stronger Partnerships',
      },
      {
        type: 'paragraph',
        text: 'The new alliances span across multiple segments of the energy value chain, from upstream exploration to downstream distribution. By combining local expertise with global resources, these partnerships will unlock new opportunities for growth and innovation.',
      },
      {
        type: 'blockquote',
        text: '"These strategic alliances represent a new chapter in our growth story. Together with our partners, we will drive meaningful change in how energy is produced, distributed, and consumed across Africa."',
        footer: '— CEO, MEA Energy',
      },
      {
        type: 'heading',
        text: 'Impact on the Region',
      },
      {
        type: 'paragraph',
        text: 'The alliances are expected to create thousands of new jobs, improve energy access for millions of people, and significantly reduce the carbon footprint of energy operations in the region. MEA Energy remains committed to leading this transformation responsibly.',
      },
    ],
    tags: ['Partnerships', 'Energy Transition', 'Growth'],
  },
  'supply-chain-excellence-award': {
    slug: 'supply-chain-excellence-award',
    category: 'Awards',
    date: 'December 15, 2025',
    readTime: '3 min read',
    title: 'MEA Energy Recognized for Excellence in Supply Chain Management',
    subtitle:
      'Our logistics and supply chain division has been awarded for its outstanding reliability and efficiency in delivering critical energy resources.',
    heroImage:
      'https://images.unsplash.com/photo-1586528116311-ad8ed7c5084b?auto=format&fit=crop&q=80&w=2000',
    content: [
      {
        type: 'paragraph',
        text: '<strong>LAGOS, NIGERIA</strong> — MEA Energy\'s supply chain division has been recognized with the prestigious Regional Excellence in Logistics Award. This recognition highlights the company\'s unwavering commitment to operational efficiency, reliability, and customer satisfaction.',
      },
      {
        type: 'heading',
        text: 'A Testament to Our Team',
      },
      {
        type: 'paragraph',
        text: 'The award acknowledges the hard work and dedication of our logistics professionals who manage complex supply chains across multiple countries and challenging terrain. Their expertise ensures that critical energy resources reach communities and industries on time.',
      },
      {
        type: 'heading',
        text: 'Continuous Improvement',
      },
      {
        type: 'paragraph',
        text: 'MEA Energy continues to invest in technology and process improvements to further enhance our supply chain capabilities. From automated inventory systems to advanced route optimization, we are building the logistics infrastructure of the future.',
      },
    ],
    tags: ['Awards', 'Logistics', 'Excellence'],
  },
  'community-outreach-engineers': {
    slug: 'community-outreach-engineers',
    category: 'Sustainability',
    date: 'November 08, 2025',
    readTime: '4 min read',
    title: 'Community Outreach: Empowering the Next Generation of Engineers',
    subtitle:
      'As part of our commitment to local communities, MEA Energy has launched a new scholarship program for aspiring engineering students in West Africa.',
    heroImage:
      'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=2000',
    content: [
      {
        type: 'paragraph',
        text: '<strong>LAGOS, NIGERIA</strong> — MEA Energy is proud to announce the launch of its flagship scholarship program aimed at empowering the next generation of engineers in West Africa. The program will provide full scholarships to 50 students annually, covering tuition, materials, and mentorship opportunities.',
      },
      {
        type: 'heading',
        text: 'Investing in the Future',
      },
      {
        type: 'paragraph',
        text: 'The scholarship program is part of MEA Energy\'s broader commitment to sustainable development and community empowerment. By investing in education, the company aims to build a pipeline of talented professionals who will drive innovation in the energy sector.',
      },
      {
        type: 'blockquote',
        text: '"Education is the most powerful tool we have to shape the future of our industry. We are committed to ensuring that talented young people have the opportunity to reach their full potential."',
        footer: '— Head of Community Relations, MEA Energy',
      },
      {
        type: 'heading',
        text: 'Program Details',
      },
      {
        type: 'paragraph',
        text: 'The program is open to students from Nigeria, Ghana, Senegal, and other West African nations. Applications are reviewed on a merit basis, with preference given to students from underserved communities. Selected students will also receive internship placements at MEA Energy facilities.',
      },
    ],
    tags: ['Sustainability', 'Education', 'Community'],
  },
};

export const relatedArticles = [
  {
    slug: 'supply-chain-excellence-award',
    category: 'Awards',
    title: 'MEA Energy Recognized for Excellence in Supply Chain Management',
    date: 'December 15, 2025',
  },
  {
    slug: 'community-outreach-engineers',
    category: 'Sustainability',
    title: 'Community Outreach: Empowering the Next Generation of Engineers',
    date: 'November 08, 2025',
  },
];

export function getAllSlugs(): string[] {
  return Object.keys(articles);
}
