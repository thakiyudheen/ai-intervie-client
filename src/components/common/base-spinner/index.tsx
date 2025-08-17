import React from "react";

interface SpinnerProps {
  size?: number; 
  color?: string; 
}

export const BaseSpinner: React.FC<SpinnerProps> = ({
  size = 16,
  color = "border-white",
}) => {
  return (
    <span
      className={`inline-block border-2 border-t-transparent animate-spin rounded-full ${color}`}
      style={{ width: size, height: size }}
    />
  );
};
