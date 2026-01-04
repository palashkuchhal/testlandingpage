import React from "react";
import { HERO_CONTENT } from "../constants";
import Button from "./Button";

const Hero: React.FC = () => {
  return (
    <section className="relative pt-40 pb-20 lg:pt-48 lg:pb-28 overflow-hidden bg-background-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <div className="flex justify-center -space-x-3 mb-8">
          {HERO_CONTENT.avatars.map((src, index) => (
            <img
              key={index}
              alt={`User ${index + 1}`}
              className="w-10 h-10 rounded-full border-2 border-white object-cover"
              src={src}
            />
          ))}
          <div className="w-10 h-10 rounded-full border-2 border-white bg-gray-100 flex items-center justify-center text-xs font-bold text-gray-600">
            {HERO_CONTENT.usersCount}
          </div>
        </div>

        <h1
          className="text-5xl md:text-7xl font-extrabold tracking-tight text-gray-900 mb-6 text-balance"
          dangerouslySetInnerHTML={{
            __html: HERO_CONTENT.title.replace(
              "website builder",
              'website builder <br class="hidden md:block"/>'
            ),
          }}
        />

        <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-600 mb-10 text-balance">
          {HERO_CONTENT.subtitle}
        </p>

        <div className="flex flex-col sm:flex-row justify-center gap-4 mb-16">
          <Button variant="primary" as="a" href="/signup?plan=None">
            Get Started
          </Button>
        </div>

        <div className="relative max-w-5xl mx-auto mt-8">
          <div className="bg-charcoal rounded-none p-2 shadow-2xl border border-gray-200">
            <img
              alt="Dashboard Interface"
              className="w-full h-auto border-t border-gray-700 rounded-none opacity-90"
              src={"/linklinedemo.png"}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
