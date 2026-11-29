import { useEffect, useRef, useState, type FormEvent } from "react";
import {
  ChatBubbleOutlineRounded,
  CloseRounded,
  SendRounded,
} from "@mui/icons-material";
import {
  Alert,
  Box,
  Chip,
  CircularProgress,
  Drawer,
  Fab,
  IconButton,
  Stack,
  TextField,
  Typography,
  useMediaQuery,
} from "@mui/material";
import { chatQuickQuestions } from "../data/chatbot";

interface ChatMessage {
  id: number;
  role: "assistant" | "user";
  content: string;
  source?: "grounded" | "llm" | "predefined" | "fallback";
}

interface ChatApiResponse {
  answer?: unknown;
  error?: unknown;
  mode?: unknown;
}

function parseChatApiResponse(responseText: string): ChatApiResponse | null {
  try {
    const result: unknown = JSON.parse(responseText);
    if (result === null || typeof result !== "object" || Array.isArray(result)) {
      return null;
    }

    return result as ChatApiResponse;
  } catch {
    return null;
  }
}

export function PortfolioChatbot() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [askedQuickQuestions, setAskedQuickQuestions] = useState<string[]>([]);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 0,
      role: "assistant",
      content:
        "Hola. Puedo responder preguntas sobre el perfil, la experiencia, las herramientas, la formación y el contacto de Victor.",
    },
  ]);
  const nextMessageId = useRef(1);
  const bottomRef = useRef<HTMLDivElement | null>(null);
  const reduceMotion = useMediaQuery("(prefers-reduced-motion: reduce)");

  useEffect(() => {
    if (open) {
      bottomRef.current?.scrollIntoView({
        behavior: reduceMotion ? "auto" : "smooth",
        block: "end",
      });
    }
  }, [messages, isLoading, open, reduceMotion]);

  const askQuestion = async (question: string) => {
    const message = question.trim();
    if (!message || isLoading) {
      return;
    }

    if (chatQuickQuestions.includes(message)) {
      setAskedQuickQuestions((current) =>
        current.includes(message) ? current : [...current, message],
      );
    }

    setError("");
    setInput("");
    setMessages((current) => [
      ...current,
      { id: nextMessageId.current++, role: "user", content: message },
    ]);
    setIsLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message }),
      });
      const responseText = await response.text();
      const result = parseChatApiResponse(responseText);

      if (!response.ok) {
        const errorMessage =
          typeof result?.error === "string"
            ? result.error
            : response.status === 404
              ? "La API del chat no está activa. Detén Vite y ejecuta `npm run dev:vercel`."
              : "No se pudo procesar la pregunta. Inténtalo más tarde.";
        throw new Error(errorMessage);
      }

      if (!result) {
        throw new Error(
          "La API del chat devolvió una respuesta vacía o no válida. En local, ejecuta `npm run dev:vercel`.",
        );
      }

      const answer = result.answer;
      if (typeof answer !== "string") {
        throw new Error("El asistente devolvió una respuesta no válida. Inténtalo nuevamente.");
      }

      const source: ChatMessage["source"] =
        result.mode === "grounded"
          ? "grounded"
          : result.mode === "llm"
            ? "llm"
            : result.mode === "predefined"
              ? "predefined"
              : "fallback";
      setMessages((current) => [
        ...current,
        { id: nextMessageId.current++, role: "assistant", content: answer, source },
      ]);
    } catch (requestError) {
      setError(
        requestError instanceof Error
          ? requestError.message
          : "No se pudo conectar con el asistente. Inténtalo más tarde.",
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    void askQuestion(input);
  };

  const remainingQuickQuestions = chatQuickQuestions
    .filter((question) => !askedQuickQuestions.includes(question))
    .slice(0, 4);

  return (
    <>
      <Fab
        color="primary"
        aria-label={open ? "Cerrar asistente de Victor" : "Abrir asistente de Victor"}
        aria-expanded={open}
        aria-controls="portfolio-chat-panel"
        onClick={() => setOpen((current) => !current)}
        sx={{
          position: "fixed",
          right: { xs: 16, sm: 24 },
          bottom: { xs: 16, sm: 24 },
          zIndex: (theme) => theme.zIndex.drawer,
        }}
      >
        {open ? <CloseRounded /> : <ChatBubbleOutlineRounded />}
      </Fab>
      <Drawer
        anchor="right"
        open={open}
        onClose={() => setOpen(false)}
        PaperProps={{
          id: "portfolio-chat-panel",
          component: "section",
          role: "dialog",
          "aria-labelledby": "portfolio-chat-title",
          sx: {
            display: "flex",
            width: { xs: "100%", sm: 420 },
            maxWidth: "100vw",
          },
        }}
      >
        <Stack sx={{ height: "100%", minHeight: 0, p: { xs: 2, sm: 2.5 } }}>
          <Stack
            direction="row"
            alignItems="center"
            justifyContent="space-between"
            spacing={2}
            sx={{ pb: 2, borderBottom: "1px solid", borderColor: "divider" }}
          >
            <Box>
              <Typography id="portfolio-chat-title" component="h2" variant="h3" sx={{ fontSize: 20 }}>
                Asistente de Victor
              </Typography>
              <Typography variant="caption" color="text.secondary">
                Respuestas limitadas a la información del portafolio
              </Typography>
            </Box>
            <IconButton aria-label="Cerrar chat" onClick={() => setOpen(false)}>
              <CloseRounded />
            </IconButton>
          </Stack>

          <Stack
            role="log"
            aria-label="Conversación con el asistente"
            aria-live="polite"
            aria-relevant="additions text"
            spacing={1.5}
            sx={{ flex: 1, minHeight: 0, overflowY: "auto", py: 2 }}
          >
            {messages.map((message) => (
              <Box
                key={message.id}
                sx={{
                  display: "flex",
                  justifyContent: message.role === "user" ? "flex-end" : "flex-start",
                }}
              >
                <Box
                  sx={{
                    maxWidth: "88%",
                    px: 1.5,
                    py: 1.25,
                    borderRadius: 2,
                    bgcolor: message.role === "user" ? "primary.main" : "background.default",
                    color: message.role === "user" ? "primary.contrastText" : "text.primary",
                    border: message.role === "assistant" ? "1px solid" : "none",
                    borderColor: "divider",
                  }}
                >
                  <Stack spacing={0.75}>
                    <Typography variant="body2" sx={{ whiteSpace: "pre-wrap", overflowWrap: "anywhere" }}>
                      {message.content}
                    </Typography>
                    {message.role === "assistant" && message.source && (
                      <Typography variant="caption" color="text.secondary">
                        {message.source === "grounded"
                          ? "LLM · hechos verificados"
                          : message.source === "llm"
                            ? "Respuesta del LLM"
                          : message.source === "predefined"
                            ? "Respuesta predefinida"
                            : "Respuesta de reserva"}
                      </Typography>
                    )}
                  </Stack>
                </Box>
              </Box>
            ))}
            {isLoading && (
              <Stack direction="row" spacing={1} alignItems="center" role="status">
                <CircularProgress size={18} aria-label="Preparando respuesta" />
                <Typography variant="body2" color="text.secondary">
                  Revisando la información del portafolio…
                </Typography>
              </Stack>
            )}
            <Box ref={bottomRef} />
          </Stack>

          {remainingQuickQuestions.length > 0 && (
            <Box sx={{ pb: 1.5 }}>
              <Typography variant="caption" color="text.secondary">
                {messages.length === 1 ? "Preguntas sugeridas" : "Explora otros temas"}
              </Typography>
              <Stack direction="row" flexWrap="wrap" useFlexGap gap={1} sx={{ mt: 1 }}>
                {remainingQuickQuestions.map((question) => (
                  <Chip
                    key={question}
                    label={question}
                    clickable
                    disabled={isLoading}
                    onClick={() => void askQuestion(question)}
                    sx={{ maxWidth: "100%", "& .MuiChip-label": { whiteSpace: "normal" } }}
                  />
                ))}
              </Stack>
            </Box>
          )}

          {error && (
            <Alert severity="error" role="alert" sx={{ mb: 1.5 }}>
              {error}
            </Alert>
          )}

          <Box component="form" onSubmit={handleSubmit}>
            <Stack direction="row" spacing={1} alignItems="flex-end">
              <TextField
                label="Escribe una pregunta"
                value={input}
                onChange={(event) => setInput(event.target.value)}
                inputProps={{ maxLength: 500 }}
                size="small"
                fullWidth
              />
              <IconButton
                type="submit"
                color="primary"
                aria-label="Enviar pregunta"
                disabled={isLoading || input.trim().length === 0}
                sx={{
                  width: 42,
                  height: 42,
                  flexShrink: 0,
                  bgcolor: "#e8efeb",
                  "&:hover": { bgcolor: "#dce8e1" },
                }}
              >
                <SendRounded />
              </IconButton>
            </Stack>
          </Box>
          <Typography variant="caption" color="text.secondary" sx={{ mt: 1.25 }}>
            Las preguntas abiertas pueden procesarse con un modelo de lenguaje. Si no hay datos verificables, el
            asistente lo indicará.
          </Typography>
        </Stack>
      </Drawer>
    </>
  );
}
