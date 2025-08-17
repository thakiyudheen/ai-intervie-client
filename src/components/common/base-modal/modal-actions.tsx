import React from "react";

interface ModalActionsProps {
  children: React.ReactNode;
  className?: string;
}

export const ModalActions: React.FC<ModalActionsProps> = ({ children, className }) => {
  return (
    <div className={`mt-[.5rem] flex justify-end gap-2 pt-2 ${className || ""}`}>
      {children}
    </div>
  );
};
