"use client";

import React, { useState } from "react";
import { BaseModal } from "@/components/common/base-modal/base-modal";
import { ModalHeader } from "@/components/common/base-modal/modal-header";
import { ModalContent } from "@/components/common/base-modal/modal-content";
import { ModalActions } from "@/components/common/base-modal/modal-actions";
import { MdOutlineClose } from "react-icons/md";
import { BaseButton } from "@/components/common/base-button";
import { useAppDispatch } from "@/hook";
import { deleteSession } from "@/store/actions/delete-session";

interface IProps {
  open: boolean;
  sessionId: string;
  onClose: () => void;
}

export const DeleteSessionModal: React.FC<IProps> = (props) => {
  const { open, sessionId, onClose } = props;

  const dispatch = useAppDispatch();
  const [loading, setLoading] = useState(false);

  const handleDelete = async () => {
    setLoading(true);
    await dispatch(deleteSession({ sessionId })).unwrap();
    setLoading(false);
    onClose();
  };

  return (
    <BaseModal isOpen={open} onClose={onClose} className="w-[28rem]">
      <ModalHeader
        title="Delete Session"
        actions={
          <MdOutlineClose
            onClick={onClose}
            className="text-gray-600 cursor-pointer"
          />
        }
      />

      <ModalContent>
        <p className="text-sm text-gray-600">
          Are you sure you want to delete this session? This action cannot be
          undone.
        </p>
      </ModalContent>

      <ModalActions>
        <BaseButton onClick={onClose} variant="secondary" disabled={loading}>
          Cancel
        </BaseButton>

        <BaseButton
          variant="danger"
          onClick={handleDelete}
          loading={loading}
          disabled={loading}
        >
          Delete
        </BaseButton>
      </ModalActions>
    </BaseModal>
  );
};
