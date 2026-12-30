import type { Metadata } from "next";
import { ClearHome } from "./ClearHome";
export const metadata: Metadata = {title: "Strony internetowe i modernizacja dla firm", description: "Strony internetowe dla małych firm z Marek, Warszawy i okolic. Cała oferta w jednym miejscu: usługi, realizacje, ceny i kontakt. Pierwszy ekran zobaczysz za darmo.", alternates:{canonical:"/",languages:{pl:"/",en:"/en","x-default":"/"}}};
export default function Home() {return <ClearHome />;}
