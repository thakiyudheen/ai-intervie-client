import React from "react";
import { BaseSpinner } from "../base-spinner";
import { twMerge } from "tailwind-merge";

interface BaseButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  className?: string;
  fullWidth?: boolean;
  loading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export const BaseButton: React.FC<BaseButtonProps> = ({
  children,
  className = "",
  fullWidth = false,
  loading = false,
  leftIcon,
  rightIcon,
  ...rest
}) => {
  const defaultClasses = `
    px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white
    text-sm font-medium rounded-md transition-colors duration-200
    flex items-center justify-center gap-2
    ${fullWidth ? "w-full" : ""}
  `;

  return (
    <button
      className={twMerge(defaultClasses, className)}
      disabled={loading || rest.disabled}
      {...rest}
    >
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
