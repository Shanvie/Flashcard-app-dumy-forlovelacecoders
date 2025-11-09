import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, boolean, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// PARADISEC Collection Item (Flashcard data from API)
export const flashcardItemSchema = z.object({
  id: z.string(),
  fullIdentifier: z.string(),
  title: z.string(),
  description: z.string().optional(),
  language: z.string().optional(),
  collector: z.string().optional(),
  contentLanguages: z.array(z.string()).optional(),
  subjectLanguages: z.array(z.string()).optional(),
  region: z.string().optional(),
  metadata: z.record(z.any()).optional(),
  audioFiles: z.array(z.object({
    url: z.string(),
    filename: z.string(),
    mimeType: z.string().optional(),
  })).optional(),
  frontText: z.string(), // Derived from title or content
  backText: z.string(), // Derived from description or translation
});

export type FlashcardItem = z.infer<typeof flashcardItemSchema>;

// User Progress tracking
export const userProgressSchema = z.object({
  studiedCards: z.array(z.string()), // Array of card IDs
  starredCards: z.array(z.string()), // Array of favorited card IDs
  cardStats: z.record(z.object({
    timesStudied: z.number(),
    lastStudied: z.string(), // ISO date string
    confidence: z.number(), // 0-5 scale
  })),
  totalCardsStudied: z.number(),
  studyStreak: z.number(),
  lastStudyDate: z.string().optional(),
});

export type UserProgress = z.infer<typeof userProgressSchema>;

// Study Session
export const studySessionSchema = z.object({
  mode: z.enum(['browse', 'quiz', 'practice']),
  currentIndex: z.number(),
  cardsInSession: z.array(z.string()), // Array of card IDs
  startedAt: z.string(),
  cardsCompleted: z.number(),
});

export type StudySession = z.infer<typeof studySessionSchema>;

// Filter options
export const filterOptionsSchema = z.object({
  searchQuery: z.string().optional(),
  languages: z.array(z.string()).optional(),
  regions: z.array(z.string()).optional(),
  onlyStarred: z.boolean().optional(),
  sortBy: z.enum(['recent', 'alphabetical', 'random']).optional(),
});

export type FilterOptions = z.infer<typeof filterOptionsSchema>;

// Collection metadata
export const collectionMetadataSchema = z.object({
  collectionId: z.string(),
  title: z.string(),
  description: z.string().optional(),
  collectorName: z.string().optional(),
  totalItems: z.number(),
  lastFetched: z.string(),
});

export type CollectionMetadata = z.infer<typeof collectionMetadataSchema>;

// User table (keeping existing structure)
export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
