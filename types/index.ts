// Type definitions for the Insights Knowledge Hub

export type ArticleCategory =
    | 'AI & Automation'
    | 'Enterprise Integration'
    | 'ROI & Analytics'
    | 'Industry Spotlights'
    | 'Technical Guides';

export interface Author {
    name: string;
    role: string;
    avatar: string;
    bio: string;
}

export interface Article {
    id: string;
    slug: string;
    title: string;
    excerpt: string;
    content: string; // Markdown
    coverImage: string;
    category: ArticleCategory;
    author: Author;
    publishedAt: string; // ISO date
    readTime: number; // minutes
    tags: string[];
    featured: boolean;
    keyTakeaways: string[];
}

export interface Whitepaper {
    id: string;
    title: string;
    description: string;
    coverImage: string;
    fileUrl: string;
    locked: boolean;
    category: string;
    pageCount: number;
}

export interface Event {
    id: string;
    title: string;
    description: string;
    date: string; // ISO date
    time: string;
    type: 'demo' | 'webinar' | 'roundtable';
    registrationUrl: string;
    speaker?: string;
}
