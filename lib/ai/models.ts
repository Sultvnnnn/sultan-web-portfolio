const DEFAULT_PRIMARY_MODEL = "deepseek-v4.1-flash-1017";
const DEFAULT_FALLBACK_MODELS = ["mercury-3", "glm-5.3", "nemotron-3.5-super-vl"];

export type ModelEnv = Record<string, string | undefined>;

/**
 * Ordered model candidates: primary, then fallback 1-3. AI_MODEL_FALLBACK_1
 * falls back to the legacy AI_MODEL_FALLBACK alias, then to the default.
 * Identical ids are dropped, keeping the first occurrence.
 */
export function buildModelCandidates(env: ModelEnv = process.env): string[] {
  const candidates = [
    env.AI_MODEL_PRIMARY || DEFAULT_PRIMARY_MODEL,
    env.AI_MODEL_FALLBACK_1 || env.AI_MODEL_FALLBACK || DEFAULT_FALLBACK_MODELS[0],
    env.AI_MODEL_FALLBACK_2 || DEFAULT_FALLBACK_MODELS[1],
    env.AI_MODEL_FALLBACK_3 || DEFAULT_FALLBACK_MODELS[2],
  ];

  return [...new Set(candidates.filter(Boolean))];
}
