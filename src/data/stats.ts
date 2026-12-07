import type { SvgComponent } from "astro/types";

import ArrowRight from "@/assets/icon-arrow-right.svg";
import Plus from "@/assets/icon-plus.svg";
import Sparkle from "@/assets/icon-sparkle.svg";
import Trending from "@/assets/icon-trending-up.svg";

export interface Stat {
  title: string;
  description: string;
  value: string;
  unit: string;
  icon: SvgComponent;
}

const stats: Stat[] = [
  {
    title: "Students reached",
    description: "Across 31 countries since 2011.",
    value: "2.4",
    unit: "M",
    icon: Sparkle,
  },
  {
    title: "Schools partnered",
    description: "In 14 countries, from Kenya to Guatemala.",
    value: "1,284",
    unit: "",
    icon: Plus,
  },
  {
    title: "Teachers trained",
    description: "Equipped with modern tools and methodology.",
    value: "38",
    unit: "K",
    icon: ArrowRight,
  },
  {
    title: "Graduation lift",
    description: "Partner schools outperform national averages 3x.",
    value: "3.1",
    unit: "x",
    icon: Trending,
  },
];

export default stats;
