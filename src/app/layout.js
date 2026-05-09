import { Geist, Geist_Mono, Inter, Playfair_Display } from "next/font/google";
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

export const metadata = {
  title: {
    default: "ValueWise Advisory LLP",
    template: "%s | ValueWise",
  },

  description:
    "ValueWise Advisory LLP is a SEBI-registered Category III AIF focused on long-short equity strategies.",

  icons: {
    icon: "/favicon.ico",      
    shortcut: "/favicon.ico",   // optional
   
  },

  openGraph: {
    title: "ValueWise Advisory LLP",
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
      className={`${geistSans.variable} ${geistMono.variable} ${geistInter.variable} ${geistPlayfair.variable} h-full antialiased`}
    > 
      <body className="min-h-full flex flex-col">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-white focus:px-4 focus:py-2 focus:text-black focus:outline-none focus:ring-2 focus:ring-[#1EA64B]"
        >
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
