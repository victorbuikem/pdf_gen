import satori from "satori";
import { loadFonts } from "./fonts.ts";
import {
  CertificateTemplate,
  CERT_WIDTH,
  CERT_HEIGHT,
} from "./templates/certificate.tsx";
import type { CertificateProps } from "./types.ts";

export async function renderCertificateSVG(
  props: CertificateProps,
): Promise<string> {
  const fonts = await loadFonts();

  const svg = await satori(CertificateTemplate(props), {
    width: CERT_WIDTH,
    height: CERT_HEIGHT,
    fonts,
  });

  return svg;
}
