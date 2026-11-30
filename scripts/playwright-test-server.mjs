import { createServer as createHttpServer } from "node:http";
import { createServer as createViteServer } from "vite";

const openRouterUrl = "https://openrouter.ai/api/v1/chat/completions";
const liveLlm = process.env.PLAYWRIGHT_LIVE_LLM === "1";
const defaultFreeModel = "google/gemma-4-26b-a4b-it:free";

if (liveLlm) {
  const apiKey = process.env.OPENROUTER_API_KEY?.trim();
  const model = process.env.OPENROUTER_MODEL?.trim() || defaultFreeModel;
  if (!apiKey) {
    throw new Error("Live LLM tests require OPENROUTER_API_KEY from .env.local.");
  }
  if (!model.endsWith(":free")) {
    throw new Error("Live LLM tests are restricted to a model ending in :free.");
  }
} else {
  process.env.OPENROUTER_API_KEY = "playwright-test-key";
  process.env.OPENROUTER_MODEL = defaultFreeModel;
}

let openRouterCalls = 0;
let lastRequest = null;
let requests = [];
const nativeFetch = globalThis.fetch;

globalThis.fetch = async (input, init) => {
  const url =
    typeof input === "string" || input instanceof URL
      ? String(input)
      : input.url;

  if (url !== openRouterUrl) {
    return nativeFetch(input, init);
  }

  openRouterCalls += 1;
  const body = JSON.parse(String(init?.body ?? "{}"));
  const userMessage = body.messages?.find((message) => message.role === "user");
  const userContent =
    typeof userMessage?.content === "string"
      ? JSON.parse(userMessage.content)
      : {};
  lastRequest = {
    models: Array.isArray(body.models) ? body.models : [],
    model: typeof body.model === "string" ? body.model : null,
    question: typeof userContent.question === "string" ? userContent.question : "",
    responseFormat: body.response_format?.type ?? null,
  };
  requests.push(lastRequest);

  if (liveLlm) {
    return nativeFetch(input, init);
  }

  const plainTextAnswer =
    lastRequest.question.toLowerCase().includes("que puede aportar victor");
  if (plainTextAnswer) {
    return new Response(
      JSON.stringify({
        choices: [
          {
            message: {
              content:
                "Victor aporta más de cuatro años de experiencia en QA y trabaja con aplicaciones del sector financiero. Su enfoque combina automatización de pruebas, análisis de riesgo y accesibilidad.",
            },
          },
        ],
      }),
      {
        status: 200,
        headers: { "Content-Type": "application/json" },
      },
    );
  }

  const invalidEvidence = lastRequest.question.toLowerCase().includes("sin evidencia");
  const alternateFormat = lastRequest.question
    .toLowerCase()
    .includes("formato alternativo");
  const objectContent = lastRequest.question
    .toLowerCase()
    .includes("contenido como objeto");
  const generated = invalidEvidence
    ? {
        answer: "Afirmación inventada sin respaldo.",
        evidence: [999],
      }
    : {
        answer:
          "Victor aporta más de cuatro años de experiencia en QA y trabaja con aplicaciones del sector financiero. Su enfoque combina automatización de pruebas, análisis de riesgo y accesibilidad.",
        evidence: alternateFormat ? ["1", "2", "4"] : [1, 2, 4],
      };
  const content = JSON.stringify(generated);
  const assistantContent = objectContent
    ? { type: "text", text: content }
    : alternateFormat
      ? `\`\`\`json\n${content}\n\`\`\``
      : content;

  return new Response(
    JSON.stringify({
      choices: [
        {
          message: {
            content: assistantContent,
          },
        },
      ],
    }),
    {
      status: 200,
      headers: { "Content-Type": "application/json" },
    },
  );
};

const vite = await createViteServer({
  appType: "spa",
  server: { middlewareMode: true },
});
const { default: chatHandler } = await vite.ssrLoadModule("/api/chat.ts");

async function readJsonBody(request) {
  const chunks = [];
  for await (const chunk of request) {
    chunks.push(Buffer.from(chunk));
  }

  const text = Buffer.concat(chunks).toString("utf8");
  return text ? JSON.parse(text) : null;
}

const server = createHttpServer(async (request, response) => {
  const url = new URL(request.url ?? "/", "http://127.0.0.1");

  if (url.pathname === "/__test/health") {
    response.setHeader("Content-Type", "application/json");
    response.end(JSON.stringify({ ok: true, mode: liveLlm ? "live" : "mock" }));
    return;
  }

  if (url.pathname === "/__test/status") {
    response.setHeader("Content-Type", "application/json");
    response.end(JSON.stringify({ calls: openRouterCalls, lastRequest, requests }));
    return;
  }

  if (url.pathname === "/__test/reset" && request.method === "POST") {
    openRouterCalls = 0;
    lastRequest = null;
    requests = [];
    response.statusCode = 204;
    response.end();
    return;
  }

  if (url.pathname === "/api/chat") {
    try {
      request.body = await readJsonBody(request);
      response.status = (status) => {
        response.statusCode = status;
        return response;
      };
      response.json = (value) => {
        response.setHeader("Content-Type", "application/json");
        response.end(JSON.stringify(value));
        return response;
      };
      await chatHandler(request, response);
    } catch (error) {
      console.error("Playwright test API server failed.", error);
      if (!response.headersSent) {
        response.statusCode = 500;
        response.setHeader("Content-Type", "application/json");
        response.end(JSON.stringify({ error: "Playwright test server failed." }));
      }
    }
    return;
  }

  if (url.pathname === "/api/contact" && request.method === "POST") {
    try {
      const body = await readJsonBody(request);
      if (
        body &&
        typeof body.name === "string" &&
        typeof body.email === "string" &&
        typeof body.message === "string"
      ) {
        response.statusCode = 200;
        response.setHeader("Content-Type", "application/json");
        response.end(JSON.stringify({ ok: true }));
      } else {
        response.statusCode = 400;
        response.setHeader("Content-Type", "application/json");
        response.end(JSON.stringify({ error: "Revisa los datos e inténtalo nuevamente." }));
      }
    } catch {
      response.statusCode = 400;
      response.setHeader("Content-Type", "application/json");
      response.end(JSON.stringify({ error: "La solicitud no tiene un formato válido." }));
    }
    return;
  }

  vite.middlewares(request, response);
});

server.listen(4173, "127.0.0.1");

for (const signal of ["SIGINT", "SIGTERM"]) {
  process.once(signal, () => {
    server.close(() => {
      void vite.close().finally(() => process.exit(0));
    });
  });
}
