import { BusinessCenterOutlined, CategoryOutlined } from "@mui/icons-material";
import { Box, Card, CardContent, Container, Stack, Typography } from "@mui/material";
import { career } from "../data/portfolio";
import { PageIllustration } from "../components/PageIllustration";
import { SectionHeading } from "../components/SectionHeading";

export function ExperienceSection() {
  return (
    <Box
      component="section"
      id="experiencia"
      aria-labelledby="experience-title"
      sx={{ py: { xs: 8, md: 11 } }}
    >
      <Container maxWidth="lg">
        <SectionHeading
          id="experience-title"
          headingComponent="h1"
          eyebrow="Trayectoria"
          title="Experiencia profesional"
          description="Una práctica de QA orientada a entender el negocio, detectar riesgos con anticipación y fortalecer la confianza en cada entrega."
          visual={<PageIllustration kind="experience" />}
        />
        <Stack
          component="ol"
          aria-label="Experiencia profesional, de la más reciente a la más antigua"
          spacing={{ xs: 2.5, md: 3 }}
          sx={{
            listStyle: "none",
            m: 0,
            p: 0,
            pl: { xs: 4, sm: 5 },
            position: "relative",
            "&::before": {
              content: '""',
              position: "absolute",
              top: 8,
              bottom: 8,
              left: { xs: 9, sm: 11 },
              width: "1px",
              bgcolor: "divider",
            },
          }}
        >
          {career.map((entry, index) => (
            <Box
              component="li"
              key={`${entry.organization}-${entry.role}`}
              sx={{ position: "relative" }}
            >
              <Box
                aria-hidden="true"
                sx={{
                  position: "absolute",
                  zIndex: 1,
                  top: { xs: 21, sm: 25 },
                  left: { xs: -29, sm: -36 },
                  width: 14,
                  height: 14,
                  borderRadius: "50%",
                  border: "3px solid",
                  borderColor: index === 0 ? "secondary.main" : "background.paper",
                  bgcolor: index === 0 ? "secondary.main" : "background.paper",
                  boxShadow: "0 0 0 1px",
                  color: index === 0 ? "secondary.main" : "divider",
                }}
              />
              <Card
                component="article"
                aria-labelledby={`experience-role-${index}`}
                sx={{ borderRadius: 2 }}
              >
                <CardContent
                  sx={{
                    p: { xs: 2.5, md: 4 },
                    "&:last-child": { pb: { xs: 2.5, md: 4 } },
                  }}
                >
                  <Stack
                    direction={{ xs: "column", sm: "row" }}
                    justifyContent="space-between"
                    alignItems={{ xs: "flex-start", sm: "flex-start" }}
                    spacing={1.5}
                  >
                    <Box>
                      <Stack direction="row" spacing={1.25} alignItems="center">
                        <BusinessCenterOutlined color="secondary" aria-hidden="true" />
                        <Typography
                          id={`experience-role-${index}`}
                          component="h3"
                          variant="h3"
                          sx={{ fontSize: 22 }}
                        >
                          {entry.role}
                        </Typography>
                      </Stack>
                      <Stack
                        direction="row"
                        alignItems="center"
                        flexWrap="wrap"
                        spacing={1.5}
                        sx={{ mt: 1 }}
                      >
                        <Typography sx={{ fontSize: 16, fontWeight: 700 }}>
                          {entry.organization}
                        </Typography>
                        {entry.logo && (
                          <Box
                            component="img"
                            src={entry.logo}
                            alt=""
                            aria-hidden="true"
                            width={160}
                            height={33}
                            loading="lazy"
                            sx={{
                              display: "block",
                              width: 112,
                              height: "auto",
                              maxHeight: 24,
                              objectFit: "contain",
                            }}
                          />
                        )}
                      </Stack>
                    </Box>
                    <Typography
                      component="time"
                      variant="body2"
                      sx={{
                        alignSelf: { sm: "flex-start" },
                        color: "secondary.dark",
                        bgcolor: "#e8efeb",
                        borderRadius: 1,
                        px: 1.5,
                        py: 0.75,
                        fontWeight: 700,
                        width: "fit-content",
                        flexShrink: 0,
                      }}
                    >
                      {entry.period}
                    </Typography>
                  </Stack>
                  <Typography color="text.secondary" sx={{ mt: 2, lineHeight: 1.7 }}>
                    {entry.summary}
                  </Typography>
                  <Stack
                    direction="row"
                    spacing={1}
                    alignItems="center"
                    sx={{ mt: 2, color: "text.secondary" }}
                  >
                    <CategoryOutlined fontSize="small" aria-hidden="true" />
                    <Typography variant="body2">{entry.context}</Typography>
                  </Stack>
                  <Box
                    component="ul"
                    sx={{
                      pl: 2.5,
                      mb: 0,
                      mt: 2,
                      color: "text.secondary",
                      "& li": { pl: 0.5, mb: 1, lineHeight: 1.6 },
                      "& li:last-child": { mb: 0 },
                    }}
                  >
                    {entry.details.map((detail) => (
                      <li key={detail}>{detail}</li>
                    ))}
                  </Box>
                </CardContent>
              </Card>
            </Box>
          ))}
        </Stack>
      </Container>
    </Box>
  );
}
