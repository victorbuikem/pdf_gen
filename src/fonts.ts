import path from "path";

export interface SatoriFont {
  name: string;
  data: ArrayBuffer;
  weight: 400 | 700;
  style: "normal" | "italic";
}

const FONTS_DIR = path.join(import.meta.dir, "../assets/fonts");

export async function loadFonts(): Promise<SatoriFont[]> {
  return [
    {
      name: "Inter",
      data: await Bun.file(path.join(FONTS_DIR, "Inter-Regular.ttf")).arrayBuffer(),
      weight: 400,
      style: "normal",
    },
    {
      name: "Inter",
      data: await Bun.file(path.join(FONTS_DIR, "Inter-Bold.ttf")).arrayBuffer(),
      weight: 700,
      style: "normal",
    },
  ];
}
