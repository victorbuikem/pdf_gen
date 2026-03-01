import type { Awards } from "./types.ts";

export function generateAuthCode(type: Awards): string {
  const prefixes: Record<Awards, string> = {
    AFRICA_ICON_BLUE_GARNET: "NESA-ICON",
    BLUE_GARNET_AND_GOLD_CERTIFICATE: "NESA-GARNET",
    PLATINUM_CERTIFICATE: "NESA-PLAT",
    GOLD_CERTIFICATE: "NESA-GOLD",
  };

  const prefix = prefixes[type] || "NESA";
  const year = new Date().getFullYear();
  const uniqueId = Math.random().toString(36).substring(2, 7).toUpperCase();

  return `${prefix}-${year}-${uniqueId}`;
}
