"use client";
import { IoMdCheckboxOutline } from "react-icons/io";
import { useState } from "react";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { vs  } from "react-syntax-highlighter/dist/cjs/styles/prism/vs";
import { IoCopy } from "react-icons/io5";

type Props = {
  code: string;
  language: string;
};

export default function CopyableCodeBlock({ code, language }: Props) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="relative my-[.5rem] rounded-lg border border-gray-300 ">
      <div className="flex items-center  h-[2rem] px-4 text-xs border-b  justify-between  border-gray-300 bg-gray-300">
        <p className=""> {language.toUpperCase()}</p>
        <button
          onClick={handleCopy}
          className="absolute top-1 right-2 flex items-center gap-[.5rem] text-gray-700 rounded px-2 py-1 text-xs hover:bg-gray-200 transition"
        >
          {copied ? (
            <>
              <IoMdCheckboxOutline className="h-4 w-4" />
            </>
          ) : (
            <>
              <IoCopy className="h-4 w-4 text-gray-600" />
            </>
          )}
        </button>
      </div>
      <SyntaxHighlighter
        language={language}
        style={vs}
        customStyle={{ fontSize: "0.9rem", color: "blue", margin: "0rem" }}
      >
        {code}
      </SyntaxHighlighter>
    </div>
  );
}
