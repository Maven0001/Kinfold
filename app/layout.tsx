import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Kinfold — care for your parents together",
  description:
    "Medication reminders, check-ins and shared costs for families caring for a parent from afar.",
};

export const viewport: Viewport = {
  themeColor: "#0F5C55",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${jakarta.variable} h-full antialiased`}>
      <body className="min-h-full font-sans">
        {/* Mobile-first shell: full width on phones, a phone-sized column on desktop */}
        <div className="mx-auto flex min-h-dvh w-full max-w-[430px] flex-col bg-canvas shadow-[0_0_40px_rgba(0,0,0,0.06)]">
          {children}
        </div>
      </body>
    </html>
  );
}
