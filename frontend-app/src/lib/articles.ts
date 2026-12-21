// Newsletter articles shown on topic pages (Shawn 12-21). Copied from vtv-assessment content/articles/*.json;
// the articles themselves live at assessment.valuetovictory.com/newsletter/<slug>.
import { VTV } from './vtv-links';

export const ARTICLES_URL = `${VTV.assessment}/newsletter`;
export type Article = { title: string; description: string; kicker: string; minutes: number };
export const ARTICLES: Record<string, Article> = {
  "what-does-a-life-coach-do": {
    "title": "What Does a Life Coach Do? Cost, Benefits, How to Choose",
    "description": "What does a life coach do? What a session looks like, what it costs, coach vs therapist, and how to choose one. Plus a free 5-minute check first.",
    "kicker": "Coaching · Life Direction",
    "minutes": 15
  },
  "personal-growth-plan": {
    "title": "How to Make a Personal Development Plan (With Examples)",
    "description": "Build a personal development plan in one page: five areas of life, SMART goals, real examples and a 90-day review. Start with a free 5-minute assessment.",
    "kicker": "Growth · Goals",
    "minutes": 15
  },
  "disc-vs-enneagram-vs-myers-briggs": {
    "title": "DISC vs Enneagram vs Myers-Briggs: Which Free Test?",
    "description": "Free personality test guide: DISC vs Enneagram vs Myers-Briggs, what each measures, which fits work or couples, and the free 5-minute step after.",
    "kicker": "Personality · Self-Knowledge",
    "minutes": 16
  },
  "running-from-miracles-christian-book": {
    "title": "Running From Miracles: A True Christian Story of Coming Home",
    "description": "A Christian book about coming home: Running From Miracles is Shawn E. Decker's true story of running from God and finding his way back. Free ebook.",
    "kicker": "Faith · Books",
    "minutes": 15
  },
  "the-miracle-of-christmas": {
    "title": "The Miracle of Christmas: What It Means and Why It Matters",
    "description": "The miracle of Christmas is God with us. Read the Christmas story in the Bible, what Immanuel means, a 5-day devotional and simple family traditions.",
    "kicker": "Christmas · Faith",
    "minutes": 17
  },
  "do-miracles-still-happen-today": {
    "title": "Do Miracles Still Happen Today? An Honest Look",
    "description": "Do miracles still happen today? An honest look at what a miracle is, what the Bible says, unanswered prayer, and how to notice God at work in everyday life.",
    "kicker": "Christmas · Faith",
    "minutes": 17
  },
  "how-to-use-ai-for-small-business": {
    "title": "AI for Small Business: How to Use It This Week",
    "description": "AI for small business in plain English: where it helps, where it doesn't, copy-paste prompts, a first-week plan and what never to paste in. Free kit inside.",
    "kicker": "AI · Small Business",
    "minutes": 15
  },
  "real-estate-agent-time-management": {
    "title": "Time Management for Real Estate Agents: A Weekly Plan",
    "description": "Time management for real estate agents: a weekly time-blocking plan that protects prospecting and follow-up, tames admin and gives your evenings back.",
    "kicker": "Real Estate · Time",
    "minutes": 15
  },
  "home-inspection-checklist-investors": {
    "title": "Home Inspection Checklist for Real Estate Investors",
    "description": "A home inspection checklist for investors: what inspectors look for, red flags, when to call a specialist and how to negotiate. Free cheat sheet inside.",
    "kicker": "Real Estate · Investing",
    "minutes": 16
  }
};

export const PAGE_ARTICLES: Record<string, string[]> = {
  coaching: ['what-does-a-life-coach-do', 'personal-growth-plan', 'disc-vs-enneagram-vs-myers-briggs'],
  books: ['running-from-miracles-christian-book', 'the-miracle-of-christmas', 'do-miracles-still-happen-today'],
  business: ['how-to-use-ai-for-small-business', 'real-estate-agent-time-management', 'home-inspection-checklist-investors'],
};

export const articleLink = (slug: string, page: string) =>
  `${ARTICLES_URL}${slug ? "/" + slug : ""}?utm_source=valuetovictory&utm_medium=web&utm_campaign=articles&utm_content=${page}`;
