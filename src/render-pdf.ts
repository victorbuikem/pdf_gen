import { Resvg } from "@resvg/resvg-js";
import PDFDocument from "pdfkit";

export async function renderPDF(svgString: string): Promise<Buffer> {
  // Rasterize SVG to high-res PNG
  const resvg = new Resvg(svgString, {
    dpi: 300,
    fitTo: { mode: "width", value: 2480 },
  });
  const pngBuffer = resvg.render().asPng();

  // Create PDF (A4 landscape, no margins)
  const doc = new PDFDocument({
    layout: "landscape",
    size: "A4",
    margin: 0,
  });

  const chunks: Buffer[] = [];
  doc.on("data", (chunk: Buffer) => chunks.push(chunk));

  // Embed PNG full-page
  doc.image(pngBuffer, 0, 0, {
    width: doc.page.width,
    height: doc.page.height,
  });

  doc.end();

  return new Promise((resolve) => {
    doc.on("end", () => resolve(Buffer.concat(chunks)));
  });
}
