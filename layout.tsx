import "./globals.css";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Smart Weekly Planner",
  description: "Plan your week with drag-and-drop tasks!",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
