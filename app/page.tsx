import type { Metadata } from "next";
import { ClearHome } from "./ClearHome";
export const metadata: Metadata = {title: "Strony internetowe i modernizacja dla firm", description: "Tworzenie i modernizacja stron internetowych dla firm z Marek, Warszawy i okolic. Strony firmowe, opieka WWW, wycena i prosty kontakt z klientem.", alternates:{canonical:"/",languages:{pl:"/",en:"/en","x-default":"/"}}};
export default function Home() {return <ClearHome />;}
