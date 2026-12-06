import type {
  LanguageModelV4FinishReason,
  LanguageModelV4Usage,
} from "@ai-sdk/provider";
import {
  consumeStream,
  createFinishReason as createSharedFinishReason,
  createLanguageModelUsage,
} from "./language-model";

export function createMockModel(modelId: string) {
  return { modelId };
}

export function createMockParams(prompt: string) {
  return { prompt };
}

export function createUsage(): LanguageModelV4Usage {
  return createLanguageModelUsage({
    inputTotal: 10,
    noCache: 10,
    cacheRead: 0,
    cacheWrite: 0,
    outputTotal: 5,
    text: 5,
    reasoning: 0,
  });
}

export function createFinishReason(
  unified: LanguageModelV4FinishReason["unified"]
): LanguageModelV4FinishReason {
  return createSharedFinishReason(unified, unified);
}

export const collectStream = consumeStream;
