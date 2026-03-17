"use client";

import { useState, useRef, useEffect } from "react";
import IntakeScreen from "@/components/IntakeScreen";
import LandingScreen from "@/components/LandingScreen";

export type Screen = "landing" | "intake";

export default function Home() {
  const [screen, setScreen] = useState<Screen>("landing");
  return screen === "landing"
    ? <LandingScreen onStart={() => setScreen("intake")} />
    : <IntakeScreen />;
}
