import { WorkspacePremiumOutlined } from "@mui/icons-material";
import { Alert, Box, Card, CardContent, Container, Grid, Stack, Typography } from "@mui/material";
import { PageIllustration } from "../components/PageIllustration";
import { SectionHeading } from "../components/SectionHeading";
import { certifications } from "../data/portfolio";

export function CertificationsSection() {
  return (
    <Box
      component="section"
      id="certificaciones"
      aria-labelledby="certifications-title"
      sx={{ bgcolor: "#f7f9f8", py: { xs: 8, md: 11 } }}
    >
      <Container maxWidth="lg">
        <SectionHeading
          id="certifications-title"
          headingComponent="h1"
          eyebrow="Aprendizaje continuo"
          title="Certificaciones y cursos"
          description="Formación complementaria en QA, automatización, desarrollo e inteligencia artificial."
          visual={<PageIllustration kind="certifications" />}
        />
        <Alert severity="info" sx={{ mb: 3 }}>
          Esta lista muestra los nombres de las certificaciones. Los documentos verificables se agregarán cuando estén disponibles.
        </Alert>
        <Grid container spacing={2}>
          {certifications.map((certification) => (
            <Grid item xs={12} md={6} key={certification}>
              <Card component="article" sx={{ height: "100%", borderRadius: 2 }}>
                <CardContent sx={{ p: { xs: 2.5, md: 3 } }}>
                  <Stack direction="row" spacing={1.5} alignItems="flex-start">
                    <WorkspacePremiumOutlined
                      color="secondary"
                      aria-hidden="true"
                      sx={{ mt: 0.25, flexShrink: 0 }}
                    />
                    <Typography sx={{ fontWeight: 600, lineHeight: 1.65 }}>
                      {certification}
                    </Typography>
                  </Stack>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}
