import {
  pgTable,
  uuid,
  text,
  timestamp,
  jsonb,
  boolean,
  integer,
  index,
} from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";

export const knowledgeBase = pgTable(
  "knowledge_base",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    title: text("title").notNull(),
    category: text("category").notNull(), // 'bio' | 'project' | 'experience' | 'education' | 'skill'
    content: text("content").notNull(),
    metadata: jsonb("metadata").default(sql`'{}'::jsonb`),
    createdAt: timestamp("created_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
  },
  (table) => [
    index("knowledge_base_fts_idx").using(
      "gin",
      sql`to_tsvector('english', ${table.title} || ' ' || ${table.content})`
    ),
  ]
);

export const projects = pgTable("projects", {
  id: text("id").primaryKey(),
  slug: text("slug").notNull().unique(),
  title: text("title").notNull(),
  category: text("category").notNull(),
  year: text("year").notNull(),
  description: text("description").notNull(),
  techStack: jsonb("tech_stack").$type<string[]>().notNull().default(sql`'[]'::jsonb`),
  githubUrl: text("github_url"),
  demoUrl: text("demo_url"),
  orderIndex: integer("order_index").notNull().default(0),
  isFeatured: boolean("is_featured").notNull().default(false),
  isPublished: boolean("is_published").notNull().default(true),
  architectureSummary: text("architecture_summary"),
  createdAt: timestamp("created_at", { withTimezone: true })
    .defaultNow()
    .notNull(),
});

export const experiences = pgTable("experiences", {
  id: text("id").primaryKey(),
  role: text("role").notNull(),
  company: text("company").notNull(),
  location: text("location"),
  period: text("period").notNull(),
  type: text("type").notNull(), // 'work' | 'education' | 'organization'
  descriptionBullets: jsonb("description_bullets").$type<string[]>().notNull().default(sql`'[]'::jsonb`),
  summary: text("summary"),
  credentialUrl: text("credential_url"),
  createdAt: timestamp("created_at", { withTimezone: true })
    .defaultNow()
    .notNull(),
});

export type KnowledgeBaseItem = typeof knowledgeBase.$inferSelect;
export type NewKnowledgeBaseItem = typeof knowledgeBase.$inferInsert;
export type ProjectItem = typeof projects.$inferSelect;
export type NewProjectItem = typeof projects.$inferInsert;
export type ExperienceItem = typeof experiences.$inferSelect;
export type NewExperienceItem = typeof experiences.$inferInsert;
