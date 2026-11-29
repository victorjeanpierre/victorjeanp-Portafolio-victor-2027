import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeftRounded, ChevronRightRounded, ExpandMoreRounded } from "@mui/icons-material";
import {
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Collapse,
  Container,
  Grid,
  IconButton,
  Stack,
  Typography,
  useMediaQuery,
} from "@mui/material";
import type { IconType } from "react-icons";
import {
  DiJava,
  DiMsqlServer,
} from "react-icons/di";
import {
  SiAppium,
  SiApachejmeter,
  SiApple,
  SiCucumber,
  SiGithub,
  SiJira,
  SiJavascript,
  SiMysql,
  SiNodedotjs,
  SiOwasp,
  SiPostgresql,
  SiPostman,
  SiPython,
  SiReact,
  SiSelenium,
  SiTypescript,
} from "react-icons/si";
import { qualityApproaches, skillAreas } from "../data/portfolio";
import { SectionHeading } from "../components/SectionHeading";

type ToolLogo = { icon: IconType; color: string } | { src: string; width: number; height: number };

const toolLogos: Record<string, ToolLogo> = {
  Postman: { icon: SiPostman, color: "#FF6C37" },
  Playwright: { src: "/images/brands/playwright.svg", width: 20, height: 20 },
  Selenium: { icon: SiSelenium, color: "#43B02A" },
  Cucumber: { icon: SiCucumber, color: "#208A4B" },
  Appium: { icon: SiAppium, color: "#662D91" },
  XCUITest: { icon: SiApple, color: "#222222" },
  JMeter: { icon: SiApachejmeter, color: "#D22128" },
  "Criterios OWASP": { icon: SiOwasp, color: "#222222" },
  "Jira & Xray": { icon: SiJira, color: "#0052CC" },
  React: { icon: SiReact, color: "#087EA4" },
  TypeScript: { icon: SiTypescript, color: "#3178C6" },
  JavaScript: { icon: SiJavascript, color: "#323330" },
  Java: { icon: DiJava, color: "#007396" },
  Python: { icon: SiPython, color: "#3776AB" },
  "Node.js": { icon: SiNodedotjs, color: "#339933" },
  MySQL: { icon: SiMysql, color: "#00758F" },
  PostgreSQL: { icon: SiPostgresql, color: "#4169E1" },
  Oracle: { src: "/images/brands/oracle.svg", width: 34, height: 16 },
  "SQL Server": { icon: DiMsqlServer, color: "#CC2927" },
  "Git & GitHub": { icon: SiGithub, color: "#181717" },
};

function ToolLogo({ tool }: { tool: string }) {
  const logo = toolLogos[tool];

  if (!logo) {
    return null;
  }

  if ("src" in logo) {
    return (
      <Box
        component="img"
        src={logo.src}
        alt=""
        aria-hidden="true"
        width={logo.width}
        height={logo.height}
        sx={{ display: "block", objectFit: "contain" }}
      />
    );
  }

  const Icon = logo.icon;
  return <Icon aria-hidden="true" focusable="false" size={16} color={logo.color} />;
}

export function ExpertiseSection() {
  const [expandedArea, setExpandedArea] = useState<string | null>(null);
  const [activeSlide, setActiveSlide] = useState(0);
  const [canScrollBackward, setCanScrollBackward] = useState(false);
  const [canScrollForward, setCanScrollForward] = useState(true);
  const reduceMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
  const carouselRef = useRef<HTMLUListElement | null>(null);
  const slideRefs = useRef<Array<HTMLLIElement | null>>([]);

  const updateCarouselPosition = useCallback(() => {
    const carousel = carouselRef.current;
    if (!carousel) {
      return;
    }

    const carouselLeft = carousel.getBoundingClientRect().left;
    let nearestIndex = 0;
    let nearestDistance = Number.POSITIVE_INFINITY;

    slideRefs.current.forEach((slide, index) => {
      if (!slide) {
        return;
      }

      const distance = Math.abs(slide.getBoundingClientRect().left - carouselLeft);
      if (distance < nearestDistance) {
        nearestDistance = distance;
        nearestIndex = index;
      }
    });

    setActiveSlide((current) => (current === nearestIndex ? current : nearestIndex));
    setCanScrollBackward(carousel.scrollLeft > 1);
    setCanScrollForward(carousel.scrollLeft + carousel.clientWidth < carousel.scrollWidth - 1);
  }, []);

  useEffect(() => {
    updateCarouselPosition();
    window.addEventListener("resize", updateCarouselPosition);
    return () => window.removeEventListener("resize", updateCarouselPosition);
  }, [updateCarouselPosition]);

  const goToSlide = (direction: -1 | 1) => {
    const carousel = carouselRef.current;
    const targetSlide = slideRefs.current[activeSlide + direction];
    if (!carousel || !targetSlide) {
      return;
    }

    const distance = targetSlide.getBoundingClientRect().left - carousel.getBoundingClientRect().left;
    carousel.scrollTo({
      left: carousel.scrollLeft + distance,
      behavior: reduceMotion ? "auto" : "smooth",
    });
  };

  return (
    <Box
      component="section"
      id="especialidades"
      aria-labelledby="expertise-title"
      sx={{ bgcolor: "#eaf0ed", py: { xs: 8, md: 11 } }}
    >
      <Container maxWidth="lg">
        <SectionHeading
          id="expertise-title"
          headingComponent="h1"
          eyebrow="Stack y enfoque"
          title="Especialidades técnicas"
          description="Herramientas y prácticas organizadas por el tipo de problema de calidad que ayudan a resolver."
        />
        <Box
          role="region"
          aria-roledescription="carrusel"
          aria-label="Especialidades técnicas"
        >
          <Stack
            direction="row"
            justifyContent="space-between"
            alignItems="center"
            spacing={2}
            sx={{ mb: 1.5 }}
          >
            <Stack spacing={0.25}>
              <Typography color="text.secondary" variant="body2">
                Categoría {activeSlide + 1} de {skillAreas.length}:{" "}
                {skillAreas[activeSlide]?.title}
              </Typography>
              <Typography color="text.secondary" variant="caption">
                Desliza o usa las flechas para recorrer las categorías.
              </Typography>
            </Stack>
            <Stack direction="row" spacing={0.5} flexShrink={0}>
              <IconButton
                aria-label="Especialidad anterior"
                disabled={!canScrollBackward}
                onClick={() => goToSlide(-1)}
                sx={{
                  border: "1px solid",
                  borderColor: "divider",
                  color: "primary.main",
                  "&:focus-visible": {
                    outline: "3px solid",
                    outlineColor: "secondary.main",
                    outlineOffset: 2,
                  },
                }}
              >
                <ChevronLeftRounded aria-hidden="true" />
              </IconButton>
              <IconButton
                aria-label="Siguiente especialidad"
                disabled={!canScrollForward}
                onClick={() => goToSlide(1)}
                sx={{
                  border: "1px solid",
                  borderColor: "divider",
                  color: "primary.main",
                  "&:focus-visible": {
                    outline: "3px solid",
                    outlineColor: "secondary.main",
                    outlineOffset: 2,
                  },
                }}
              >
                <ChevronRightRounded aria-hidden="true" />
              </IconButton>
            </Stack>
          </Stack>
          <Box
            component="ul"
            ref={carouselRef}
            aria-label="Categorías de especialidad"
            onScroll={updateCarouselPosition}
            sx={{
              display: "flex",
              alignItems: "flex-start",
              gap: 2,
              overflowX: "auto",
              overflowY: "hidden",
              listStyle: "none",
              m: 0,
              p: 0,
              pb: 1.5,
              scrollSnapType: "x mandatory",
              scrollPaddingInline: 0,
              WebkitOverflowScrolling: "touch",
              scrollbarWidth: "none",
              msOverflowStyle: "none",
              "&::-webkit-scrollbar": { display: "none" },
            }}
          >
          {skillAreas.map((area, index) => {
            const isExpanded = expandedArea === area.title;
            const toggleId = `expertise-toggle-${index}`;
            const practiceId = `expertise-practice-${index}`;

            return (
              <Box
                component="li"
                key={area.title}
                ref={(element: HTMLLIElement | null) => {
                  slideRefs.current[index] = element;
                }}
                aria-label={`${area.title}, ${index + 1} de ${skillAreas.length}`}
                sx={{
                  flex: {
                    xs: "0 0 100%",
                    sm: "0 0 calc((100% - 16px) / 2)",
                    lg: "0 0 calc((100% - 32px) / 3)",
                  },
                  minWidth: 0,
                  alignSelf: "flex-start",
                  scrollSnapAlign: "start",
                  scrollSnapStop: "always",
                }}
              >
                <Card
                  component="article"
                  sx={{
                    height: "auto",
                    border: "1px solid",
                    borderColor: "divider",
                    borderRadius: 2,
                    transition:
                      "border-color 180ms ease, box-shadow 180ms ease, transform 180ms ease",
                    "&:hover": {
                      borderColor: "secondary.main",
                      boxShadow: "0 6px 20px rgba(24, 49, 59, 0.08)",
                      transform: "translateY(-2px)",
                    },
                    "@media (prefers-reduced-motion: reduce)": {
                      transition: "none",
                      "&:hover": { transform: "none" },
                    },
                  }}
                >
                  <CardContent sx={{ p: 2.75, "&:last-child": { pb: 2.75 } }}>
                    <Typography
                      component="h3"
                      variant="h3"
                      sx={{ minWidth: 0, fontSize: 19, overflowWrap: "anywhere" }}
                    >
                      {area.title}
                    </Typography>
                    <Typography
                      color="text.secondary"
                      sx={{ mt: 2, minHeight: { sm: 54 }, lineHeight: 1.65 }}
                    >
                      {area.description}
                    </Typography>
                    <Stack direction="row" flexWrap="wrap" useFlexGap gap={1} sx={{ mt: 2 }}>
                      {area.tools.map((tool) => (
                        <Chip
                          key={tool}
                          icon={toolLogos[tool] ? <ToolLogo tool={tool} /> : undefined}
                          label={tool}
                          size="small"
                          sx={{
                            maxWidth: "100%",
                            height: "auto",
                            minHeight: 28,
                            alignItems: "flex-start",
                            bgcolor: "#f1f4f2",
                            color: "primary.dark",
                            fontWeight: 600,
                            "& .MuiChip-icon": {
                              flexShrink: 0,
                              marginLeft: "8px",
                              marginRight: "5px",
                              marginTop: "6px",
                            },
                            "& .MuiChip-label": {
                              display: "block",
                              minWidth: 0,
                              whiteSpace: "normal",
                              overflowWrap: "anywhere",
                              lineHeight: 1.35,
                              px: 1,
                              py: 0.45,
                            },
                          }}
                        />
                      ))}
                    </Stack>
                    <Button
                      id={toggleId}
                      type="button"
                      aria-label={`${isExpanded ? "Ocultar" : "Ver"} aplicación práctica de ${area.title}`}
                      aria-expanded={isExpanded}
                      aria-controls={practiceId}
                      onClick={() =>
                        setExpandedArea((current) => (current === area.title ? null : area.title))
                      }
                      endIcon={
                        <ExpandMoreRounded
                          aria-hidden="true"
                          sx={{
                            transform: isExpanded ? "rotate(180deg)" : "none",
                            transition: reduceMotion ? "none" : "transform 180ms ease",
                          }}
                        />
                      }
                      sx={{
                        mt: 1.5,
                        px: 0.5,
                        textTransform: "none",
                        fontWeight: 700,
                        "&:focus-visible": {
                          outline: "3px solid",
                          outlineColor: "secondary.main",
                          outlineOffset: 2,
                        },
                      }}
                    >
                      {isExpanded ? "Ocultar aplicación" : "Ver aplicación"}
                    </Button>
                    <Collapse
                      id={practiceId}
                      role="region"
                      aria-labelledby={toggleId}
                      in={isExpanded}
                      timeout={reduceMotion ? 0 : "auto"}
                    >
                      <Box sx={{ mt: 1, pt: 2, borderTop: "1px solid", borderColor: "divider" }}>
                        <Typography variant="overline" color="secondary.dark">
                          Aplicación
                        </Typography>
                        <Typography
                          variant="body2"
                          color="text.secondary"
                          sx={{ mt: 0.5, lineHeight: 1.65 }}
                        >
                          {area.practice}
                        </Typography>
                      </Box>
                    </Collapse>
                  </CardContent>
                </Card>
                </Box>
            );
          })}
          </Box>
        </Box>

        <Box sx={{ mt: { xs: 7, md: 9 } }}>
          <Typography component="h3" variant="h3" sx={{ fontSize: { xs: 24, md: 30 }, mb: 3 }}>
            Enfoques de trabajo
          </Typography>
          <Grid container spacing={2}>
            {qualityApproaches.map((approach) => (
              <Grid item xs={12} md={4} key={approach.number}>
                <Box
                  sx={{
                    height: "100%",
                    p: { xs: 2.5, md: 3 },
                    bgcolor: "primary.main",
                    color: "primary.contrastText",
                    borderRadius: 2,
                  }}
                >
                  <Typography variant="overline" sx={{ color: "#b9d1c5" }}>
                    {approach.number}
                  </Typography>
                  <Typography component="h4" variant="h3" sx={{ fontSize: 20, mt: 1 }}>
                    {approach.title}
                  </Typography>
                  <Typography sx={{ color: "#e1e9e5", mt: 1.25, lineHeight: 1.7 }}>
                    {approach.description}
                  </Typography>
                </Box>
              </Grid>
            ))}
          </Grid>
        </Box>
      </Container>
    </Box>
  );
}
