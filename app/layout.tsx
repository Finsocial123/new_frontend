import type React from "react";
import "@/app/globals.css";
import { Inter } from "next/font/google";

import { ReduxProvider } from "@/providers/ReduxProvider";
import { ThemeProvider } from "@/components/theme-provider";
import LoadingScreen from "@/components/LoadingScreen";
import FloatingHeader from "@/components/FloatingHearder";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "Finsocial Digital Systems",
  keywords:
    "AI, HindAI, Financial Management, Artificial Intelligence, FinTech",
  description: "Revolutionizing financial management with AI-powered insights",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/logo.png", type: "image/png" },
    ],
    apple: { url: "/logo.png", type: "image/png" },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark" style={{ colorScheme: "dark" }}>
      <body className={`${inter.className} bg-background text-foreground`}>
        <ReduxProvider>
          <ThemeProvider
            attribute="class"
            defaultTheme="dark"
            enableSystem={false}
            storageKey="theme"
          >
            <FloatingHeader />
            {children}
          </ThemeProvider>
        </ReduxProvider>
      </body>
    </html>
  );
}
