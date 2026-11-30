import {
  ArrowDownwardRounded,
  ArrowOutwardRounded,
  FactCheckOutlined,
  ShieldOutlined,
  TuneOutlined,
} from "@mui/icons-material";
import { Box, Button, Container, Stack, Typography } from "@mui/material";
import type { ReactNode } from "react";
import {
  SiAppium,
  SiJirasoftware,
  SiJavascript,
  SiMysql,
  SiNodedotjs,
  SiOpenjdk,
  SiPostgresql,
  SiPostman,
  SiPython,
  SiReact,
  SiSelenium,
  SiTypescript,
} from "react-icons/si";
import { MoleculeBackground } from "../components/MoleculeBackground";
import { MoleculeGraphic } from "../components/MoleculeGraphic";
import { QaTagline } from "../components/QaTagline";
import { profile, type PortfolioView } from "../data/portfolio";

const focusPoints = [
  { icon: <FactCheckOutlined />, label: "Cobertura con intención" },
  { icon: <ShieldOutlined />, label: "Riesgo visible y controlado" },
  { icon: <TuneOutlined />, label: "Automatización mantenible" },
];

interface TechnologyLogo {
  label: string;
  image?: string;
  icon?: ReactNode;
}

const technologyLogos: TechnologyLogo[] = [
  { label: "Playwright", image: "/images/brands/playwright.svg" },
  { label: "Oracle", image: "/images/brands/oracle.svg" },
  { label: "TypeScript", icon: <SiTypescript /> },
  { label: "JavaScript", icon: <SiJavascript /> },
  { label: "React", icon: <SiReact /> },
  { label: "Node.js", icon: <SiNodedotjs /> },
  { label: "Python", icon: <SiPython /> },
  { label: "Java", icon: <SiOpenjdk /> },
  { label: "Postman", icon: <SiPostman /> },
  { label: "Selenium", icon: <SiSelenium /> },
  { label: "Appium", icon: <SiAppium /> },
  { label: "MySQL", icon: <SiMysql /> },
  { label: "PostgreSQL", icon: <SiPostgresql /> },
  { label: "Jira", icon: <SiJirasoftware /> },
];

interface HeroSectionProps {
  onNavigate: (view: PortfolioView) => void;
}

export function HeroSection({ onNavigate }: HeroSectionProps) {
  return (
    <Box
      component="section"
      id="perfil"
      aria-labelledby="hero-title"
      sx={{
        position: "relative",
        overflow: "hidden",
        bgcolor: "primary.main",
        color: "primary.contrastText",
        py: { xs: 8, md: 12 },
      }}
    >
      <MoleculeBackground />
      <Box
        aria-hidden="true"
        sx={{
          position: "absolute",
          inset: "0 0 0 auto",
          width: { xs: "30%", md: "42%" },
          borderLeft: "1px solid rgba(255,255,255,0.08)",
          background:
            "repeating-linear-gradient(135deg, transparent 0 28px, rgba(255,255,255,0.035) 29px 30px)",
          display: { xs: "none", sm: "block" },
        }}
      />
      <Container maxWidth="lg" sx={{ position: "relative", zIndex: 1 }}>
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "minmax(0, 1fr)",
              md: "minmax(0, 1fr) minmax(250px, 0.62fr)",
            },
            alignItems: "center",
            gap: { xs: 3, md: 4, lg: 6 },
          }}
        >
          <Box sx={{ maxWidth: 830 }}>
            <Typography
              variant="overline"
              sx={{ color: "#b9d1c5", display: "block", mb: 2 }}
            >
              {profile.name}
            </Typography>
            <QaTagline id="hero-title" />
            <Typography
              sx={{
                mt: 2,
                color: "#e1e9e5",
                fontSize: { xs: 17, md: 20 },
                lineHeight: 1.7,
                maxWidth: 690,
              }}
            >
              {profile.introduction}
            </Typography>
            <Typography sx={{ mt: 1.5, color: "#c5d5ce", fontSize: 15 }}>
              {profile.experience} · {profile.focus}
            </Typography>

            <Stack
              direction={{ xs: "column", sm: "row" }}
              spacing={1.5}
              sx={{ mt: 3, alignItems: { xs: "stretch", sm: "center" } }}
            >
              <Button
                type="button"
                onClick={() => onNavigate("experiencia")}
                variant="contained"
                endIcon={<ArrowDownwardRounded />}
                sx={{
                  bgcolor: "#ffffff",
                  color: "primary.main",
                  "&:hover": { bgcolor: "#eaf0ed" },
                }}
              >
                Ver trayectoria
              </Button>
              <Button
                type="button"
                onClick={() => onNavigate("contacto")}
                variant="outlined"
                endIcon={<ArrowOutwardRounded />}
                sx={{
                  borderColor: "rgba(255,255,255,0.55)",
                  color: "#ffffff",
                  "&:hover": {
                    borderColor: "#ffffff",
                    bgcolor: "rgba(255,255,255,0.08)",
                  },
                }}
              >
                Contacto profesional
              </Button>
            </Stack>
          </Box>

          <Box
            component="figure"
            aria-label={`Ilustración de ${profile.shortName}`}
            sx={{
              m: 0,
              position: "relative",
              display: "flex",
              alignItems: "flex-end",
              justifyContent: "center",
              minWidth: 0,
              height: { xs: 320, sm: 400, md: 470 },
              mt: { xs: 1, md: 0 },
            }}
          >
            <Box
              aria-hidden="true"
              sx={{
                position: "absolute",
                top: "50%",
                left: "50%",
                transform: "translate(-50%, -50%)",
                opacity: 0.45,
                zIndex: 0,
                pointerEvents: "none",
              }}
            >
              <Box
                sx={{
                  transform: {
                    xs: "scale(1.25)",
                    sm: "scale(1.6)",
                    md: "scale(2)",
                  },
                  transformOrigin: "center",
                }}
              >
                <MoleculeGraphic size={270} />
              </Box>
            </Box>
            <Box
              component="img"
              src="/images/victor-curipaco-avatar.png"
              alt={`Ilustración de ${profile.name}, QA Automation Engineer`}
              width={701}
              height={1000}
              loading="eager"
              sx={{
                display: "block",
                position: "relative",
                zIndex: 1,
                width: "100%",
                maxWidth: { xs: 240, sm: 280, md: 350 },
                maxHeight: "100%",
                objectFit: "contain",
                objectPosition: "center bottom",
                pointerEvents: "none",
                filter: "drop-shadow(0 18px 34px rgba(0,0,0,0.2))",
              }}
            />
          </Box>
        </Box>

        <Box
          role="region"
          aria-label="Tecnologías utilizadas"
          sx={{
            mt: { xs: 2.5, md: 3 },
            pt: 1.25,
            borderTop: "1px solid rgba(255,255,255,0.12)",
            overflow: "hidden",
          }}
        >
          <Box
            aria-hidden="true"
            sx={{
              display: "flex",
              width: "max-content",
              alignItems: "center",
              animation: "technology-marquee 32s linear infinite",
              "@keyframes technology-marquee": {
                from: { transform: "translateX(0)" },
                to: { transform: "translateX(-50%)" },
              },
              "&:hover": { animationPlayState: "paused" },
              "@media (prefers-reduced-motion: reduce)": {
                animation: "none",
              },
            }}
          >
            {[0, 1].map((copy) => (
              <Stack
                key={copy}
                direction="row"
                spacing={{ xs: 3, sm: 4.5 }}
                alignItems="center"
                sx={{ px: { xs: 1.5, sm: 2.25 } }}
              >
                {technologyLogos.map((technology) => (
                  <Stack
                    key={`${copy}-${technology.label}`}
                    direction="row"
                    spacing={1}
                    alignItems="center"
                    sx={{
                      flexShrink: 0,
                      minHeight: 28,
                      color: "rgba(255,255,255,0.72)",
                    }}
                  >
                    {technology.image ? (
                      <Box
                        component="img"
                        src={technology.image}
                        alt=""
                        sx={{
                          width: "auto",
                          height: 22,
                          maxWidth: 90,
                          objectFit: "contain",
                          filter: "grayscale(1) brightness(1.9)",
                          opacity: 0.9,
                        }}
                      />
                    ) : (
                      <Box
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          fontSize: 21,
                          lineHeight: 1,
                        }}
                      >
                        {technology.icon}
                      </Box>
                    )}
                    <Typography
                      component="span"
                      sx={{
                        fontSize: 13,
                        fontWeight: 700,
                        letterSpacing: "0.025em",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {technology.label}
                    </Typography>
                  </Stack>
                ))}
              </Stack>
            ))}
          </Box>
        </Box>

        <Stack
          direction={{ xs: "column", sm: "row" }}
          spacing={{ xs: 1.5, sm: 4 }}
          sx={{
            mt: { xs: 2.5, md: 3 },
            pt: 2.5,
            borderTop: "1px solid rgba(255,255,255,0.2)",
            maxWidth: 840,
          }}
        >
          {focusPoints.map((point) => (
            <Stack key={point.label} direction="row" spacing={1.25} alignItems="center">
              <Box sx={{ color: "#b9d1c5", display: "flex" }} aria-hidden="true">
                {point.icon}
              </Box>
              <Typography sx={{ color: "#f0f4f2", fontSize: 14, fontWeight: 600 }}>
                {point.label}
              </Typography>
            </Stack>
          ))}
        </Stack>

      </Container>
    </Box>
  );
}
