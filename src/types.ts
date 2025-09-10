export type GithubRelease = {
  id: number;
  tag_name: string;
  name: string | null;
  body: string | null;
  html_url: string;
  published_at: string;
  draft: boolean;
  prerelease: boolean;
};

export type ReleaseParsed = {
  id: number;
  tag: string;
  name: string | null;
  url: string;
  publishedAt: string;
  categories: {
    features: string[];
    enhancements: string[];
    bugFixes: string[];
    breakingChanges: string[];
    notes: string[];
    others: string[];
  };
};

