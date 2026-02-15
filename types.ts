export interface Feature {
  title: string;
  description: string;
  icon: string;
}

export interface PricingPlan {
  id: string;
  name: string;
  price: number;
  features: string[];
  missingFeatures?: string[];
  recommended?: boolean;
  buttonText: string;
  checkoutUrl?: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}