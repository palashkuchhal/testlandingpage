import React from "react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary";
  fullWidth?: boolean;
  children: React.ReactNode;
  as?: "button" | "a";
  href?: string;
  className?: string;
}

const Button: React.FC<ButtonProps> = ({
  variant = "primary",
  fullWidth = false,
  children,
  as = "button",
  href,
  className = "",
  ...props
}) => {
  const baseStyles =
    "inline-flex items-center justify-center px-8 py-4 text-base font-bold transition-all duration-200 rounded-none border-2";

  const variants = {
    primary: "text-charcoal bg-primary hover:bg-color-primary-dark-400 shadow-[4px_4px_0px_0px_#363537] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_0px_#363537] border-charcoal",
    secondary: "text-gray-900 bg-white border-charcoal-200 hover:border-charcoal",
  };

  const widthClass = fullWidth ? "w-full" : "";
  const combinedClasses = `${baseStyles} ${variants[variant]} ${widthClass} ${className}`;

  if (as === "a" && href) {
    return (
      <a href={href} className={combinedClasses}>
        {children}
      </a>
    );
  }

  return (
    <button className={combinedClasses} {...props}>
      {children}
    </button>
  );
};

export default Button;
