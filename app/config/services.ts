import { Activity, Shield, Wind, Wrench, type LucideIcon } from "lucide-react";

export type ServiceIconKey = "wrench" | "activity" | "shield" | "wind";

export type ServiceItem = {
  icon: ServiceIconKey;
  title: string;
  text: string;
};

export const serviceIconMap: Record<ServiceIconKey, LucideIcon> = {
  wrench: Wrench,
  activity: Activity,
  shield: Shield,
  wind: Wind,
};

export const services: ServiceItem[] = [
  {
    icon: "wrench",
    title: "General Servicing",
    text: "Oil changes, filter replacements, and scheduled mileage maintenance.",
  },
  {
    icon: "activity",
    title: "Engine Diagnostics",
    text: "Advanced computer diagnostics to find and fix the root of the problem.",
  },
  {
    icon: "shield",
    title: "Brake & Suspension",
    text: "Keep your family safe with professional brake pad and rotor replacements.",
  },
  {
    icon: "wind",
    title: "Aircond Servicing",
    text: "Comprehensive A/C checks and gas top-ups to beat the Malaysian heat.",
  },
];
