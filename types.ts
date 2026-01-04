export interface NavItem {
    label: string;
    href: string;
}

export interface Feature {
    title: string;
    description: string;
    icon: React.ReactNode;
}

export interface Step {
    number: number;
    title: string;
    description: string;
}

export interface PricingPlan {
    name: string;
    price: string;
    period?: string;
    features: string[];
    isPopular?: boolean;
    cta: string;
}

export interface FAQItem {
    question: string;
    answer: string;
}

export interface FooterLink {
    label: string;
    href: string;
}

export interface FooterSection {
    title: string;
    links: FooterLink[];
}
