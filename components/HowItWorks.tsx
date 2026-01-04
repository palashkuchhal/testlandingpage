import React from "react";
import { HOW_IT_WORKS_STEPS } from "../constants";

const HowItWorks: React.FC = () => {
  return (
    <section
      id="how-it-works"
      className="py-24 bg-surface-light border-y border-gray-100"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            How it works
          </h2>
        </div>
        <div className="relative">
          <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 bg-gray-200 -translate-y-1/2 z-0"></div>
          <div className="grid md:grid-cols-3 gap-12 relative z-10">
            {HOW_IT_WORKS_STEPS.map((step) => (
              <div
                key={step.number}
                className="bg-charcoal p-8 border border-gray-700 text-center"
              >
                <div className="w-10 h-10 bg-primary text-charcoal font-bold text-lg flex items-center justify-center mx-auto mb-6">
                  {step.number}
                </div>
                <h3 className="text-xl font-bold text-white mb-2">
                  {step.title}
                </h3>
                <p className="text-gray-300">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
