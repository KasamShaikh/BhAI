import {
  Bot,
  Building2,
  Compass,
  Database,
  Lightbulb,
  MessageSquareText,
  PenLine,
  ShieldCheck,
  Sparkles,
  type LucideIcon,
} from "lucide-react";

const icons: Record<string, LucideIcon> = {
  Bot,
  Building2,
  Compass,
  Database,
  Lightbulb,
  MessageSquareText,
  PenLine,
  ShieldCheck,
  Sparkles,
};

export const getIcon = (name: string): LucideIcon => icons[name] ?? Sparkles;
