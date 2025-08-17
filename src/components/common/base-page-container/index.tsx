'use client';
import React from "react";
import { twMerge } from "tailwind-merge";

interface BasePageContainerProps {
  children: React.ReactNode;
  className?: string;
}

export const BasePageContainer: React.FC<BasePageContainerProps> = ({
  children,
  className,
}) => {
  return (
    <div
      className={twMerge(
        // default (mobile): 1rem | from sm breakpoint: 5rem
        "px-[1rem] sm:px-[5rem] py-[0.5rem]",
        className
      )}
    >
      {children}
    </div>
  );
};
