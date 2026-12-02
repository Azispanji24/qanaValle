export type Language = 'id' | 'en';

export interface LocalizedText {
  id: string;
  en: string;
}

export type ProjectCategoryKey =
  | 'all'
  | 'interactive'
  | 'business'
  | 'landing'
  | 'portfolio';

export interface ServiceItem {
  id: string;
  code: string;
  iconName:
    | 'Code2'
    | 'Rocket'
    | 'Building2'
    | 'Sparkles'
    | 'Users'
    | 'Layers'
    | 'Box'
    | 'RefreshCw';
  title: LocalizedText;
  shortTag: LocalizedText;
  description: LocalizedText;
  idealFor: LocalizedText;
  deliverables: {
    id: string[];
    en: string[];
  };
  whatsappPrompt: LocalizedText;
}

export interface ProjectItem {
  id: string;
  title: string;
  categoryKey: Exclude<ProjectCategoryKey, 'all'>;
  categoryLabel: LocalizedText;
  summary: LocalizedText;
  description: LocalizedText;
  technologies: string[];
  features: {
    id: string[];
    en: string[];
  };
  screenshot: string;
  screenshotAlt: LocalizedText;
  liveUrl?: string;
  status: 'live' | 'verified-local';
  statusLabel: LocalizedText;
  yearNote: string;
}

export interface ProcessStep {
  number: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  description: LocalizedText;
  output: LocalizedText;
}

export interface PricingFactor {
  id: string;
  title: LocalizedText;
  description: LocalizedText;
  exampleRange: LocalizedText;
}
