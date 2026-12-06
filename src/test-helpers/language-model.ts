import type {
  LanguageModelV4FinishReason,
  LanguageModelV4StreamPart,
  LanguageModelV4Usage,
} from "@ai-sdk/provider";

export interface UsageOverrides {
  cacheRead?: number | undefined;
  cacheWrite?: number | undefined;
  inputTotal?: number | undefined;
  noCache?: number | undefined;
  outputTotal?: number | undefined;
  reasoning?: number | undefined;
  text?: number | undefined;
}

export function createLanguageModelUsage(
  overrides: UsageOverrides = {}
): LanguageModelV4Usage {
  return {
    inputTokens: {
      total: overrides.inputTotal ?? 100,
      noCache: overrides.noCache,
      cacheRead: overrides.cacheRead,
      cacheWrite: overrides.cacheWrite,
    },
    outputTokens: {
      total: overrides.outputTotal ?? 50,
      text: overrides.text,
      reasoning: overrides.reasoning,
    },
  };
}

export function createFinishReason(
  unified: LanguageModelV4FinishReason["unified"] = "stop",
  raw?: string
): LanguageModelV4FinishReason {
  return { unified, raw };
}

export async function consumeStream(
  stream: ReadableStream<LanguageModelV4StreamPart>
): Promise<LanguageModelV4StreamPart[]> {
  const parts: LanguageModelV4StreamPart[] = [];
  const reader = stream.getReader();
  while (true) {
    const { done, value } = await reader.read();
    if (done) {
      break;
    }
    parts.push(value);
  }
  return parts;
}
