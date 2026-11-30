import type { LucideIcon } from "lucide-react";
import {
  Bot,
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
  "custom-web-apps-saas": Layers,
  "qa-test-automation": TestTube2,
  "ai-chatbots-whatsapp-automation": Bot,
  "api-backend-development": Code2,
  "gohighlevel-crm": Target,
  "n8n-automation": Zap,
};

export const decorativeIcons = {
  chart: LineChart,
  workflow: Workflow,
};