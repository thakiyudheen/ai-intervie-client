"use client";

import { FadeInUp } from "@/components/common/motion/fade-up";
import { Questions } from "@/components/question-and-answer";
import { useAppDispatch } from "@/hook";
import { getQuestions } from "@/store/actions/get-questions";
import { useParams } from "next/navigation";
import { useEffect } from "react";

export const QuestionsPage = () => {
  const dispatch = useAppDispatch();
  const { sessionId } = useParams<{ sessionId: string }>();

  useEffect(() => {
    const getQuestion = async () => {
      await dispatch(getQuestions({ sessionId }));
    };
    getQuestion();
  }, [dispatch, sessionId]);

  return (
    <div>
      <FadeInUp>
        <Questions />
      </FadeInUp>
    </div>
  );
};
