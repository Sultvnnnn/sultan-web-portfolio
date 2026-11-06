import { NextRequest } from "next/server";
import { createOpenAI } from "@ai-sdk/openai";
import { streamText } from "ai";
import { z } from "zod";
import { db } from "@/lib/db";
import { knowledgeBase } from "@/lib/db/schema";
import { sql, desc } from "drizzle-orm";
import { buildSystemPrompt } from "@/lib/ai/prompts";

export const maxDuration = 30;

const messagePartSchema = z.object({
  type: z.string(),
  text: z.string().optional(),
});

const chatMessageSchema = z.object({
  role: z.enum(["user", "assistant", "system"]),
  content: z.string().optional(),
  parts: z.array(messagePartSchema).optional(),
});

const chatRequestSchema = z.object({
  messages: z.array(chatMessageSchema),
});

function sanitizeQuery(query: string): string {
  return query
    .replace(/[^\p{L}\p{N}\s]/gu, " ")
    .trim()
    .slice(0, 200);
}

function extractMessageContent(msg: z.infer<typeof chatMessageSchema>): string {
  if (typeof msg.content === "string" && msg.content.length > 0) {
    return msg.content;
  }
  if (Array.isArray(msg.parts)) {
    return msg.parts
      .filter((p) => p.type === "text" && typeof p.text === "string")
      .map((p) => p.text)
      .join("\n");
  }
  return "";
}

export async function POST(req: NextRequest) {
  try {
    const rawBody = await req.json();
    const parseResult = chatRequestSchema.safeParse(rawBody);

    if (!parseResult.success) {
      return new Response(JSON.stringify({ error: "Invalid request payload format." }), {
        status: 400,
        headers: { "Content-Type": "application/json" },
      });
    }

    const messages = parseResult.data.messages.map((m) => ({
      role: m.role,
      content: extractMessageContent(m),
    }));

    const userMessages = messages.filter((m) => m.role === "user");
    const lastUserQuery = userMessages[userMessages.length - 1]?.content || "";
    const sanitizedQuery = sanitizeQuery(lastUserQuery);

    let retrievedChunks: Array<{
      id: string;
      title: string;
      category: string;
      content: string;
    }> = [];

    if (sanitizedQuery) {
      try {
        retrievedChunks = await db
          .select({
            id: knowledgeBase.id,
            title: knowledgeBase.title,
            category: knowledgeBase.category,
            content: knowledgeBase.content,
          })
          .from(knowledgeBase)
          .where(
            sql`to_tsvector('english', ${knowledgeBase.title} || ' ' || ${knowledgeBase.content}) @@ websearch_to_tsquery('english', ${sanitizedQuery})`
          )
          .orderBy(
            desc(
              sql`ts_rank(to_tsvector('english', ${knowledgeBase.title} || ' ' || ${knowledgeBase.content}), websearch_to_tsquery('english', ${sanitizedQuery}))`
            )
          )
          .limit(4);
      } catch (err) {
        console.error("Database FTS retrieval error:", err);
      }
    }

    // Sensible fallback if no FTS match was found: return general bio and featured highlights
    if (retrievedChunks.length === 0) {
      try {
        retrievedChunks = await db
          .select({
            id: knowledgeBase.id,
            title: knowledgeBase.title,
            category: knowledgeBase.category,
            content: knowledgeBase.content,
          })
          .from(knowledgeBase)
          .where(sql`${knowledgeBase.category} IN ('bio', 'project', 'skill')`)
          .limit(4);
      } catch (err) {
        console.error("Database fallback retrieval error:", err);
      }
    }

    const contextText = retrievedChunks
      .map(
        (chunk, idx) =>
          `[Item ${idx + 1}] (${chunk.category.toUpperCase()}) ${chunk.title}\n${chunk.content}`
      )
      .join("\n\n");

    const systemPrompt = buildSystemPrompt(contextText);

    const apiKey = process.env.AI_API_KEY || process.env.API_KEY || "";
    const baseURL = process.env.AI_BASE_URL || process.env.BASE_URL || undefined;

    const openai = createOpenAI({
      apiKey,
      baseURL,
    });

    const primaryModel = process.env.AI_MODEL_PRIMARY || "deepseek-v4.1-flash:paid";
    const fallbackModel = process.env.AI_MODEL_FALLBACK || "nemotron-3.5-lightning";

    const generation = {
      system: systemPrompt,
      messages,
      temperature: 0.7,
      frequencyPenalty: 0.2,
      presencePenalty: 0.1,
    } as const;

    let streamResult;

    try {
      const primaryStream = streamText({
        model: openai.chat(primaryModel),
        ...generation,
      });

      // Probe stream initiation to detect immediate gateway/model errors
      const probeReader = primaryStream.textStream.getReader();
      await probeReader.read();
      probeReader.releaseLock();

      streamResult = primaryStream;
    } catch (primaryError) {
      console.warn(
        `Primary model (${primaryModel}) failed. Falling back to (${fallbackModel}):`,
        primaryError
      );

      streamResult = streamText({
        model: openai.chat(fallbackModel),
        ...generation,
      });
    }

    return streamResult.toUIMessageStreamResponse();
  } catch (error) {
    console.error("Chat route handler error:", error);
    return new Response(
      JSON.stringify({
        error: "An internal server error occurred while processing the chat response.",
      }),
      {
        status: 500,
        headers: { "Content-Type": "application/json" },
      }
    );
  }
}
