import type { LucideIcon } from "lucide-react";
import {
  Box,
  ClipboardList,
  Code2,
  FileText,
  Globe,
  Layers,
  LineChart,
  MessageSquare,
  Palette,
  Puzzle,
  Search,
  Settings,
  Shield,
  Smartphone,
  Sparkles,
  Target,
  Wrench,
  Zap,
} from "lucide-react";

const ICONS: LucideIcon[] = [
  Sparkles,
  Target,
  ClipboardList,
  Globe,
  LineChart,
  Shield,
  Zap,
  Puzzle,
  Code2,
  Palette,
  FileText,
  Settings,
  Search,
  MessageSquare,
  Smartphone,
  Box,
  Wrench,
  Layers,
];

export function deliverableIconAt(index: number): LucideIcon {
  return ICONS[index % ICONS.length]!;
}