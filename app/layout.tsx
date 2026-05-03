import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CodeGuard – Student Code Plagiarism Detector",
  description: "Detect code plagiarism in programming assignments. Compare student submissions against GitHub, Stack Overflow, and each other."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="cbe250db-ccfd-4d48-ac8d-94354cc4bfdf"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
