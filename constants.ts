
import { Milestone, SuccessStory, ForumPost } from './types';

export const INITIAL_MILESTONES: Milestone[] = [
  { id: '1', title: 'First 24 Hours', days: 1, achieved: false },
  { id: '2', title: 'Commitment Week', days: 7, achieved: false },
  { id: '3', title: 'Focus Fortnight', days: 14, achieved: false },
  { id: '4', title: 'New Foundation', days: 30, achieved: false },
  { id: '5', title: 'Transformation Phase', days: 90, achieved: false },
  { id: '6', title: 'One Full Year', days: 365, achieved: false },
];

export const MOCK_STORIES: SuccessStory[] = [
  {
    id: 's1',
    author: 'Anonymous Traveler',
    content: "I started this journey thinking I couldn't last a day. Today marks day 45. The biggest thing was learning that an urge is just a wave—it peaks and then it recedes.",
    tags: ['Mindfulness', 'Persistence'],
    date: '2024-05-10'
  },
  {
    id: 's2',
    author: 'PathSeeker_22',
    content: "The community here saved me. When I felt like relapsing, I just logged on and read others' progress. You're never alone.",
    tags: ['Community', 'Support'],
    date: '2024-05-12'
  }
];

export const MOCK_FORUM_POSTS: ForumPost[] = [
  {
    id: 'p1',
    author: 'SteadyHand',
    title: 'How do you handle weekend triggers?',
    content: "I find myself struggling on Friday nights when I don't have work routines to distract me. What do you guys do?",
    timestamp: '2 hours ago',
    commentsCount: 12
  },
  {
    id: 'p2',
    author: 'HealingSoul',
    title: 'Small win: 3 days clean!',
    content: "It sounds small but for me it's a huge step. Celebrating with a long walk and a good book tonight.",
    timestamp: '5 hours ago',
    commentsCount: 8
  }
];

export const DIVERSION_TASKS = [
  'Drink a tall glass of cold water',
  'Do 20 jumping jacks right now',
  'Step outside and breathe 5 deep breaths',
  'Name 5 things you see, 4 you feel, 3 you hear',
  'Listen to your favorite upbeat song',
  'Write down 3 things you are grateful for',
  'Text a friend just to say hi'
];
