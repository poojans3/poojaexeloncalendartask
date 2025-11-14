import Home from "./page"; // your existing planner
import { Metadata } from "next";

// Open Graph and SEO info
export const metadata: Metadata = {
  title: "Smart Weekly Planner",
  description: "Plan your week with drag-and-drop tasks!",
  openGraph: {
    title: "Smart Weekly Planner",
    description: "Plan your week efficiently with drag-and-drop tasks!",
    images: ["/og-image.png"], // optional
    type: "website",
  },
};

export default function CalendarPage() {
  // You can fetch server-side data here if needed
  const initialTasks = {}; // leave empty for now

  return <Home />; // uses your existing planner
}
