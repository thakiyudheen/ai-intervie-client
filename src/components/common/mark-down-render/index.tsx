"use client";

import React from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { CopyableCodeBlock } from "./code-block";

export interface IMarkdownRendererProps {
  content: string;
}

interface ICodeBlock {
  inline?: boolean;
  className?: string;
  children: React.ReactNode;
}

export const MarkdownRenderer: React.FC<IMarkdownRendererProps> = ({
  content,
}) => {
  return (
    <ReactMarkdown
      remarkPlugins={[remarkGfm]}
      components={{
        p: ({ children }) => {
          const isOnlyText =
            Array.isArray(children) &&
            children.every(
              (child) =>
                typeof child === "string" ||
                (typeof child === "object" &&
                  "type" in child &&
                  child.type === "em")
            );

          return isOnlyText ? (
            <p className="mb-[.2rem] leading-7 text-sm">{children}</p>
          ) : (
            <div className="mb-4 leading-7 text-sm">{children}</div>
          );
        },

        strong: ({ children }) => <strong>{children}</strong>,
        em: ({ children }) => <em>{children}</em>,

        ul: ({ children }) => (
          <ul className="list-disc pl-[1rem]  my-4 text-sm">{children}</ul>
        ),

        ol: ({ children }) => (
          <ol className="list-decimal pl-[1rem] space-y-2 my-4 text-sm">
            {children}
          </ol>
        ),

        li: ({ children }) => (
          <li className="text-sm my-[1rem] px-[1rem]">{children}</li>
        ),

        blockquote: ({ children }) => (
          <blockquote className="border-l-4 border-gray-300 pl-4 italic text-gray-600 my-4 text-sm">
            {children}
          </blockquote>
        ),

        h1: ({ children }) => (
          <h1 className="text-2xl font-bold mt-6 mb-2">{children}</h1>
        ),
        h2: ({ children }) => (
          <h2 className="text-xl font-semibold mt-5 mb-2">{children}</h2>
        ),

        hr: () => <hr className="my-6 border-t border-gray-300" />,

        img: ({ src, alt }) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={src ?? ""}
            alt={alt ?? ""}
            className="my-4 rounded shadow-md max-w-full h-auto"
          />
        ),

        table: ({ children }) => (
          <div className="overflow-x-auto my-6">
            <table className="min-w-full border border-gray-300 text-sm text-left text-gray-700">
              {children}
            </table>
          </div>
        ),

        thead: ({ children }) => (
          <thead className="bg-gray-50">{children}</thead>
        ),
        tbody: ({ children }) => (
          <tbody className="divide-y divide-gray-200">{children}</tbody>
        ),

        tr: ({ children }) => <tr>{children}</tr>,
        th: ({ children }) => (
          <th className="px-3 py-2 text-left text-xs font-medium text-gray-500">
            {children}
          </th>
        ),
        td: ({ children }) => <td className="px-3 py-2">{children}</td>,

        code({ inline, className, children }: ICodeBlock) {
          const match = /language-(\w+)/.exec(className || "");
          const language = match?.[1] || "text";
          const codeString = String(children).trim();

          return inline ? (
            <code className="bg-blue-100 px-1 rounded">{children}</code>
          ) : (
            <CopyableCodeBlock code={codeString} language={language} />
          );
        },
      }}
    >
      {content}
    </ReactMarkdown>
  );
};
