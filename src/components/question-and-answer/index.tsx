"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { useAppDispatch, useAppSelector } from "@/hook";
import { getQuestions } from "@/store/actions/get-questions";
import { fetchAnsewrs } from "@/store/actions/get-answer";
import { MarkdownRenderer } from "../common/mark-down-render";
import { MessageCircle } from "lucide-react";
import { Shimmer } from "../common/shrimmer";

export const QuestionsPage: React.FC = () => {
  const dispatch = useAppDispatch();
  const { sessionId } = useParams<{ sessionId: string }>();

  const { questions, loading, answers, answerLoading } = useAppSelector(
    (state) => state.interview
  );

  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  useEffect(() => {
    dispatch(getQuestions({ sessionId }));
  }, [dispatch, sessionId]);

  const handleSelect = async (index: number) => {
    setSelectedIndex(index);
    await dispatch(fetchAnsewrs({ question: questions[index].question }));
  };

  return (
    <main className="min-h-screen bg-gray-50 py-[.75rem]">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-[350px_1fr] gap-[.75rem] px-6">
        {/* =============== LEFT SIDEBAR =============== */}
        <aside className="bg-white rounded-xl border border-gray-200 shadow-sm flex flex-col h-fit lg:h-[82vh]">
          {/* Header */}
          <div className="p-4 bg-white sticky top-0 z-10 rounded-t-xl border-b border-gray-100">
            <h2 className="font-semibold text-gray-900 text-base flex items-center gap-2">
              <MessageCircle size={18} className="text-black" />
              Questions
            </h2>
            <p className="text-xs text-gray-500 mt-1">
              Choose a question to view the AI explanation
            </p>
          </div>

          {/* Questions List */}
          <div className="flex-1 overflow-y-auto px-3 py-4 space-y-2">
            {/* SHIMMER FOR QUESTIONS */}
            {loading &&
              Array.from({ length: 6 }).map((_, i) => (
                <Shimmer
                  key={i}
                  className="h-10 w-full rounded-md"
                  rounded="md"
                />
              ))}

            {/* Questions */}
            {!loading &&
              questions.map((q, index) => {
                const selected = selectedIndex === index;
                return (
                  <button
                    key={index}
                    onClick={() => handleSelect(index)}
                    className={`w-full text-left text-sm p-3 rounded-md border transition-all
                      ${
                        selected
                          ? "bg-black text-white border-black shadow-sm"
                          : "bg-white border-gray-300 hover:bg-gray-100"
                      }
                    `}
                  >
                    {q.question}
                  </button>
                );
              })}
          </div>
        </aside>

        {/* ============= RIGHT ANSWER PANEL ============= */}
        <section
          className="
            bg-white border border-gray-200 rounded-xl shadow-sm
            p-6 overflow-y-auto h-fit lg:h-[82vh]
            [scrollbar-width:thin]
            [scrollbar-color:#b5b5b5_transparent]
            [&::-webkit-scrollbar]:w-[4px]
            [&::-webkit-scrollbar-track]:bg-transparent
            [&::-webkit-scrollbar-thumb]:bg-gray-400
            [&::-webkit-scrollbar-thumb]:rounded-full
          "
        >
          {/* No selection */}
          {selectedIndex === null && (
            <div className="text-center text-gray-500 mt-24 text-sm">
              Select a question to view the answer
            </div>
          )}

          {/* SHIMMER FOR ANSWER LOADING */}
          {selectedIndex !== null && answerLoading && (
            <div className="max-w-3xl mx-auto space-y-4 mt-6">
              <Shimmer className="h-6 w-1/2 rounded-md" />
              <Shimmer className="h-4 w-full rounded-md" />
              <Shimmer className="h-4 w-5/6 rounded-md" />
              <Shimmer className="h-4 w-4/6 rounded-md" />
              <Shimmer className="h-4 w-3/4 rounded-md" />
            </div>
          )}

          {/* Final Answer */}
          {!answerLoading && selectedIndex !== null && (
            <div className="max-w-3xl mx-auto">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">
                {questions[selectedIndex].question}
              </h2>

              <MarkdownRenderer content={answers?.explanation || ""} />
            </div>
          )}
        </section>
      </div>
    </main>
  );
};
