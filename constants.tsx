import React from "react";
import {
  Feature,
  Step,
  PricingPlan,
  FAQItem,
  FooterSection,
  NavItem,
} from "./types";

// Company Info
export const BRAND_NAME = "LinkLine";
export const BRAND_TAGLINE = "Making the web simple again.";

// Navigation
export const NAV_ITEMS: NavItem[] = [
  { label: "Features", href: "#features" },
  { label: "How it Works", href: "#how-it-works" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQs", href: "#faqs" },
];

// Hero Section
export const HERO_CONTENT = {
  title: "Engage on LinkedIn. Actually get leads.",
  subtitle:
    "Generate authentic, engaging responses in 3 seconds. Built for agency owners who have better things to do.",
  usersCount: "+2k",
  avatars: [
    "https://lh3.googleusercontent.com/aida-public/AB6AXuDVRel2lbiNY64QcpWJ5TAbmLI2d3KQBfWmlAuhSytanys1nBt771znCaQu378JHQbspPNKa4HPyZ8NGGqxHBl9YKaF7SDnhIWjHNjL641RyhUbkSLvLCYxLrwmMKEXNkx09gH_bWiy2sT7F8S6namTLlCRMCevBEnliGZHKjJXTxTStYJc9Gv_fC1WQV3qFeZf02JflnHrZxCwLZ_b9Cntvwky5UAUvDtaPEelg4kBJKaySkWWxkJgOCWdd2nnO79ETGQIhnPIDw",
    "https://lh3.googleusercontent.com/aida-public/AB6AXuDe2jwglXtgyHGgva6BWw7g1Jvb7SqPIS4CBMPk58T3BkkORo6gv3HNcrwJrhRejT9RS6BkCjc0JyA4miDa5mjF3f8MyAgPBypMuEFtgsXYV5RMf0rtIWtUus3uNcOQEMmpkhAQ0VicQCyVik5sQOEEA0cbRp1eBUgDR7kjNY2NcT2qu31NkcQ6ui8xhMNwZYYj3THyxy0gamc53RrLozSCle40j0TmdZbcf9pOzLisypK9EaIJNeZ6vFMuqO0vyvASlU-6imDyTw",
    "https://lh3.googleusercontent.com/aida-public/AB6AXuBJo_MmygMdLr98mRX0L4PCdOTDbve7BeBBHrOg3KOvM0lghMDUtq-MMg9gEDxtBHBdpxSbhYhGrsS7l_KrEzvZZ-4WvftT3pDXeehJb2ymqyyO19kF8vvYXXvvrTkxQl9RsElugakGTgD4Ixh3c-NDj0UpGtXCTD0JtuUYH6fr4n3v1Ue98p5l52gLM7JTfBQJWmbnMD6LMFoHIwbiYBj9H9BTCYMfvsl88UhmhV4kdTBy331nFVWVgg_5trwDKn97wKaovkCQHA",
    "https://lh3.googleusercontent.com/aida-public/AB6AXuAtrXhsL9Iex_g_y1Kv9RD9H5YzOY3xbprX7qEKdUDaPIkKQxcI4jtNhlRD2G-JUEV83iEt3KyknOQbUSIfoRxXkq4kBnhgGoHBtUvUZHZ6fgIRK4ceX5VICR4bjQs8G8Dde1pNdD_jRB527XZS72vuiQ72kBvzxdAyRnMEqrZI7qrx-N7z9BG2YC7k1j8l32zZiJz_rgq1UfeG1S5duVd7v4t4hukFMuXW0NeBz6LBH3K-dxOiBT3Z7s4auLWxURL8-dBQh8pCjQ",
  ],
};

// Features Section
export const FEATURES_CONTENT = {
  title: "Built for Agency Owners",
  subtitle:
    "Everything you need to dominate LinkedIn without the time investment.",
};

export const FEATURES: Feature[] = [
  {
    title: "Lightning Fast Generation",
    description:
      "AI-powered comments in under 3 seconds. Never stare at a blank comment box again.",
    icon: (
      <svg
        className="w-6 h-6 text-primary group-hover:text-charcoal"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          d="M13 10V3L4 14h7v7l9-11h-7z"
          strokeLinecap="square"
          strokeLinejoin="miter"
          strokeWidth="2"
        ></path>
      </svg>
    ),
  },
  {
    title: "AI Powered",
    description:
      "Let our advanced AI handle the boring stuff. Generate layouts, copy, and images in seconds.",
    icon: (
      <svg
        className="w-6 h-6 text-primary group-hover:text-charcoal"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
          strokeLinecap="square"
          strokeLinejoin="miter"
          strokeWidth="2"
        ></path>
      </svg>
    ),
  },
  {
    title: "Drag & Drop",
    description:
      "A strictly intuitive interface that gives you full control over every pixel without writing code.",
    icon: (
      <svg
        className="w-6 h-6 text-primary group-hover:text-charcoal"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z"
          strokeLinecap="square"
          strokeLinejoin="miter"
          strokeWidth="2"
        ></path>
      </svg>
    ),
  },
];

// How It Works
export const HOW_IT_WORKS_STEPS: Step[] = [
  {
    number: 1,
    title: "Connect",
    description:
      "Link your data sources or start from scratch with our templates.",
  },
  {
    number: 2,
    title: "Customize",
    description:
      "Use our AI tools to refine the design and content to match your brand.",
  },
  {
    number: 3,
    title: "Publish",
    description:
      "Go live with a single click. We handle hosting and scaling for you.",
  },
];

// Pricing
export const PRICING_CONTENT = {
  title: "Simple Pricing",
  subtitle: "No credit card required. Cancel anytime.",
};

export const PRICING_PLANS: PricingPlan[] = [
  {
    name: "Starter",
    price: "$0",
    features: ["1 Project", "Basic Analytics", "Community Support"],
    cta: "Get Started",
  },
  {
    name: "Pro",
    price: "$29",
    period: "/mo",
    features: [
      "Unlimited Projects",
      "Advanced Analytics",
      "Priority Support",
      "Custom Domains",
    ],
    isPopular: true,
    cta: "Get Started",
  },
  {
    name: "Enterprise",
    price: "Custom",
    features: [
      "Dedicated Server",
      "SLA Agreement",
      "Dedicated Account Manager",
    ],
    cta: "Get Started",
  },
];

// FAQs
export const FAQ_ITEMS: FAQItem[] = [
  {
    question: "Is there a free trial available?",
    answer:
      "Yes, you can try our Pro plan for 14 days with no commitment. No credit card required to start.",
  },
  {
    question: "Can I change my plan later?",
    answer:
      "Absolutely. You can upgrade or downgrade your plan at any time from your dashboard.",
  },
  {
    question: "What about data security?",
    answer:
      "We take security seriously. All data is encrypted at rest and in transit using enterprise-grade protocols.",
  },
];

// Footer
export const FOOTER_SECTIONS: FooterSection[] = [
  {
    title: "Product",
    links: [
      { label: "Features", href: "#" },
      { label: "Integrations", href: "#" },
      { label: "Pricing", href: "#" },
      { label: "Changelog", href: "#" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Documentation", href: "#" },
      { label: "API Reference", href: "#" },
      { label: "Community", href: "#" },
      { label: "Blog", href: "#" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "#" },
      { label: "Careers", href: "#" },
      { label: "Legal", href: "#" },
      { label: "Contact", href: "#" },
    ],
  },
];
