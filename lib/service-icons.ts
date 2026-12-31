import type { LucideIcon } from "lucide-react";
import {
  Bot,
  Brain,
  Brush,
  Code2,
  FileText,
  Globe,
  Layers,
  LineChart,
  Megaphone,
  Search,
  Share2,
  Sparkles,
  Target,
  TestTube2,
  UsersRound,
  Workflow,
  Zap,
} from "lucide-react";

export const serviceIconBySlug: Record<string, LucideIcon> = {
  "digital-marketing-paid-ads": Megaphone,
  "social-media-management": Share2,
  seo: Search,
  "website-ecommerce-design": Globe,
  "branding-business-naming": Sparkles,
  "graphic-design-3d-modelling": Brush,
  "content-writing": FileText,
  "full-stack-web-development": Layers,
  "nextjs-development": Code2,
  "hire-developers": UsersRound,
  "qa-test-automation": TestTube2,
  "ai-chatbots-whatsapp-automation": Bot,
  "ai-development-integration": Brain,
  "gohighlevel-crm": Target,
  "n8n-automation": Zap,
  "ai-lead-generation-outreach": Target,
};

export const decorativeIcons = {
  chart: LineChart,
  workflow: Workflow,
};