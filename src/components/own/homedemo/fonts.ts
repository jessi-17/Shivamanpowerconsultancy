import { Archivo, Mukta_Mahee, Source_Sans_3 } from "next/font/google";

// Demo-only fonts (the rest of the site keeps Manrope/Inter).
// Archivo: sturdy grotesque for headings. Source Sans 3: very readable body text.
// Mukta Mahee: Gurmukhi for the Punjabi line.
export const displayFont = Archivo({
  subsets: ["latin"],
  variable: "--demo-display",
  display: "swap",
});

export const bodyFont = Source_Sans_3({
  subsets: ["latin"],
  variable: "--demo-body",
  display: "swap",
});

export const punjabiFont = Mukta_Mahee({
  subsets: ["gurmukhi"],
  weight: ["500", "600"],
  variable: "--demo-pa",
  display: "swap",
});

export const fontVars = `${displayFont.variable} ${bodyFont.variable} ${punjabiFont.variable}`;
