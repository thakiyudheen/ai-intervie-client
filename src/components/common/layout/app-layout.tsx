"use client";

import React, { ReactNode } from "react";
import { Navbar } from "../nav/navbar";
import { FooterSection } from "../nav/footer";

export const AppLayout: React.FC<{ children: ReactNode }> = (props) => {
  const { children } = props;
  return (
    <div className="w-full">
      <Navbar />
      <div className="h-full mt-[4rem] p-[1.5rem] bg-gray-50">{children}</div>
      <FooterSection />
    </div>
  );
};
    