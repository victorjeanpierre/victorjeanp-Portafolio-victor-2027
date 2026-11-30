import { lazy, Suspense, useEffect, useState, type ReactNode } from "react";
import { Box, CssBaseline } from "@mui/material";
import { SiteFooter } from "./components/SiteFooter";
import { SiteHeader } from "./components/SiteHeader";
import { navigation, type PortfolioView } from "./data/portfolio";
import { EducationSection } from "./sections/EducationSection";
import { ExperienceSection } from "./sections/ExperienceSection";
import { ExpertiseSection } from "./sections/ExpertiseSection";
import { CertificationsSection } from "./sections/CertificationsSection";
import { CurriculumSection } from "./sections/CurriculumSection";
import { HeroSection } from "./sections/HeroSection";
import { RecommendationsSection } from "./sections/RecommendationsSection";

const LazyContactSection = lazy(async () => {
  const module = await import("./sections/ContactSection");
  return { default: module.ContactSection };
});

const PortfolioChatbot = lazy(async () => {
  const module = await import("./components/PortfolioChatbot");
  return { default: module.PortfolioChatbot };
});

export default function App() {
  const [activeView, setActiveView] = useState<PortfolioView>("perfil");
  const activeNavigation = navigation.find((item) => item.id === activeView);
  let activeContent: ReactNode = null;

  switch (activeView) {
    case "perfil":
      activeContent = <HeroSection onNavigate={setActiveView} />;
      break;
    case "experiencia":
      activeContent = <ExperienceSection />;
      break;
    case "especialidades":
      activeContent = <ExpertiseSection />;
      break;
    case "formacion":
      activeContent = <EducationSection />;
      break;
    case "certificaciones":
      activeContent = <CertificationsSection />;
      break;
    case "cv":
      activeContent = <CurriculumSection />;
      break;
    case "recomendaciones":
      activeContent = <RecommendationsSection />;
      break;
    case "contacto":
      activeContent = <LazyContactSection />;
      break;
  }

  useEffect(() => {
    document.title = `${activeNavigation?.label ?? "Portafolio"} | Victor Curipaco`;
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [activeNavigation?.label]);

  return (
    <>
      <CssBaseline />
      <Box
        component="a"
        href="#contenido-principal"
        sx={{
          position: "fixed",
          zIndex: 1400,
          top: 8,
          left: 8,
          transform: "translateY(-150%)",
          bgcolor: "background.paper",
          color: "primary.main",
          px: 2,
          py: 1,
          borderRadius: 1,
          "&:focus-visible": { transform: "translateY(0)" },
        }}
      >
        Saltar al contenido
      </Box>
      <SiteHeader activeView={activeView} onNavigate={setActiveView} />
      <Box component="main" id="contenido-principal" tabIndex={-1}>
        <Suspense fallback={null}>
          {navigation.map((item) => {
            const isActive = activeView === item.id;

            return (
              <Box
                key={item.id}
                id={`panel-${item.id}`}
                role="tabpanel"
                aria-labelledby={`tab-${item.id}`}
                hidden={!isActive}
                tabIndex={isActive ? 0 : -1}
                sx={{ display: isActive ? "block" : "none", outline: "none" }}
              >
                {isActive ? activeContent : null}
              </Box>
            );
          })}
        </Suspense>
      </Box>
      <SiteFooter />
      <Suspense fallback={null}>
        <PortfolioChatbot />
      </Suspense>
    </>
  );
}
