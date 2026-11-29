import type { ReactNode } from "react";
import { Box, Stack, Typography } from "@mui/material";

interface SectionHeadingProps {
  id: string;
  eyebrow: string;
  title: string;
  description?: string;
  headingComponent?: "h1" | "h2";
  visual?: ReactNode;
}

export function SectionHeading({
  id,
  eyebrow,
  title,
  description,
  headingComponent = "h2",
  visual,
}: SectionHeadingProps) {
  return (
    <Stack
      component="header"
      direction={{ xs: "column", md: "row" }}
      alignItems={{ xs: "flex-start", md: "center" }}
      justifyContent="space-between"
      spacing={{ xs: 2, md: 4 }}
      sx={{ maxWidth: visual ? "none" : 720, mb: { xs: 4, md: 5 } }}
    >
      <Stack spacing={1.5} sx={{ maxWidth: 720 }}>
        <Typography variant="overline" color="secondary.main">
          {eyebrow}
        </Typography>
        <Typography
          id={id}
          component={headingComponent}
          variant="h2"
          sx={{ fontSize: { xs: 32, md: 42 } }}
        >
          {title}
        </Typography>
        {description && (
          <Typography color="text.secondary" sx={{ fontSize: 17, lineHeight: 1.75 }}>
            {description}
          </Typography>
        )}
        <Box sx={{ width: 44, height: 3, bgcolor: "secondary.main", mt: 0.5 }} />
      </Stack>
      {visual && <Box sx={{ alignSelf: { xs: "flex-start", md: "center" } }}>{visual}</Box>}
    </Stack>
  );
}
