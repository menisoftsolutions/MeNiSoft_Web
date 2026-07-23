import type { ReactNode } from "react";

interface GridMotionProps {
  items?: (string | ReactNode)[];
  gradientColor?: string;
}

declare const GridMotion: React.FC<GridMotionProps>;

export default GridMotion;
