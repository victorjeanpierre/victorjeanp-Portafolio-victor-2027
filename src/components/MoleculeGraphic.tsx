import { Box } from "@mui/material";

interface MoleculeGraphicProps {
  size?: number;
  color?: string;
  orbitDuration?: number;
}

export function MoleculeGraphic({
  size = 240,
  color = "#b9d1c5",
  orbitDuration = 22,
}: MoleculeGraphicProps) {
  return (
    <Box
      aria-hidden="true"
      sx={{
        position: "relative",
        display: "block",
        width: size,
        height: size,
        overflow: "visible",
        pointerEvents: "none",
        "@keyframes molecule-orbit": {
          from: { transform: "rotate(0deg)" },
          to: { transform: "rotate(360deg)" },
        },
        "& .molecule-orbit": {
          animation: `molecule-orbit ${orbitDuration}s linear infinite`,
          transformBox: "view-box",
          transformOrigin: "112px 111px",
        },
        "@media (prefers-reduced-motion: reduce)": {
          "& .molecule-orbit": {
            animation: "none",
          },
        },
      }}
    >
      <Box
        component="svg"
        viewBox="0 0 240 240"
        aria-hidden="true"
        focusable="false"
        sx={{
          display: "block",
          width: "100%",
          height: "100%",
          color,
          overflow: "visible",
          pointerEvents: "none",
        }}
      >
        <g className="molecule-structure">
          <g className="molecule-orbit">
            <g fill="none" stroke="currentColor" strokeOpacity="0.72" strokeWidth="1.7">
              <path d="M43 69 108 42 183 91 151 177 70 170 43 69Z" />
              <path d="m43 69 108 108M108 42l43 135m32-86L70 170" strokeOpacity="0.42" />
              <ellipse
                cx="112"
                cy="111"
                rx="97"
                ry="44"
                transform="rotate(-32 112 111)"
                strokeOpacity="0.58"
              />
            </g>
            <g fill="currentColor">
              <circle cx="43" cy="69" r="8" />
              <circle cx="108" cy="42" r="7" />
              <circle cx="183" cy="91" r="9" />
              <circle cx="151" cy="177" r="7" />
              <circle cx="70" cy="170" r="6" />
            </g>
          </g>
          <circle cx="112" cy="111" r="25" fill="currentColor" fillOpacity="0.1" />
          <circle cx="112" cy="111" r="4" fill="#ffffff" />
        </g>
      </Box>
    </Box>
  );
}
