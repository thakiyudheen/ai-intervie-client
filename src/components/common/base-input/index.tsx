"use client";

import React, { useState } from "react";
import clsx from "clsx";
import { AlertCircle, CheckCircle2, Eye, EyeOff } from "lucide-react";

interface InputTextProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: boolean;
  helperText?: string | boolean;
  fullWidth?: boolean;
  className?: string;
  success?: boolean;
  showPasswordToggle?: boolean;
  startIcon?: React.ReactNode;
  endIcon?: React.ReactNode;
}

export const InputText: React.FC<InputTextProps> = ({
  label,
  error = false,
  success = false,
  helperText,
  fullWidth = false,
  className = "",
  value,
  type = "text",
  showPasswordToggle = false,
  startIcon,
  endIcon,
  disabled = false,
  ...rest
}) => {
  const [showPassword, setShowPassword] = useState(false);
  const [isFocused, setIsFocused] = useState(false);

  const hasValue = Boolean(value);
  const isPasswordField = type === "password" && showPasswordToggle;
  const inputType = isPasswordField && showPassword ? "text" : type;

  const handleTogglePassword = () => {
    setShowPassword((prev) => !prev);
  };

  return (
    <div className={clsx("relative mb-4", fullWidth && "w-full")}>
      <div className="relative">

        {/* Input Field */}
        <input
          {...rest}
          type={inputType}
          value={value}
          disabled={disabled}
          onFocus={(e) => {
            setIsFocused(true);
            rest.onFocus?.(e);
          }}
          onBlur={(e) => {
            setIsFocused(false);
            rest.onBlur?.(e);
          }}
          className={clsx(
            "peer w-full h-10 text-[14px] rounded-lg bg-white text-gray-900",
            "border-2 transition-all duration-200 outline-none",
            "placeholder:text-transparent",
            startIcon ? "pl-10" : "pl-4",
            (endIcon || isPasswordField || success || error)
              ? "pr-10"
              : "pr-4",

            disabled &&
              "bg-gray-50 text-gray-500 cursor-not-allowed opacity-60",

            error &&
              !disabled &&
              "border-red-500 focus:border-red-500 focus:ring-4 focus:ring-red-100",

            success &&
              !error &&
              !disabled &&
              "border-green-500 focus:border-green-500 focus:ring-4 focus:ring-green-100",

            !error &&
              !success &&
              !disabled &&
              "border-gray-300 hover:border-gray-400 focus:border-gray-900 focus:ring-4 focus:ring-gray-200",

            className
          )}
        />

        {/* Floating Label */}
        {label && (
          <label
            className={clsx(
              "absolute left-4 bg-white px-1 pointer-events-none",
              "transition-all duration-200 ease-out",

              (hasValue || isFocused)
                ? "top-[-6px] text-[11px] font-medium"
                : "top-[9px] text-[14px] text-gray-500",

              startIcon && !(hasValue || isFocused) && "left-10",

              isFocused &&
                !error &&
                !success &&
                !disabled &&
                "text-gray-900",

              error && !disabled && "text-red-500",
              success && !error && !disabled && "text-green-500",
              disabled && "text-gray-400"
            )}
          >
            {label}
          </label>
        )}

        {/* START ICON */}
        {startIcon && (
          <div
            className={clsx(
              "absolute left-3 top-1/2 -translate-y-1/2 text-gray-400",
              "transition-colors duration-200",

              isFocused && !error && !success && "text-gray-900",
              error && "text-red-500",
              success && "text-green-500",
              disabled && "opacity-50"
            )}
          >
            {startIcon}
          </div>
        )}

        {/* END ICONS */}
        <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-2">

          {error && !disabled && (
            <AlertCircle size={18} className="text-red-500" />
          )}

          {success && !error && !disabled && (
            <CheckCircle2 size={18} className="text-green-500" />
          )}

          {isPasswordField && !error && !success && (
            <button
              type="button"
              onClick={handleTogglePassword}
              disabled={disabled}
              className="text-gray-400 hover:text-gray-600 focus:text-gray-900 disabled:opacity-40"
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          )}

          {endIcon && !error && !success && !isPasswordField && (
            <div className="text-gray-400">{endIcon}</div>
          )}
        </div>
      </div>

      {/* Helper Text */}
      {helperText && (
        <div className="flex items-start gap-1 mt-1 px-1">
          {error && <AlertCircle size={14} className="text-red-500 mt-0.5" />}
          {success && !error && (
            <CheckCircle2 size={14} className="text-green-500 mt-0.5" />
          )}

          <span
            className={clsx(
              "text-xs leading-relaxed",
              error && "text-red-600",
              success && "text-green-600",
              !error && !success && "text-gray-600"
            )}
          >
            {helperText}
          </span>
        </div>
      )}
    </div>
  );
};
