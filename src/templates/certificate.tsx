import type { CertificateProps } from "../types.ts";

export const CERT_WIDTH = 2480;
export const CERT_HEIGHT = 1754;

export function CertificateTemplate({
  recipientName,
  authCode,
  qrDataUrl,
  theme,
}: CertificateProps) {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        width: CERT_WIDTH,
        height: CERT_HEIGHT,
        backgroundColor: "#f5f5f0",
        border: `8px solid ${theme.accentColor}`,
        padding: 120,
        fontFamily: "Inter",
        position: "relative",
      }}
    >
      {/* Title */}
      <div
        style={{
          display: "flex",
          fontSize: 64,
          fontWeight: 700,
          color: theme.accentColor,
          textAlign: "center",
          textTransform: "uppercase",
          letterSpacing: 4,
        }}
      >
        {theme.title}
      </div>

      {/* Subtitle */}
      <div
        style={{
          display: "flex",
          fontSize: 28,
          color: "#555",
          marginTop: 40,
        }}
      >
        Awarded by the New Education Standard Award Africa 2025
      </div>

      {/* Presented to */}
      <div
        style={{
          display: "flex",
          fontSize: 24,
          color: "#888",
          marginTop: 60,
          fontStyle: "italic",
        }}
      >
        Presented to
      </div>

      {/* Recipient Name */}
      <div
        style={{
          display: "flex",
          fontSize: 72,
          fontWeight: 700,
          color: "#222",
          marginTop: 20,
          textAlign: "center",
          maxWidth: 1600,
        }}
      >
        {recipientName}
      </div>

      {/* Award description */}
      <div
        style={{
          display: "flex",
          fontSize: 28,
          color: "#444",
          textAlign: "center",
          maxWidth: 1000,
          marginTop: 40,
        }}
      >
        For Excellence in Advancing Education Across Africa
      </div>

      {/* Auth code */}
      <div
        style={{
          display: "flex",
          fontSize: 20,
          color: "#666",
          marginTop: 60,
        }}
      >
        {`Global Authentication Code: ${authCode}`}
      </div>

      {/* Signature */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          marginTop: 40,
        }}
      >
        <div style={{
          fontSize: 36, fontStyle: "italic", color: "#333",
          display: "flex",

        }}>
          David Santos
        </div>
        <div style={{
          fontSize: 18, color: "#888", marginTop: 8,
          display: "flex",
        }}>
          Founder & Convener
        </div>
      </div>

      {/* Validity */}
      <div
        style={{
          fontSize: 16,
          color: "#999",
          marginTop: 30,
          display: "flex",
        }}
      >
        Valid for one (1) year. Verify authenticity at https://verify.nesa.africa
      </div>

      {/* QR Code — bottom right */}
      <img
        src={qrDataUrl}
        width={160}
        height={160}
        style={{
          position: "absolute",
          right: 120,
          bottom: 120,
          display: "flex",
        }}
      />
    </div>
  );
}
