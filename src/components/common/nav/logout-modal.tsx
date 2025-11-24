"use client";

import React, { useState } from "react";
import { BaseModal } from "@/components/common/base-modal/base-modal";
import { ModalHeader } from "@/components/common/base-modal/modal-header";
import { ModalContent } from "@/components/common/base-modal/modal-content";
import { ModalActions } from "@/components/common/base-modal/modal-actions";
import { MdOutlineClose } from "react-icons/md";
import { BaseButton } from "@/components/common/base-button";
import { useAppDispatch } from "@/hook";
import { logoutUser } from "@/store/actions/logout";

interface IProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ConfirmLogoutModal: React.FC<IProps> = ({ isOpen, onClose }) => {
  const dispatch = useAppDispatch();
  const [loading, setLoading] = useState(false);

  const handleLogout = async () => {
    setLoading(true);
    await dispatch(logoutUser()).unwrap();
    setLoading(false);
    onClose();
  };

  return (
    <BaseModal isOpen={isOpen} onClose={onClose} className="w-[26rem]">
      <ModalHeader
        title="Confirm Logout"
        actions={
          <MdOutlineClose
            onClick={onClose}
            className="text-gray-600 cursor-pointer"
          />
        }
      />

      <ModalContent>
        <p className="text-sm text-gray-600">
          Are you sure you want to log out from your account?
        </p>
      </ModalContent>

      <ModalActions>
        <BaseButton onClick={onClose} variant="secondary" disabled={loading}>
          Cancel
        </BaseButton>

        <BaseButton
          variant="danger"
          onClick={handleLogout}
          loading={loading}
          disabled={loading}
        >
          Logout
        </BaseButton>
      </ModalActions>
    </BaseModal>
  );
};
