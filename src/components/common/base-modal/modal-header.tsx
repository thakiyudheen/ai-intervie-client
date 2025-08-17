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
    <div className={`mb-[1rem]  pb-2 ${className || ""}`}>
      <div className="flex justify-between items-center">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-dark-900">
          {title}
        </h2>
        {actions && (
          <div className="flex items-center font-semibold">{actions}</div>
        )}
      </div>
      {showUnderLine && (
        <hr className="border-gray-200 dark:border-dark-200 my-[.5rem]" />
      )}
    </div>
  );
};
