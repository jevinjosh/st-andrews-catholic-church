import { buildParishSystemPrompt } from "../data/parishKnowledgePrompt";

const GROQ_ENDPOINT = "https://api.groq.com/openai/v1/chat/completions";
const FALLBACK_MODELS = [
  "openai/gpt-oss-120b",
  "qwen/qwen3.8-27b",
  "openai/gpt-oss-20b",
  "allam-2-7b",
];

export function isGroqConfigured() {
  const key = import.meta.env.VITE_GROQ_API_KEY;
  return Boolean(key && key.trim() && key.trim() !== "your_groq_api_key_here");
}

async function requestGroqCompletion({ apiKey, model, systemPrompt, messages }) {
  const response = await fetch(GROQ_ENDPOINT, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model,
      temperature: 0.35,
      max_completion_tokens: 650,
      messages: [
        { role: "system", content: systemPrompt },
        ...messages,
      ],
    }),
  });

  if (!response.ok) {
    let detail = "";
    let code = "";
    try {
      const errJson = await response.json();
      detail = errJson?.error?.message || "";
      code = errJson?.error?.code || "";
    } catch {
      detail = "";
    }
    const err = new Error(detail || `Groq API error (${response.status})`);
    err.status = response.status;
    err.apiCode = code;
    throw err;
  }

  const data = await response.json();
  const reply = data?.choices?.[0]?.message?.content?.trim();
  if (!reply) {
    throw new Error("Empty response from Groq");
  }
  return reply;
}

/**
 * Send a conversation turn to Groq Chat Completions using St. Andrew's specialized system prompt.
 * Automatically tries verified free-tier Groq models if the configured model is unavailable.
 */
export async function askParishGuide(messages) {
  const apiKey = import.meta.env.VITE_GROQ_API_KEY?.trim();
  const configuredModel = import.meta.env.VITE_GROQ_MODEL?.trim();

  if (!apiKey || apiKey === "your_groq_api_key_here") {
    const error = new Error("GROQ_API_KEY_MISSING");
    error.code = "GROQ_API_KEY_MISSING";
    throw error;
  }

  // Keep total request payload comfortably under 6,000 chars / tokens
  const recentMessages = messages.slice(-6).map((m) => ({
    role: m.role,
    content: String(m.content || "").slice(0, 800),
  }));

  const systemPrompt = buildParishSystemPrompt(recentMessages);

  const modelsToTry = configuredModel
    ? [configuredModel, ...FALLBACK_MODELS.filter((m) => m !== configuredModel)]
    : FALLBACK_MODELS;

  let lastError = null;
  for (const model of modelsToTry) {
    try {
      return await requestGroqCompletion({
        apiKey,
        model,
        systemPrompt,
        messages: recentMessages,
      });
    } catch (err) {
      lastError = err;
      const canRetryModel =
        err.status === 400 ||
        err.status === 404 ||
        err.status === 429 ||
        err.apiCode === "model_not_found";
      if (!canRetryModel) {
        throw err;
      }
    }
  }

  throw lastError || new Error("Unable to reach Groq API");
}
