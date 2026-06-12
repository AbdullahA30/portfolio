import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Abdullah Syed-Ali | Data Analyst, ML & AI Developer",
  description:
    "Computer Engineering student at York University building data-driven, intelligent systems with Python, machine learning, computer vision, and cloud technologies. Internship-ready portfolio showcasing analytics dashboards, ML perception, and full-stack projects.",
  keywords: [
    "Abdullah Syed-Ali",
    "Data Analyst",
    "Machine Learning",
    "AI",
    "Cloud",
    "Computer Engineering",
    "York University",
    "Lassonde",
    "Internship",
    "Python",
    "PyTorch",
    "AWS",
  ],
  authors: [{ name: "Abdullah Syed-Ali" }],
  openGraph: {
    title: "Abdullah Syed-Ali | Data Analyst, ML & AI Developer",
    description:
      "Computer Engineering student building data, ML, and cloud projects with measurable impact.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-navy-950 text-gray-200 antialiased selection:bg-accent-cyan/30 selection:text-white">
        {children}
      </body>
    </html>
  );
}
