import QRCode from "qrcode";

export async function generateQRCodeDataURL(
  authCode: string,
): Promise<string> {
  const verifyUrl = `https://verify.nesa.africa?code=${encodeURIComponent(authCode)}`;

  return QRCode.toDataURL(verifyUrl, {
    width: 200,
    margin: 1,
    color: { dark: "#000000", light: "#ffffff" },
    errorCorrectionLevel: "M",
  });
}
