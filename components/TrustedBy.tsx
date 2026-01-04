import React from "react";

const TrustedBy: React.FC = () => {
  return (
    <section className="py-10 border-y border-gray-100 bg-surface-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-center text-sm font-semibold text-gray-500 uppercase tracking-wider mb-6">
          Trusted by innovative teams
        </p>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 items-center opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
          <div className="flex justify-center">
            <h3 className="text-xl font-bold text-charcoal">ACME</h3>
          </div>
          <div className="flex justify-center">
            <h3 className="text-xl font-bold text-charcoal italic">Quantum</h3>
          </div>
          <div className="flex justify-center">
            <h3 className="text-xl font-bold text-charcoal font-serif">Echo</h3>
          </div>
          <div className="flex justify-center">
            <h3 className="text-xl font-bold text-charcoal tracking-widest">
              NEXUS
            </h3>
          </div>
          <div className="flex justify-center">
            <h3 className="text-xl font-bold text-charcoal font-mono">
              Globex
            </h3>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrustedBy;
