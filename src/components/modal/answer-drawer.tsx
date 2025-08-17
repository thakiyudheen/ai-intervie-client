"use client";
import React from "react";
import BaseDrawer from "../common/Base-drawer";
import { RootState } from "@/store";
import { useAppSelector } from "@/hook";
import MarkdownRenderer from "../question-and-answer/MarkdownRenderer";
import { SkeletonLoader } from "../common/base-skelton";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AnswerDrawer: React.FC<ModalProps> = ({ isOpen, onClose }) => {
  const { answers, answerLoading } = useAppSelector(
    (state: RootState) => state.interview
  );


  return (
    <BaseDrawer isOpen={isOpen} loading={answerLoading} onClose={onClose} title={answers?.title ?? ""}>
      {answerLoading ? <SkeletonLoader lines={25}/>:<MarkdownRenderer content={answers?.explanation} />}
    </BaseDrawer>
  );
};
