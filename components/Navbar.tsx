import React, { useState } from "react";
import { BRAND_NAME, NAV_ITEMS } from "../constants";

const Navbar: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="fixed top-0 w-full z-50 p-4 md:p-6 flex flex-col items-center gap-2 pointer-events-none">
      <nav className="w-full max-w-4xl bg-white/90 backdrop-blur-md shadow-lg border border-gray-200 pointer-events-auto rounded-[14px]">
        <div className="px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div
              className="flex-shrink-0 flex items-center gap-2 cursor-pointer"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            >
              <div className="w-8 h-8 bg-primary flex items-center justify-center text-charcoal font-bold text-xl">
                {BRAND_NAME.charAt(0)}
              </div>
              <span className="font-bold text-xl tracking-tight text-gray-900">
                {BRAND_NAME}
              </span>
            </div>
            <div className="hidden md:flex flex-1 justify-center space-x-8 items-center">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="text-sm font-medium text-gray-600 hover:text-primary transition-colors"
                >
                  {item.label}
                </a>
              ))}
            </div>
            <div className="hidden md:flex items-center space-x-3">
              <a
                className="inline-flex items-center justify-center px-5 py-2 text-sm font-bold text-charcoal bg-primary hover:bg-color-primary-400 transition-all duration-200 rounded-none shadow-[2px_2px_0px_0px_#363537] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-none border border-charcoal"
                href="/signup?plan=None"
              >
                Get Started
              </a>
            </div>
            <div className="md:hidden flex items-center">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-gray-500 hover:text-gray-900 focus:outline-none"
              >
                {isMenuOpen ? (
                  <svg
                    className="h-6 w-6"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      d="M6 18L18 6M6 6l12 12"
                      strokeLinecap="square"
                      strokeLinejoin="miter"
                      strokeWidth="2"
                    ></path>
                  </svg>
                ) : (
                  <svg
                    className="h-6 w-6"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      d="M4 6h16M4 12h16M4 18h16"
                      strokeLinecap="square"
                      strokeLinejoin="miter"
                      strokeWidth="2"
                    ></path>
                  </svg>
                )}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="w-full max-w-4xl bg-white/90 backdrop-blur-md shadow-lg border border-gray-200 pointer-events-auto rounded-[14px] p-4 md:hidden flex flex-col gap-4 animate-in fade-in slide-in-from-top-4 duration-200">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={() => setIsMenuOpen(false)}
              className="text-base font-medium text-gray-600 hover:text-primary transition-colors px-2 py-1"
            >
              {item.label}
            </a>
          ))}
          <div className="h-px bg-gray-100"></div>
          <a
            className="inline-flex items-center justify-center px-5 py-3 text-sm font-bold text-charcoal bg-primary hover:bg-color-primary-400 transition-all duration-200 rounded-none shadow-[2px_2px_0px_0px_#363537] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-none border border-charcoal w-full"
            href="/signup?plan=None"
          >
            Get Started
          </a>
        </div>
      )}
    </div>
  );
};

export default Navbar;
