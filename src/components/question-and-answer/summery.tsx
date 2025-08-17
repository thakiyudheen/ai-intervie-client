import { useAppSelector } from "@/hook";
import { ISession } from "@/store/slices/interview";
import { useRouter } from "next/navigation";
import React, { useState } from "react";
import { MdDeleteSweep } from "react-icons/md";
import { BaseSpinner } from "../common/base-spinner";
import { ConfirmSessionModal } from "../modal/confirm-modal";

type Props = {
  data: ISession;
  lastUpdated?: string;
};

const SessionSummaryCard: React.FC<Props> = ({ data, lastUpdated }) => {
  const router = useRouter();
  const [isModal, setModal] = useState<boolean>(false);
  const toggleModal = () => setModal((pre) => !pre);
  const { loading } = useAppSelector((state) => state.interview);
  const handleClick = async () => {
    router.push(`/questions/${data._id}`);
  };

  return (
    <div className="border border-gray-200 rounded-lg  bg-gray-100 p-4 ">
      <div
        onClick={handleClick}
        className="flex items-center gap-4 mb-4 border border-gray-200 bg-white rounded-lg p-[1rem]"
      >
        <div className="w-12 h-12 bg-gray-300 rounded-full flex items-center justify-center font-bold text-gray-600">
          {data.role?.[0]?.toUpperCase() ?? "S"}
        </div>
        <div>
          <h2 className="text-md font-semibold">{data.role}</h2>
          <p className="text-sm text-black">Topics: {data.topicsToFocus}</p>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2 mb-3 ">
        <span className="px-3 py-1 bg-black rounded-full text-xs text-white">
          Experience: {data.experience}{" "}
          {data.experience === 1 ? "Year" : "Years"}
        </span>
        <span className="px-3 py-1 bg-black rounded-full text-xs text-white">
          {data.noOfQuestions} Q&A
        </span>
        {lastUpdated && (
          <span className="px-3 py-1 bg-gray-600 rounded-full text-xs text-white">
            Last Updated: {lastUpdated}
          </span>
        )}
      </div>
      <div className="flex items-center justify-between">
        <p className="text-xs text-black  mt-2">
          Preparing for {data.role} roles
        </p>
        {loading ? (
          <BaseSpinner color="border-gray-600" />
        ) : (
          <MdDeleteSweep
            size={"1.5rem"}
            className="text-gray-500 "
            onClick={toggleModal}
          />
        )}
      </div>
      <ConfirmSessionModal
        isOpen={isModal}
        onClose={toggleModal}
        sessionId={data._id}
        title="Confirm Delete"
      />
    </div>
  );
};

export default SessionSummaryCard;
