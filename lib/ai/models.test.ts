// @ts-expect-error bun:test types come from the Bun runtime, not from @types here.
import { describe, expect, test } from "bun:test";
import { buildModelCandidates } from "./models";

describe("buildModelCandidates", () => {
  test("default order is primary then three fallbacks", () => {
    expect(buildModelCandidates({})).toEqual([
      "deepseek-v4.1-flash-1017",
      "mercury-3",
      "glm-5.3",
      "nemotron-3.5-super-vl",
    ]);
  });

  test("env overrides each slot in order", () => {
    expect(
      buildModelCandidates({
        AI_MODEL_PRIMARY: "primary-x",
        AI_MODEL_FALLBACK_1: "fallback-1",
        AI_MODEL_FALLBACK_2: "fallback-2",
        AI_MODEL_FALLBACK_3: "fallback-3",
      }),
    ).toEqual(["primary-x", "fallback-1", "fallback-2", "fallback-3"]);
  });

  test("legacy AI_MODEL_FALLBACK fills slot 1 when AI_MODEL_FALLBACK_1 is empty", () => {
    expect(
      buildModelCandidates({
        AI_MODEL_FALLBACK_1: "",
        AI_MODEL_FALLBACK: "legacy-model",
      }),
    ).toEqual([
      "deepseek-v4.1-flash-1017",
      "legacy-model",
      "glm-5.3",
      "nemotron-3.5-super-vl",
    ]);
  });

  test("identical candidates are dropped, first occurrence kept", () => {
    expect(
      buildModelCandidates({
        AI_MODEL_PRIMARY: "same-model",
        AI_MODEL_FALLBACK_1: "same-model",
        AI_MODEL_FALLBACK_2: "other-model",
        AI_MODEL_FALLBACK_3: "same-model",
      }),
    ).toEqual(["same-model", "other-model"]);
  });
});
