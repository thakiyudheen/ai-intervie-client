"use client";

import { useState } from "react";
import { IoMdCheckboxOutline } from "react-icons/io";
import { IoCopy } from "react-icons/io5";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { oneDark } from "react-syntax-highlighter/dist/cjs/styles/prism";


export interface ICopyableCodeBlockProps {
  code: string;
  language: string;
}

export const CopyableCodeBlock: React.FC<ICopyableCodeBlockProps> = ({
  code,
  language,
}) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="relative my-[.5rem] rounded-lg border border-gray-300">
      <div className="flex items-center h-[2rem] px-4 text-xs border-b justify-between border-gray-300 bg-gray-300">
        <p>{language.toUpperCase()}</p>

        <button
          onClick={handleCopy}
          className="absolute top-1 right-2 flex items-center gap-[.5rem] text-gray-700 rounded px-2 py-1 text-xs hover:bg-gray-200 transition"
        >
          {copied ? (
            <IoMdCheckboxOutline className="h-4 w-4" />
          ) : (
            <IoCopy className="h-4 w-4 text-gray-600" />
          )}
        </button>
      </div>

      <SyntaxHighlighter
        language={language}
        style={oneDark}
        customStyle={{ fontSize: "0.9rem", margin: "0rem" }}
      >
        {code}
      </SyntaxHighlighter>
    </div>
  );
};
