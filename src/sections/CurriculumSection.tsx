import { DescriptionOutlined } from "@mui/icons-material";
import { Alert, Box, Card, CardContent, Container, Stack, Typography } from "@mui/material";
import { PageIllustration } from "../components/PageIllustration";
import { SectionHeading } from "../components/SectionHeading";
import { profile } from "../data/portfolio";

export function CurriculumSection() {
  return (
    <Box
      component="section"
      id="cv"
      aria-labelledby="cv-title"
      sx={{ py: { xs: 8, md: 11 } }}
    >
      <Container maxWidth="lg">
        <SectionHeading
          id="cv-title"
          headingComponent="h1"
          eyebrow="Currículum"
          title="Mi CV"
          description={`Descarga el currículum de ${profile.shortName} para revisar su experiencia, formación y especialidades.`}
          visual={<PageIllustration kind="curriculum" />}
        />
        <Card sx={{ maxWidth: 760, borderRadius: 2 }}>
          <CardContent sx={{ p: { xs: 2.5, md: 3.5 } }}>
            <Stack direction="row" spacing={2} alignItems="flex-start">
              <Box
                aria-hidden="true"
                sx={{
                  display: "grid",
                  placeItems: "center",
                  width: 48,
                  height: 48,
                  flexShrink: 0,
                  borderRadius: 1.25,
                  bgcolor: "#e8efeb",
                  color: "secondary.dark",
                }}
              >
                <DescriptionOutlined />
              </Box>
              <Box>
                <Typography component="h2" variant="h3" sx={{ fontSize: 21 }}>
                  Currículum en PDF
                </Typography>
                <Typography color="text.secondary" sx={{ mt: 1, lineHeight: 1.7 }}>
                  El documento estará disponible para visualizarlo en el navegador y descargarlo.
                </Typography>
              </Box>
            </Stack>
            <Alert severity="info" sx={{ mt: 2.5 }}>
              El archivo del CV todavía no se ha agregado. Cuando esté listo, se publicará en{" "}
              <code>public/cv/CV-Victor-Curipaco.pdf</code>.
            </Alert>
          </CardContent>
        </Card>
      </Container>
    </Box>
  );
}
