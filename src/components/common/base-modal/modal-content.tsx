import React from "react";

interface ModalContentProps {
  children: React.ReactNode;
  className?: string;
}

export const ModalContent: React.FC<ModalContentProps> = ({ children, className }) => {
  return (
    <div className={`text-gray-700 dark:text-gray-300 mb-4 ${className || ""}`}>
      {children}
    </div>
  );
};
