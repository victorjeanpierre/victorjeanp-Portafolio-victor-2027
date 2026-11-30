import { FormatQuoteOutlined, OpenInNewRounded, PersonOutlineRounded } from "@mui/icons-material";
import { Alert, Box, Card, CardContent, Container, Grid, Stack, Typography } from "@mui/material";
import { PageIllustration } from "../components/PageIllustration";
import { SectionHeading } from "../components/SectionHeading";
import { recommendations } from "../data/portfolio";

export function RecommendationsSection() {
  return (
    <Box
      component="section"
      id="recomendaciones"
      aria-labelledby="recommendations-title"
      sx={{ bgcolor: "#f7f9f8", py: { xs: 8, md: 11 } }}
    >
      <Container maxWidth="lg">
        <SectionHeading
          id="recommendations-title"
          headingComponent="h1"
          eyebrow="Recomendaciones"
          title="Referencias profesionales"
          description="Testimonios de personas que hayan trabajado directamente con Victor, preferiblemente managers, líderes técnicos o compañeros de equipo."
          visual={<PageIllustration kind="recommendations" />}
        />
        <Alert severity="info" sx={{ mb: 3 }}>
          Los perfiles y recomendaciones visibles actualmente son ejemplos ilustrativos y no representan opiniones reales.
        </Alert>
        <Grid container spacing={2.5}>
          {recommendations.map((recommendation, index) => (
            <Grid item xs={12} md={6} key={`${recommendation.name}-${index}`}>
              <Card component="article" sx={{ height: "100%", borderRadius: 2 }}>
                <CardContent
                  sx={{
                    display: "flex",
                    flexDirection: "column",
                    height: "100%",
                    p: { xs: 2.5, md: 3.5 },
                    "&:last-child": { pb: { xs: 2.5, md: 3.5 } },
                  }}
                >
                  {recommendation.isExample && (
                    <Typography
                      component="span"
                      variant="caption"
                      sx={{
                        alignSelf: "flex-start",
                        mb: 2,
                        px: 1,
                        py: 0.5,
                        borderRadius: 1,
                        bgcolor: "warning.light",
                        color: "warning.dark",
                        fontWeight: 700,
                      }}
                    >
                      Ejemplo ilustrativo
                    </Typography>
                  )}
                  <FormatQuoteOutlined
                    aria-hidden="true"
                    sx={{ mb: 1, fontSize: 34, color: "secondary.main" }}
                  />
                  <Typography
                    component="blockquote"
                    sx={{ m: 0, flex: 1, lineHeight: 1.75, fontSize: 17 }}
                  >
                    “{recommendation.quote}”
                  </Typography>
                  <Stack direction="row" spacing={1.5} alignItems="center" sx={{ mt: 3 }}>
                    <Box
                      aria-hidden="true"
                      sx={{
                        display: "grid",
                        placeItems: "center",
                        width: 44,
                        height: 44,
                        flexShrink: 0,
                        borderRadius: "50%",
                        bgcolor: "#e8efeb",
                        color: "secondary.dark",
                        overflow: "hidden",
                      }}
                    >
                      {recommendation.imageUrl ? (
                        <Box
                          component="img"
                          src={recommendation.imageUrl}
                          alt=""
                          loading="lazy"
                          referrerPolicy="no-referrer"
                          sx={{ width: "100%", height: "100%", objectFit: "cover" }}
                        />
                      ) : (
                        <PersonOutlineRounded />
                      )}
                    </Box>
                    <Box sx={{ minWidth: 0, flex: 1 }}>
                      <Typography sx={{ fontWeight: 700 }}>{recommendation.name}</Typography>
                      <Typography variant="body2" color="text.secondary">
                        {recommendation.role} · {recommendation.organization}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {recommendation.relationship}
                      </Typography>
                    </Box>
                    {recommendation.linkedInUrl && (
                      <Box
                        component="a"
                        href={recommendation.linkedInUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Ver perfil de LinkedIn de ${recommendation.name}`}
                        sx={{
                          display: "grid",
                          placeItems: "center",
                          width: 40,
                          height: 40,
                          flexShrink: 0,
                          borderRadius: "50%",
                          color: "secondary.dark",
                          "&:hover": { bgcolor: "action.hover" },
                        }}
                      >
                        <OpenInNewRounded fontSize="small" aria-hidden="true" />
                      </Box>
                    )}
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
