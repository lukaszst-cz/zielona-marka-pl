import type { Metadata } from "next";
import "./administrator.css";
import { SiteHeader, SiteFooter } from "../SiteChrome";

export const metadata: Metadata = {
  title: "Panel administratora",
  robots: { index: false, follow: false },
};

export default function StudioLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <><SiteHeader />{children}<SiteFooter /></>;
}
