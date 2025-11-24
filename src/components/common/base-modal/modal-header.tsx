import React from "react";

interface ModalHeaderProps {
  title: string;
  actions?: React.ReactNode;
  className?: string;
  showUnderLine?: boolean;
}

export const ModalHeader: React.FC<ModalHeaderProps> = ({
  title,
  actions,
  className,
  showUnderLine = true,
}) => {
  return (
    <div
      className={`mb-[.75rem] border-b-1 ${
        showUnderLine && "border-b-gray-300"
      } pb-3 ${className || ""}`}
    >
      <div className="flex justify-between items-center">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-dark-900">
          {title}
        </h2>
        {actions && (
          <div className="flex items-center font-semibold">{actions}</div>
        )}
      </div>
    </div>
  );
};
