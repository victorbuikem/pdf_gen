export type Awards =
  | "PLATINUM_CERTIFICATE"
  | "GOLD_CERTIFICATE"
  | "BLUE_GARNET_AND_GOLD_CERTIFICATE"
  | "AFRICA_ICON_BLUE_GARNET";

export interface CertificateTheme {
  title: string;
  accentColor: string;
  authCodePrefix: string;
}

export const THEMES: Record<Awards, CertificateTheme> = {
  PLATINUM_CERTIFICATE: {
    title: "Platinum Certificate of Recognition",
    accentColor: "#8B8680",
    authCodePrefix: "NESA-PLAT",
  },
  GOLD_CERTIFICATE: {
    title: "Gold Certificate of Recognition",
    accentColor: "#D4A843",
    authCodePrefix: "NESA-GOLD",
  },
  BLUE_GARNET_AND_GOLD_CERTIFICATE: {
    title: "Blue Garnet & Gold Certificate of Recognition",
    accentColor: "#1B3A5C",
    authCodePrefix: "NESA-GARNET",
  },
  AFRICA_ICON_BLUE_GARNET: {
    title: "Africa Icon Blue Garnet Certificate",
    accentColor: "#2C4A6E",
    authCodePrefix: "NESA-ICON",
  },
};

export interface CertificateProps {
  recipientName: string;
  authCode: string;
  qrDataUrl: string;
  theme: CertificateTheme;
}
