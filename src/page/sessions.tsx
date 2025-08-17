"use client";

import { BaseButton } from "@/components/common/base-button";
import { BasePageContainer } from "@/components/common/base-page-container";
import { FadeInUp } from "@/components/common/motion/fade-up";
import { AddSessionModal } from "@/components/modal/add-session-modal";
import SessionSummaryCard from "@/components/question-and-answer/summery";
import { useAppDispatch, useAppSelector } from "@/hook";
import { fetchSessions } from "@/store/actions/get-sessions";
import { useEffect, useState } from "react";

export const SessionsPage = () => {
  const dispatch = useAppDispatch();
  const [isModal, setModal] = useState<boolean>(false);
  const toggleModal = () => setModal((pre) => !pre);
  const { sessions, loading } = useAppSelector((state) => state.interview);

  useEffect(() => {
    dispatch(fetchSessions());
  }, [dispatch]);

  return (
    <div>
      <FadeInUp>
        <BasePageContainer>
          {loading && <p className="text-sm">Loading...</p>}
          <div className="mb-6 flex justify-between bg-gradient-to-r from-blue-100 to-blue-50 p-[2rem] rounded-lg">
            <div className="mb-4 w-[50%]">
              <h1 className="text-lg font-semibold mb-[1rem]">
                Create Interview Sessions Based on Your Needs
              </h1>
              <p className="text-sm text-gray-600">
                Organize and customize your interview preparation by creating
                sessions focused on specific roles, skills, and experience
                levels. Each session helps you practice targeted questions and
                track your progress effectively.
              </p>
            </div>
            <div>
              <BaseButton
                onClick={toggleModal}
                className="text-sm rounded-full bg-black text-white"
              >
                Add Session
              </BaseButton>
            </div>
          </div>

          {!loading && sessions.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-[1rem] w-full">
              {sessions.map((el, index) => (
                <SessionSummaryCard data={el} key={index} />
              ))}
            </div>
          )}

          {!loading && sessions.length === 0 && (
            <p className="text-sm text-gray-500">
              No sessions available yet. Start by creating your first session to
              begin your interview preparation.
            </p>
          )}

          <AddSessionModal
            isOpen={isModal}
            onClose={toggleModal}
            title="Add Session"
          />
        </BasePageContainer>
      </FadeInUp>
    </div>
  );
};
