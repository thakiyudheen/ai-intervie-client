"use client";
import { useState } from "react";
import MarkdownRenderer from "./MarkdownRenderer";
import { RiExpandUpDownFill } from "react-icons/ri";
import { BasePageContainer } from "../common/base-page-container";
import { useAppDispatch, useAppSelector } from "@/hook";
import { RootState } from "@/store";
import { fetchAnsewrs } from "@/store/actions/get-answer";
import { AnswerDrawer } from "../modal/answer-drawer";
import { FaRegQuestionCircle } from "react-icons/fa";

export const Questions: React.FC = () => {
  const dispatch = useAppDispatch();

  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [isOpen, setIsOpen] = useState<boolean>(false);

  const { questions, loading } = useAppSelector(
    (state: RootState) => state.interview
  );

  const toggleOpen = () => setIsOpen((pre) => !pre);

  const toggleAccordion = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  const handleClick = async (question: string) => {
    toggleOpen();
    await dispatch(fetchAnsewrs({ question }));
  };

  return (
    <BasePageContainer>
      {loading && <p className="text-sm text-gray-600">Loading...</p>}

      <div className="mt-4 w-full lg:w-[70%] mx-auto">
        {(questions ?? []).map((item, idx) => (
          <div
            key={idx}
            className={` my-4 border border-gray-200  ${
              activeIndex === idx ? "rounded-t-lg " : "rounded-lg"
            }  bg-white shadow-sm transition hover:shadow-md`}
          >
            {/* Accordion Header */}
            <div
              onClick={() => toggleAccordion(idx)}
              className={`flex justify-between p-[2rem]  items-center cursor-pointer px-4 py-[2rem] text-sm  text-gray-500 ${
                activeIndex === idx ? "rounded-t-lg " : "rounded-lg"
              }`}
            >
              <div className="flex gap-[1rem]">
                <FaRegQuestionCircle className="text-[19px] " />
                <p className="text-black">{item.question}</p>
              </div>
              <div className="flex ">
                <RiExpandUpDownFill className="text-lg text-gray-500" />
              </div>
            </div>

            {/* Expanded Content */}
            {activeIndex === idx && (
              <div className="p-4 bg-gray-50 border-t border-gray-200 rounded-b-lg">
                <MarkdownRenderer content={item.answer} />

                {/* See more -> open drawer */}
                <p
                  className="mt-3 text-sm text-blue-600 cursor-pointer hover:underline"
                  onClick={() => handleClick(item?.question)}
                >
                  See more...
                </p>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Drawer for Mobile / Small Screens */}
      <AnswerDrawer
        isOpen={isOpen}
        onClose={toggleOpen}
        // className="sm:hidden" // only full screen on mobile
      />
    </BasePageContainer>
  );
};
