import { SchoolOutlined } from "@mui/icons-material";
import { Box, Card, CardContent, Container, Grid, Stack, Typography } from "@mui/material";
import { education } from "../data/portfolio";
import { PageIllustration } from "../components/PageIllustration";
import { SectionHeading } from "../components/SectionHeading";

export function EducationSection() {
  return (
    <Box component="section" id="formacion" aria-labelledby="education-title" sx={{ py: { xs: 8, md: 11 } }}>
      <Container maxWidth="lg">
        <SectionHeading
          id="education-title"
          headingComponent="h1"
          eyebrow="Formación y certificaciones"
          title="Fundamentos y aprendizaje aplicado"
          description="Formación universitaria y técnica, complementada con certificaciones en QA, automatización, desarrollo e inteligencia artificial."
          visual={<PageIllustration kind="education" />}
        />
        <Grid container spacing={2}>
          {education.map((item) => (
            <Grid item xs={12} md={6} key={item.title}>
              <Card component="article" sx={{ height: "100%", borderRadius: 2 }}>
                <CardContent sx={{ p: { xs: 2.5, md: 3.5 }, "&:last-child": { pb: { xs: 2.5, md: 3.5 } } }}>
                  <Stack direction="row" spacing={2} alignItems="flex-start">
                    <Box
                      aria-hidden="true"
                      sx={{
                        display: "grid",
                        placeItems: "center",
                        width: 46,
                        height: 46,
                        flexShrink: 0,
                        borderRadius: 1.25,
                        bgcolor: "#e8efeb",
                        color: "secondary.dark",
                      }}
                    >
                      <SchoolOutlined />
                    </Box>
                    <Box>
                      <Typography component="h3" variant="h3" sx={{ fontSize: 20 }}>
                        {item.title}
                      </Typography>
                      <Typography sx={{ mt: 0.75, fontWeight: 700 }}>
                        {item.institution}
                      </Typography>
                      <Typography color="text.secondary" sx={{ mt: 1.25, lineHeight: 1.7 }}>
                        {item.detail}
                      </Typography>
                    </Box>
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
