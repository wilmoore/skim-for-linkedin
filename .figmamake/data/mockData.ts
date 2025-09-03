export interface LinkedInPost {
  id: string;
  author: {
    name: string;
    title: string;
    avatar: string;
  };
  content: string;
  timestamp: string;
  tags: string[];
  notes: string;
  linkedinUrl: string;
}

export const mockPosts: LinkedInPost[] = [
  {
    id: '1',
    author: {
      name: 'Sarah Chen',
      title: 'Product Manager at Google',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b9dd4c7b?w=40&h=40&fit=crop&crop=face'
    },
    content: 'Just launched our new AI-powered search feature! The user engagement has been incredible - 40% increase in retention within the first week. Here\'s what we learned during the development process...',
    timestamp: '2h',
    tags: ['AI', 'Product', 'Google'],
    notes: 'Great insights on AI implementation. Should follow up on their metrics approach.',
    linkedinUrl: 'https://linkedin.com/posts/sarahchen-pm-123'
  },
  {
    id: '2',
    author: {
      name: 'Marcus Rodriguez',
      title: 'Senior Software Engineer at Meta',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop&crop=face'
    },
    content: 'Working on React performance optimization has taught me that the smallest changes can have the biggest impact. Yesterday, I reduced our bundle size by 30% with just a few strategic code splits...',
    timestamp: '4h',
    tags: ['React', 'Performance', 'Engineering'],
    notes: 'Excellent React performance tips. Bookmark for team training.',
    linkedinUrl: 'https://linkedin.com/posts/marcus-rodriguez-dev'
  },
  {
    id: '3',
    author: {
      name: 'Dr. Emily Watson',
      title: 'Head of Design at Stripe',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=40&h=40&fit=crop&crop=face'
    },
    content: 'Design systems aren\'t just about consistency - they\'re about enabling teams to move faster while maintaining quality. After 2 years building Stripe\'s design system, here are the 5 principles that made the biggest difference...',
    timestamp: '1d',
    tags: ['Design Systems', 'UX', 'Stripe'],
    notes: 'Comprehensive design system insights. Share with design team.',
    linkedinUrl: 'https://linkedin.com/posts/emily-watson-design'
  },
  {
    id: '4',
    author: {
      name: 'James Kim',
      title: 'Founder & CEO at TechFlow',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face'
    },
    content: 'Building a startup is 10% inspiration and 90% persistence. We just closed our Series A after 18 months of grinding. Here are the 3 mistakes I wish I could tell my past self to avoid...',
    timestamp: '2d',
    tags: ['Startup', 'Funding', 'Leadership'],
    notes: 'Valuable startup lessons. Could be relevant for future ventures.',
    linkedinUrl: 'https://linkedin.com/posts/james-kim-ceo'
  },
  {
    id: '5',
    author: {
      name: 'Lisa Chang',
      title: 'VP of Engineering at Spotify',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=40&h=40&fit=crop&crop=face'
    },
    content: 'Scaling engineering teams from 50 to 500 engineers taught me that culture scales differently than code. The practices that worked at 50 people completely broke at 200. Here\'s how we rebuilt our engineering culture...',
    timestamp: '3d',
    tags: ['Engineering Management', 'Scale', 'Culture'],
    notes: 'Important scaling insights. Relevant for our upcoming team expansion.',
    linkedinUrl: 'https://linkedin.com/posts/lisa-chang-spotify'
  }
];