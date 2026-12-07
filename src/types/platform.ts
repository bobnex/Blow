export type ConfessionCategory =
  | "Love and Relationships"
  | "Friendship"
  | "School and Campus"
  | "Family"
  | "Personal Experiences"
  | "Regrets"
  | "Secrets"
  | "Funny Confessions"
  | "Opinions"
  | "Random Thoughts";

export const CONFESSION_CATEGORIES: ConfessionCategory[] = [
  "Love and Relationships",
  "Friendship",
  "School and Campus",
  "Family",
  "Personal Experiences",
  "Regrets",
  "Secrets",
  "Funny Confessions",
  "Opinions",
  "Random Thoughts",
];

export type AbstractSymbolType =
  | "eclipse"
  | "prism"
  | "origami"
  | "orbit"
  | "lantern"
  | "cipher";

export type ReactionType = "like" | "love" | "relatable" | "surprised";

export interface ProfileTheme {
  accentHex: string;
  surfaceStyle: "obsidian" | "velvet" | "aurora" | "paper";
  darkMode: boolean;
}

export interface UserProfile {
  uid: string;
  username: string;
  displayName: string;
  bio: string;
  welcomeMessage: string;
  abstractIdentity: AbstractSymbolType;
  profileTheme: ProfileTheme;
  role: "user" | "admin";
  accountStatus: "active" | "suspended" | "banned";
  streakDays: number;
  lastActiveDate?: string;
  createdAt: number;
}

export interface Confession {
  confessionId: string;
  authorUid: string;
  anonymousLabel: string;
  content: string;
  category: ConfessionCategory;
  contentWarning?: string;
  visibility: "public" | "private";
  createdAt: number;
  moderationStatus: "approved" | "pending" | "removed" | "featured";
  reactionCount: number;
  commentCount: number;
  isDailyAnswer?: boolean;
  questionId?: string;
}

export interface AnonymousMessage {
  messageId: string;
  recipientUid: string;
  senderLabel: string;
  messageContent: string;
  createdAt: number;
  readStatus: boolean;
  archived: boolean;
  publicReply?: string;
  reaction?: ReactionType | null;
  moderationStatus: "approved" | "pending" | "removed";
}

export interface CommentItem {
  commentId: string;
  confessionId: string;
  authorUid: string;
  anonymousLabel: string;
  content: string;
  parentCommentId?: string | null;
  createdAt: number;
  moderationStatus: "approved" | "pending" | "removed";
}

export interface ReportItem {
  reportId: string;
  contentId: string;
  contentType: "confession" | "comment" | "message";
  reason: string;
  details?: string;
  status: "pending" | "resolved" | "dismissed";
  createdAt: number;
}

export interface NotificationItem {
  notificationId: string;
  userUid: string;
  type:
    | "anonymous_message"
    | "reaction"
    | "comment"
    | "reply"
    | "featured"
    | "daily_question";
  referenceId: string;
  summary: string;
  createdAt: number;
  readStatus: boolean;
}

export interface DailyQuestion {
  questionId: string;
  questionText: string;
  activeDate: string;
  status: "active" | "archived";
}
