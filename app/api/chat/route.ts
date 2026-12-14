import { NextRequest } from "next/server";
import { createOpenAI } from "@ai-sdk/openai";
import { createUIMessageStreamResponse, streamText, toUIMessageStream } from "ai";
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

    // Bare ids match the public Nutaraline API (AI_BASE_URL). A gateway in
    // front of it (local 9router) needs provider prefixes, so set AI_MODEL_*
    // in .env.local there instead of changing these defaults.
    const primaryModel = process.env.AI_MODEL_PRIMARY || "deepseek-v4.1-flash-1017";
    const modelCandidates = [
      primaryModel,
      process.env.AI_MODEL_FALLBACK_1 ||
        process.env.AI_MODEL_FALLBACK ||
        "mercury-3",
      process.env.AI_MODEL_FALLBACK_2 || "glm-5.3",
      process.env.AI_MODEL_FALLBACK_3 || "nemotron-3.5-super-vl",
    ].filter((model, idx, all) => Boolean(model) && all.indexOf(model) === idx);

    const generation = {
      system: systemPrompt,
      messages,
      temperature: 0.7,
      frequencyPenalty: 0.2,
      presencePenalty: 0.1,
    } as const;

    // Try each candidate until one actually starts emitting. A candidate is only
    // abandoned when the stream fails to open, never after tokens were emitted.
    for (const modelId of modelCandidates) {
      const result = streamText({ model: openai.chat(modelId), ...generation });

      try {
        await result.response;
      } catch (startupError) {
        console.warn(
          `AI model "${modelId}" failed to start, trying next candidate:`,
          startupError
        );
        continue;
      }

      return createUIMessageStreamResponse({
        stream: toUIMessageStream({
          stream: result.fullStream,
          onError: (error) =>
            error instanceof Error ? error.message : "Stream processing failed.",
        }),
      });
    }

    console.error("All configured AI models failed to start:", modelCandidates.join(", "));

    return new Response(
      JSON.stringify({
        error:
          "Semua model AI sedang tidak tersedia, coba lagi nanti atau hubungi Sultan lewat /contact.",
      }),
      {
        status: 502,
        headers: { "Content-Type": "application/json" },
      }
    );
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
