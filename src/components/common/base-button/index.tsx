import React from "react";
import { BaseSpinner } from "../base-spinner";
import { twMerge } from "tailwind-merge";

type ButtonVariant =
  | "primary"
  | "secondary"
  | "danger"
  | "info"
  | "success"
  | "outline"
  | "ghost";

interface BaseButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  className?: string;
  fullWidth?: boolean;
  loading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  variant?: ButtonVariant;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary: `
    bg-gray-900 text-white 
    hover:bg-black
  `,
  secondary: `
    bg-gray-200 text-gray-900
    hover:bg-gray-300
  `,
  danger: `
    bg-red-600 text-white
    hover:bg-red-700
  `,
  info: `
    bg-blue-600 text-white
    hover:bg-blue-700
  `,
  success: `
    bg-green-600 text-white
    hover:bg-green-700
  `,
  outline: `
    border border-gray-300 text-gray-800
    bg-white hover:bg-gray-100
  `,
  ghost: `
    text-gray-800 bg-transparent
    hover:bg-gray-100
  `,
};

export const BaseButton: React.FC<BaseButtonProps> = ({
  children,
  className = "",
  fullWidth = false,
  loading = false,
  leftIcon,
  rightIcon,
  variant = "primary",
  ...rest
}) => {
  const baseClasses = `
    px-4 py-2 rounded-md text-sm font-medium
    flex items-center justify-center gap-2
    transition-all duration-200 active:scale-[.97]
    disabled:opacity-60 disabled:cursor-not-allowed
    ${fullWidth ? "w-full" : ""}
  `;

  const finalClasses = twMerge(baseClasses, variantClasses[variant], className);

  return (
    <button className={finalClasses} disabled={loading || rest.disabled} {...rest}>
      {loading ? (
        <BaseSpinner />
      ) : (
        <>
          {leftIcon && <span className="mr-1">{leftIcon}</span>}
          {children}
          {rightIcon && <span className="ml-1">{rightIcon}</span>}
        </>
      )}
    </button>
  );
};
