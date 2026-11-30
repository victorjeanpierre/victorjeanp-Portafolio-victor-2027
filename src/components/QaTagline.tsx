import { useEffect, useState } from "react";
import { Box, Stack, Typography, useMediaQuery } from "@mui/material";

const qaEndings = [
  "crearlo",
  "automatizarlo",
  "programarlo",
  "validarlo",
  "asegurarlo",
];

interface QaTaglineProps {
  id: string;
}

export function QaTagline({ id }: QaTaglineProps) {
  const prefersReducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
  const [phraseIndex, setPhraseIndex] = useState(0);

  useEffect(() => {
    if (prefersReducedMotion) {
      return;
    }

    const intervalId = window.setInterval(() => {
      setPhraseIndex((index) => (index + 1) % qaEndings.length);
    }, 5000);

    return () => window.clearInterval(intervalId);
  }, [prefersReducedMotion]);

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
    </Stack>
  );
}
