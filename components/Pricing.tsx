import React from "react";
import { PRICING_CONTENT, PRICING_PLANS } from "../constants";
import Button from "./Button";

const Pricing: React.FC = () => {
  return (
    <section id="pricing" className="py-24 bg-background-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            {PRICING_CONTENT.title}
          </h2>
          <p className="text-lg text-gray-600">{PRICING_CONTENT.subtitle}</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8 items-start">
          {PRICING_PLANS.map((plan, index) => (
            <div
              key={index}
              className={`p-8 bg-white relative ${
                plan.isPopular
                  ? "border-2 border-primary"
                  : "border border-gray-200"
              }`}
            >
              {plan.isPopular && (
                <div className="absolute top-0 right-0 bg-primary text-charcoal text-xs font-bold px-3 py-1 uppercase tracking-wide">
                  Popular
                </div>
              )}
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                {plan.name}
              </h3>
              <div className="text-4xl font-extrabold text-charcoal mb-6">
                {plan.price}
                {plan.period && (
                  <span className="text-base font-normal text-gray-500">
                    {plan.period}
                  </span>
                )}
              </div>
              <ul className="space-y-4 mb-8 text-gray-600">
                {plan.features.map((feature, fIndex) => (
                  <li key={fIndex} className="flex items-center">
                    <svg
                      className="w-5 h-5 text-primary mr-3"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        d="M5 13l4 4L19 7"
                        strokeLinecap="square"
                        strokeLinejoin="miter"
                        strokeWidth="2"
                      ></path>
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>
              <Button
                fullWidth
                variant="primary"
                as="a"
                href={`/signup?plan=${plan.name}`}
              >
                {plan.cta}
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;
