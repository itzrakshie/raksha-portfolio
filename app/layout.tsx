import "@fontsource-variable/bricolage-grotesque/wdth.css";
import "@fontsource-variable/instrument-sans";
import "./globals.css";
import type { Metadata, Viewport } from "next";
export const metadata: Metadata = { title: "Sree Raksha S P | Software engineer", description: "Backend, distributed systems, cloud and applied AI. Play with the projects of Sree Raksha S P, Bangalore." };
export const viewport: Viewport = { themeColor: "#170f3a" };
export default function Layout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}
