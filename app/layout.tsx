import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-space-grotesk", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL("https://israeljanotieno.com"),
  title: "Israel Jan. Otieno | Systems & Automation Specialist",
  description:
    "Enterprise-grade systems, CRM architecture, workflow automation, digital operations, and data-driven solutions for scaling businesses.",
  keywords: [
    "Systems Automation Specialist",
    "CRM Architecture",
    "Workflow Automation",
    "Digital Operations",
    "Revenue Operations",
    "Israel Jan Otieno"
  ],
  openGraph: {
    title: "Israel Jan. Otieno | Systems & Automation Specialist",
    description: "Building scalable business systems, CRM ecosystems, automations, and dashboards that eliminate bottlenecks.",
    type: "website",
    locale: "en_US"
  },
  twitter: {
    card: "summary_large_image",
    title: "Israel Jan. Otieno | Systems & Automation Specialist",
    description: "CRM Architecture • Workflow Automation • Digital Operations • Data-Driven Solutions"
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body>{children}</body>
    </html>
  );
}
