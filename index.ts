import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

import { generateAuthCode } from "./src/auth-code.ts";
import { generateQRCodeDataURL } from "./src/qr-code.ts";
import { renderCertificateSVG } from "./src/render-svg.ts";
import { renderPDF } from "./src/render-pdf.ts";
import { THEMES, type Awards } from "./src/types.ts";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// --- Config (swap these for real data) ---

const RECIPIENT_NAME = "John Doe";
const AWARD_TYPE: Awards = "PLATINUM_CERTIFICATE";
const OUTPUT_PATH = path.join(__dirname, "output-certificate.pdf");

// --- Pipeline ---

const theme = THEMES[AWARD_TYPE];
const authCode = generateAuthCode(AWARD_TYPE);
const qrDataUrl = await generateQRCodeDataURL(authCode);

console.log("Rendering SVG...");
const svg = await renderCertificateSVG({
  recipientName: RECIPIENT_NAME,
  authCode,
  qrDataUrl,
  theme,
});

console.log("Converting to PDF...");
const pdfBuffer = await renderPDF(svg);

fs.writeFileSync(OUTPUT_PATH, pdfBuffer);
console.log(`Certificate generated: ${OUTPUT_PATH}`);
console.log(`Auth code: ${authCode}`);
console.log(`QR encodes: https://verify.nesa.africa?code=${encodeURIComponent(authCode)}`);
