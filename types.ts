
export interface UserStats {
  currentStreak: number;
  longestStreak: number;
  totalDays: number;
  startDate: string;
  milestones: Milestone[];
}

export interface Milestone {
  id: string;
  title: string;
  days: number;
  achieved: boolean;
  dateReached?: string;
}

export interface SuccessStory {
  id: string;
  author: string;
  content: string;
  tags: string[];
  date: string;
}

export interface ForumPost {
  id: string;
  author: string;
  title: string;
  content: string;
  timestamp: string;
  commentsCount: number;
}

export type View = 'dashboard' | 'calendar' | 'resources' | 'community' | 'emergency' | 'specs';
