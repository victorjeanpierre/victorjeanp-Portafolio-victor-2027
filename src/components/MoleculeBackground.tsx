import { Box } from "@mui/material";
import { MoleculeGraphic } from "./MoleculeGraphic";

const molecules = [
  {
    name: "one",
    top: "4%",
    left: "3%",
    size: 112,
    opacity: 0.19,
    driftDuration: "10s",
    delay: "-3s",
    orbitDuration: 18,
  },
  {
    name: "two",
    top: "30%",
    left: { xs: "60%", md: "44%" },
    size: 96,
    opacity: 0.17,
    driftDuration: "12s",
    delay: "-7s",
    orbitDuration: 21,
  },
  {
    name: "three",
    bottom: "6%",
    left: { xs: "8%", md: "25%" },
    size: 108,
    opacity: 0.18,
    driftDuration: "11s",
    delay: "-5s",
    orbitDuration: 17,
  },
];

export function MoleculeBackground() {
  return (
    <Box
      aria-hidden="true"
      sx={{
        position: "absolute",
        inset: 0,
        overflow: "hidden",
        pointerEvents: "none",
        zIndex: 0,
        "@keyframes molecule-drift-one": {
          from: { transform: "translate3d(0, 0, 0) rotate(-10deg)" },
          to: { transform: "translate3d(34px, -26px, 0) rotate(12deg)" },
        },
        "@keyframes molecule-drift-two": {
          from: { transform: "translate3d(0, 0, 0) rotate(11deg)" },
          to: { transform: "translate3d(-30px, 28px, 0) rotate(-13deg)" },
        },
        "@keyframes molecule-drift-three": {
          from: { transform: "translate3d(0, 0, 0) rotate(-9deg)" },
          to: { transform: "translate3d(28px, 24px, 0) rotate(11deg)" },
        },
        "@media (prefers-reduced-motion: reduce)": {
          "& .molecule-drift": {
            animation: "none",
          },
        },
      }}
    >
      {molecules.map((molecule) => (
        <Box
          key={molecule.name}
          className="molecule-drift"
          sx={{
            position: "absolute",
            top: "top" in molecule ? molecule.top : undefined,
            bottom: "bottom" in molecule ? molecule.bottom : undefined,
            left: molecule.left,
            opacity: molecule.opacity,
            animation: `molecule-drift-${molecule.name} ${molecule.driftDuration} ease-in-out ${molecule.delay} infinite alternate`,
            "@media (prefers-reduced-motion: reduce)": {
              animation: "none",
            },
          }}
        >
          <MoleculeGraphic
            size={molecule.size}
            orbitDuration={molecule.orbitDuration}
          />
        </Box>
      ))}
    </Box>
  );
}
