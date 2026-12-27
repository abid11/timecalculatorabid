export interface ArticleSection {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
  example?: {
    title: string;
    lines: string[];
    result: string;
  };
  table?: {
    headers: string[];
    rows: string[][];
  };
}

export interface BlogArticle {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  category: string;
  readTime: string;
  publishedDate: string;
  excerpt: string;
  recommendedMode: 'duration' | 'add-subtract' | 'timesheet' | 'converter';
  ctaLabel: string;
  sections: ArticleSection[];
  relatedSlugs: string[];
}
