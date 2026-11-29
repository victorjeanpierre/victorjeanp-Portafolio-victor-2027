import { useEffect, useState } from "react";
import { PauseRounded, PlayArrowRounded } from "@mui/icons-material";
import { Box, Button, Stack, Typography, useMediaQuery } from "@mui/material";

const qaEndings = [
  "crearlo",
  "programarlo",
  "validarlo",
  "automatizarlo",
  "probarlo",
  "asegurarlo",
];

interface QaTaglineProps {
  id: string;
}

export function QaTagline({ id }: QaTaglineProps) {
  const prefersReducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion || paused) {
      return;
    }

    const intervalId = window.setInterval(() => {
      setPhraseIndex((index) => (index + 1) % qaEndings.length);
    }, 5000);

    return () => window.clearInterval(intervalId);
  }, [paused, prefersReducedMotion]);

  return (
    <Stack spacing={1} sx={{ maxWidth: 800 }}>
      <Typography
        id={id}
        component="h1"
        variant="h1"
        aria-live="off"
        sx={{
          color: "#ffffff",
          fontSize: { xs: 40, sm: 54, md: 68 },
          lineHeight: 1.08,
          maxWidth: 800,
        }}
      >
        Si puedes imaginarlo, puedes{" "}
        <Box component="span" sx={{ color: "#9ec9ad" }}>
          {qaEndings[phraseIndex]}
        </Box>
        .
      </Typography>
      <Typography
        component="p"
        sx={{
          mt: 1,
          color: "#c5d5ce",
          fontSize: { xs: 16, md: 18 },
          fontWeight: 600,
          lineHeight: 1.6,
        }}
      >
        En QA, cada idea se convierte en calidad verificable para APIs, web, aplicaciones móviles,
        accesibilidad, rendimiento y seguridad.
      </Typography>
      {!prefersReducedMotion && (
        <Button
          type="button"
          size="small"
          variant="text"
          startIcon={paused ? <PlayArrowRounded /> : <PauseRounded />}
          aria-label="Cambio automático de la última palabra"
          aria-pressed={paused}
          onClick={() => setPaused((value) => !value)}
          sx={{
            alignSelf: "flex-start",
            minHeight: 36,
            px: 1,
            color: "#e1e9e5",
            "&:hover": { bgcolor: "rgba(255,255,255,0.08)" },
          }}
        >
          {paused ? "Reanudar cambio" : "Pausar cambio"}
        </Button>
      )}
    </Stack>
  );
}
