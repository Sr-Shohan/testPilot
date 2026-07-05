import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://testpilot.dev"),
  title: {
    default: "TestPilot — QA skills for AI coding agents",
    template: "%s · TestPilot",
  },
  description:
    "Browse expert QA automation skills for Cursor, Claude Code, Copilot, Windsurf, and more. Download SKILL.md files and install with one command.",
  keywords: [
    "QA",
    "testing",
    "automation",
    "Playwright",
    "Cypress",
    "AI coding agents",
    "Cursor",
    "Claude Code",
    "skills",
  ],
  openGraph: {
    title: "TestPilot — QA skills for AI coding agents",
    description:
      "Browse expert testing skills for Cursor, Claude Code, Copilot, and more.",
    type: "website",
  },
};

// Applied before hydration to avoid a light/dark flash.
const themeScript = `
(function () {
  try {
    var stored = localStorage.getItem('theme');
    var isDark = stored ? stored === 'dark' : true;
    document.documentElement.classList.toggle('dark', isDark);
  } catch (e) {
    document.documentElement.classList.add('dark');
  }
})();
`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable} dark`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-screen font-sans">
        <div className="flex min-h-screen flex-col">
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
