import { useState } from "react";
import {
  AppBar,
  Box,
  Button,
  Container,
  Drawer,
  IconButton,
  Menu,
  MenuItem,
  Stack,
  Tab,
  Tabs,
  Toolbar,
  Typography,
} from "@mui/material";
import MenuRoundedIcon from "@mui/icons-material/MenuRounded";
import CloseRoundedIcon from "@mui/icons-material/CloseRounded";
import ExpandMoreRounded from "@mui/icons-material/ExpandMoreRounded";
import { MoleculeGraphic } from "./MoleculeGraphic";
import { navigation, profile, type PortfolioView } from "../data/portfolio";

const secondaryViewIds: PortfolioView[] = ["formacion", "certificaciones", "cv"];

interface SiteHeaderProps {
  activeView: PortfolioView;
  onNavigate: (view: PortfolioView) => void;
}

export function SiteHeader({ activeView, onNavigate }: SiteHeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [moreAnchor, setMoreAnchor] = useState<HTMLElement | null>(null);
  const primaryNavigation = navigation.filter(
    (item) => !secondaryViewIds.includes(item.id),
  );
  const secondaryNavigation = navigation.filter((item) =>
    secondaryViewIds.includes(item.id),
  );
  const moreMenuOpen = Boolean(moreAnchor);
  const isSecondaryView = secondaryViewIds.includes(activeView);

  const closeMenu = () => setMenuOpen(false);

  return (
    <AppBar
      component="header"
      position="sticky"
      color="inherit"
      elevation={0}
      sx={{
        borderBottom: "1px solid",
        borderColor: "divider",
        bgcolor: "rgba(255,255,255,0.96)",
        backdropFilter: "blur(12px)",
      }}
    >
      <Container maxWidth="lg">
        <Toolbar disableGutters sx={{ minHeight: { xs: 68, md: 76 }, gap: 2 }}>
          <Box
            component="button"
            type="button"
            onClick={() => {
              onNavigate("perfil");
              closeMenu();
            }}
            aria-label={`${profile.shortName}, ir al perfil`}
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1.5,
              color: "text.primary",
              textDecoration: "none",
              textAlign: "left",
              border: 0,
              p: 0,
              bgcolor: "transparent",
              cursor: "pointer",
              mr: "auto",
              minWidth: 0,
            }}
          >
            <Box
              component="img"
              src="/images/brands/vjcm-mark.png"
              alt=""
              aria-hidden="true"
              width={38}
              height={38}
              sx={{ display: "block", objectFit: "contain", flexShrink: 0 }}
            />
            <Box sx={{ minWidth: 0 }}>
              <Typography sx={{ fontSize: 14, fontWeight: 700, lineHeight: 1.25 }}>
                Victor Curipaco
              </Typography>
              <Typography
                color="text.secondary"
                sx={{ fontSize: 11, letterSpacing: "0.04em", lineHeight: 1.4 }}
              >
                QA AUTOMATION ENGINEER
              </Typography>
            </Box>
          </Box>

          <Box
            component="nav"
            aria-label="Navegación por vistas"
            sx={{
              display: { xs: "none", md: "flex" },
              alignItems: "center",
              minWidth: 0,
            }}
          >
            <Tabs
              value={isSecondaryView ? false : activeView}
              onChange={(_, view: PortfolioView) => onNavigate(view)}
              sx={{
                flex: 1,
                minWidth: 0,
                "& .MuiTab-root": {
                  minWidth: 0,
                  minHeight: 48,
                  px: 1.25,
                  fontWeight: 600,
                },
              }}
              selectionFollowsFocus={false}
              aria-label="Pestañas del portafolio"
              textColor="primary"
              indicatorColor="primary"
            >
              {primaryNavigation.map((item) => (
                <Tab
                  key={item.id}
                  id={`tab-${item.id}`}
                  aria-controls={`panel-${item.id}`}
                  label={item.label}
                  value={item.id}
                />
              ))}
            </Tabs>
            <Button
              id="more-navigation-button"
              type="button"
              aria-controls={moreMenuOpen ? "more-navigation-menu" : undefined}
              aria-haspopup="menu"
              aria-expanded={moreMenuOpen}
              endIcon={<ExpandMoreRounded />}
              onClick={(event) => setMoreAnchor(event.currentTarget)}
              sx={{
                minWidth: 0,
                minHeight: 48,
                px: 1.25,
                color: "primary.main",
                fontWeight: 600,
                bgcolor: isSecondaryView ? "action.selected" : "transparent",
              }}
            >
              Más
            </Button>
            <Menu
              id="more-navigation-menu"
              anchorEl={moreAnchor}
              open={moreMenuOpen}
              onClose={() => setMoreAnchor(null)}
              MenuListProps={{ "aria-labelledby": "more-navigation-button" }}
            >
              {secondaryNavigation.map((item) => (
                <MenuItem
                  key={item.id}
                  selected={activeView === item.id}
                  onClick={() => {
                    onNavigate(item.id);
                    setMoreAnchor(null);
                  }}
                >
                  {item.label}
                </MenuItem>
              ))}
            </Menu>
          </Box>

          <Box
            aria-hidden="true"
            sx={{
              display: { xs: "none", sm: "grid" },
              placeItems: "center",
              width: 56,
              height: 56,
              flexShrink: 0,
              opacity: 0.85,
              pointerEvents: "none",
            }}
          >
            <MoleculeGraphic size={54} color="#315b4b" />
          </Box>

          <IconButton
            aria-label={menuOpen ? "Cerrar navegación" : "Abrir navegación"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen((open) => !open)}
            sx={{ display: { xs: "inline-flex", md: "none" }, color: "primary.main" }}
          >
            {menuOpen ? <CloseRoundedIcon /> : <MenuRoundedIcon />}
          </IconButton>
        </Toolbar>
      </Container>

      <Drawer
        anchor="top"
        open={menuOpen}
        onClose={closeMenu}
        sx={{ display: { xs: "block", md: "none" } }}
        PaperProps={{
          id: "mobile-navigation",
          component: "nav",
          "aria-label": "Navegación móvil",
        }}
      >
        <Container maxWidth="lg">
          <Stack spacing={0.5} sx={{ py: 2 }}>
            {navigation.map((item) => (
              <Button
                key={item.id}
                type="button"
                onClick={() => {
                  onNavigate(item.id);
                  closeMenu();
                }}
                aria-controls={`panel-${item.id}`}
                aria-current={activeView === item.id ? "page" : undefined}
                color="inherit"
                sx={{
                  justifyContent: "flex-start",
                  color: "text.primary",
                  bgcolor: activeView === item.id ? "action.selected" : "transparent",
                }}
              >
                {item.label}
              </Button>
            ))}
          </Stack>
        </Container>
      </Drawer>
    </AppBar>
  );
}
