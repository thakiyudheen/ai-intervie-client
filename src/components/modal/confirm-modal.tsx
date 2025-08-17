"use client";

import React, { useState } from "react";
import { BaseModal } from "@/components/common/base-modal/base-modal";
import { ModalActions } from "@/components/common/base-modal/modal-actions";
import { ModalContent } from "@/components/common/base-modal/modal-content";
import { ModalHeader } from "@/components/common/base-modal/modal-header";
import { MdOutlineClose } from "react-icons/md";
import { BaseButton } from "@/components/common/base-button";
import { useAppDispatch } from "@/hook";
import { deleteSession } from "@/store/actions/delete-session";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  sessionId;
}

export const ConfirmSessionModal: React.FC<ModalProps> = ({
  isOpen,
  onClose,
  title,
  sessionId,
}) => {
  const dispatch = useAppDispatch();
  const [loading, setLoading] = useState<boolean>(false);

  const handleDelete = async () => {
    setLoading(true);
    await dispatch(deleteSession({ sessionId }));
    setLoading(false);
  };
  const handleClose = () => {
    onClose();
  };
  return (
    <BaseModal
      isOpen={isOpen}
      onClose={onClose}
      className="w-[30rem]"
      animation="slide"
    >
      <ModalHeader
        title={title}
        actions={
          <MdOutlineClose className="text-gray-600" onClick={handleClose} />
        }
        showUnderLine={false}
      />
      <ModalContent>
        <p className="text-sm text-black">
          {" "}
          Are you sure you want to delete this session? This action cannot be
          undone and all related questions and progress will be permanently
          removed.
        </p>
      </ModalContent>
      <ModalActions>

        <BaseButton
          className="bg-black text-sm hover:bg-gray-700 font-medium"
          fullWidth
          onClick={handleClose}
          disabled={loading}
        >
          cancel
        </BaseButton>
        <BaseButton
          onClick={handleDelete}
          loading={loading}
          disabled={loading}
          className="bg-black text-sm hover:bg-gray-700 font-medium"
          fullWidth
        >
          confirm
        </BaseButton>
      </ModalActions>
    </BaseModal>
  );
};
