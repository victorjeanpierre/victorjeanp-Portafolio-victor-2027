import {
  ApiOutlined,
  BusinessCenterOutlined,
  CodeOutlined,
  ContactMailOutlined,
  DevicesOutlined,
  FactCheckOutlined,
  FormatQuoteOutlined,
  DescriptionOutlined,
  MenuBookOutlined,
  SchoolOutlined,
  TimelineOutlined,
  WorkspacePremiumOutlined,
} from "@mui/icons-material";
import { Box } from "@mui/material";
import type { ReactNode } from "react";

type IllustrationKind =
  | "experience"
  | "expertise"
  | "education"
  | "certifications"
  | "curriculum"
  | "recommendations"
  | "contact";

const illustrations: Record<
  IllustrationKind,
  { primary: ReactNode; first?: ReactNode; second?: ReactNode }
> = {
  experience: {
    primary: <BusinessCenterOutlined />,
    first: <TimelineOutlined />,
    second: <FactCheckOutlined />,
  },
  expertise: {
    primary: <CodeOutlined />,
    first: <ApiOutlined />,
    second: <DevicesOutlined />,
  },
  education: {
    primary: <SchoolOutlined />,
    first: <MenuBookOutlined />,
    second: <WorkspacePremiumOutlined />,
  },
  certifications: {
    primary: <WorkspacePremiumOutlined />,
    first: <SchoolOutlined />,
  },
  curriculum: {
    primary: <DescriptionOutlined />,
  },
  recommendations: {
    primary: <FormatQuoteOutlined />,
  },
  contact: {
    primary: <ContactMailOutlined />,
  },
};

interface PageIllustrationProps {
  kind: IllustrationKind;
}

export function PageIllustration({ kind }: PageIllustrationProps) {
  const illustration = illustrations[kind];

  return (
    <Box
      aria-hidden="true"
      sx={{
        position: "relative",
        width: { xs: 142, md: 184 },
        height: { xs: 108, md: 136 },
        flexShrink: 0,
      }}
    >
      <Box
        sx={{
          position: "absolute",
          top: 0,
          right: 0,
          display: "grid",
          placeItems: "center",
          width: { xs: 88, md: 112 },
          height: { xs: 88, md: 112 },
          borderRadius: 3,
          bgcolor: "primary.main",
          color: "primary.contrastText",
          "& svg": { fontSize: { xs: 40, md: 50 } },
        }}
      >
        {illustration.primary}
      </Box>
      {illustration.first && (
        <Box
          sx={{
            position: "absolute",
            left: 0,
            bottom: 0,
            display: "grid",
            placeItems: "center",
            width: { xs: 54, md: 66 },
            height: { xs: 54, md: 66 },
            border: "1px solid",
            borderColor: "divider",
            borderRadius: 2,
            bgcolor: "background.paper",
            color: "secondary.dark",
            "& svg": { fontSize: { xs: 25, md: 30 } },
          }}
        >
          {illustration.first}
        </Box>
      )}
      {illustration.second && (
        <Box
          sx={{
            position: "absolute",
            right: { xs: 6, md: 10 },
            bottom: 0,
            display: "grid",
            placeItems: "center",
            width: { xs: 40, md: 48 },
            height: { xs: 40, md: 48 },
            borderRadius: 1.5,
            bgcolor: "#e8efeb",
            color: "secondary.dark",
            "& svg": { fontSize: { xs: 21, md: 24 } },
          }}
        >
          {illustration.second}
        </Box>
      )}
    </Box>
  );
}
