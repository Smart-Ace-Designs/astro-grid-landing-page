import type { SvgComponent } from "astro/types";

import ArrowRight from "@/components/icons/ArrowRight.astro";
import Plus from "@/components/icons/Plus.astro";
import Sparkle from "@/components/icons/Sparkle.astro";
import Trending from "@/components/icons/Trending.astro";

export interface Stat {
  title: string;
  description: string;
  count: string;
  icon: SvgComponent;
}

const stats: Stat[] = [
  {
    title: "Students reached",
    description: "Across 31 countries since 2011.",
    count: "2.4M",
    icon: Sparkle,
  },
  {
    title: "Schools partnered",
    description: "In 14 countries, from Kenya to Guatemala.",
    count: "1,284",
    icon: Plus,
  },
  {
    title: "Teachers trained",
    description: "Equipped with modern tools and methodology.",
    count: "38K",
    icon: ArrowRight,
  },
  {
    title: "Graduation lift",
    description: "Partner schools outperform national averages 3x.",
    count: "3.1.x",
    icon: Trending,
  },
];

export default stats;
