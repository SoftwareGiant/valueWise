import { Geist, Geist_Mono, Inter, Playfair_Display } from "next/font/google";
import localFont from "next/font/local";
import { Toaster } from "react-hot-toast";
import AccessibilityWidget from "@/components/accessibility/AccessibilityWidget";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});
const geistInter = Inter({ subsets: ["latin"], variable: "--font-body" });
const geistPlayfair = Playfair_Display({ subsets: ["latin"], variable: "--font-heading" });
// Only downloaded when a visitor turns on "Dyslexic Font".
const openDyslexic = localFont({
  src: [
    { path: "./fonts/opendyslexic-latin-400-normal.woff2", weight: "400" },
    { path: "./fonts/opendyslexic-latin-700-normal.woff2", weight: "700" },
  ],
  variable: "--font-dyslexic",
  preload: false,
});

export const metadata = {
  title: {
    default: "Valuewise Investment Managers LLP",
    template: "%s | ValueWise",
  },

  description:
    "Valuewise Investment Managers LLP is a SEBI-registered Category III AIF focused on long-short equity strategies.",

  icons: {
    icon: "/favicon.ico",      
    shortcut: "/favicon.ico",   // optional
   
  },

  openGraph: {
    title: "Valuewise Investment Managers LLP",
    description:
      "Discover disciplined, research-driven investment strategies with ValueWise.",
    images: [
      {
        url: "/mainlogo.png",
        width: 1200,
        height: 630,
      },
    ],
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${geistInter.variable} ${geistPlayfair.variable} ${openDyslexic.variable} h-full antialiased`}
    > 
      <body className="min-h-full flex flex-col">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-white focus:px-4 focus:py-2 focus:text-black focus:outline-none focus:ring-2 focus:ring-[#1EA64B]"
        >
          Skip to main content
        </a>
        {children}
        <AccessibilityWidget />
        <Toaster
          position="top-center"
          toastOptions={{
            duration: 3500,
            style: {
              background: "rgba(4, 26, 24, 0.94)",
              color: "#E8FFF0",
              border: "1px solid rgba(30, 166, 75, 0.28)",
              borderRadius: "9999px",
              padding: "14px 18px",
              boxShadow: "0 20px 60px rgba(0, 0, 0, 0.35)",
              backdropFilter: "blur(16px)",
            },
            success: {
              iconTheme: {
                primary: "#1EA64B",
                secondary: "#041A18",
              },
            },
            error: {
              style: {
                border: "1px solid rgba(249, 115, 22, 0.28)",
                color: "#FFE7D6",
              },
              iconTheme: {
                primary: "#F97316",
                secondary: "#2A140B",
              },
            },
          }}
        />
      </body>
    </html>
  );
}
