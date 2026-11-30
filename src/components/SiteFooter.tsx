import { Box, Container, Typography } from "@mui/material";
import { profile } from "../data/portfolio";

export function SiteFooter() {
  return (
    <Box component="footer" sx={{ borderTop: "1px solid", borderColor: "divider", py: 3 }}>
      <Container maxWidth="lg">
        <Typography variant="body2" color="text.secondary">
          © {new Date().getFullYear()} {profile.shortName} · Todos los derechos reservados
        </Typography>
      </Container>
    </Box>
  );
}
