"use client";

import { useSyncExternalStore, type ReactNode } from "react";
import { launchOffer } from "./launch-offer";

const subscribe = (notify: () => void) => {
  const timer = setInterval(notify, 60_000);
  return () => clearInterval(timer);
};
const isActive = () => Date.now() < launchOffer.endsAt;

/** Ukrywa ofertę po terminie także wtedy, gdy HTML pochodzi z pamięci podręcznej. */
export default function LaunchOfferGate({ children, fallback = null }: { children: ReactNode; fallback?: ReactNode }) {
  return useSyncExternalStore(subscribe, isActive, isActive) ? children : fallback;
}
