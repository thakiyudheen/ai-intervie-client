"use client";

import React from "react";
import clsx from "clsx";

interface InputTextProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: boolean;
  helperText?: string;
  fullWidth?: boolean;
  className?: string;
  detachedLabel?: boolean;
}

export const InputText: React.FC<InputTextProps> = ({
  label,
  error = false,
  helperText,
  fullWidth = false,
  className = "",
  detachedLabel = false,
  value,
  ...rest
}) => {
  return (
    <div className={clsx(`relative my-[${detachedLabel?".5rem":".5rem"}]`, fullWidth && "w-full")}>
      {detachedLabel && label && (
        <label className="mb-2 block text-xs font-medium text-gray-600 dark:text-gray-600">
          {label}
        </label>
      )}

      <input
        {...rest}
        value={value}
        className={clsx(
          "peer w-full px-[.5rem] text-sm py-[.4rem] border rounded-md bg-white text-gray-700",
          "focus:outline-none focus:ring-2",
          error
            ? "border-red-500 focus:ring-red-400"
            : "border-gray-300 focus:ring-blue-500",
          fullWidth && "w-full",
          className
        )}
      />

      {!detachedLabel && label && (
        <label
          className={clsx(
            "absolute left-3 text-gray-500 transition-all bg-white px-1",
            "pointer-events-none",
            "top-[-.5rem] text-xs"
          )}
        >
          {label}
        </label>
      )}

      {helperText && (
        <span
          className={clsx(
            "text-xs mt-1 block",
            error ? "text-red-500" : "text-gray-500"
          )}
        >
          {helperText}
        </span>
      )}
    </div>
  );
};
