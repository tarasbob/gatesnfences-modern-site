"use client";

import { iconMap, type IconName } from "@/lib/icons";

interface IconRendererProps {
  name: IconName;
  className?: string;
}

export default function IconRenderer({ name, className }: IconRendererProps) {
  const Icon = iconMap[name];
  if (!Icon) return null;
  return <Icon className={className} />;
}
