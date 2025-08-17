"use client";

import React from "react";
import { BaseModal } from "@/components/common/base-modal/base-modal";
import { ModalActions } from "@/components/common/base-modal/modal-actions";
import { ModalContent } from "@/components/common/base-modal/modal-content";
import { ModalHeader } from "@/components/common/base-modal/modal-header";
import { MdOutlineClose } from "react-icons/md";
import { useFormik } from "formik";
import { BaseButton } from "@/components/common/base-button";
import { useAppDispatch } from "@/hook";
import { AddSessionForm } from "../common/nav/form";
import { createSession } from "@/store/actions/create-session";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
}

export const AddSessionModal: React.FC<ModalProps> = ({
  isOpen,
  onClose,
  title,
}) => {
  const dispatch = useAppDispatch();
  const formik = useFormik({
    initialValues: {
      noOfQuestions: 10,
      experience: 0,
      role: "",
      topicsToFocus: "",
    },
    onSubmit:async  (values) => {
      console.log("Form submitted with values:", values);
      await dispatch(createSession(values));
      formik.resetForm()
      onClose()
    },
  });

  const handleClose  = () =>{
    formik.resetForm()
    onClose()
  }
  return (
    <BaseModal
      isOpen={isOpen}
      onClose={onClose}
      className="w-[30rem]"
      animation="slide"
    >
      <ModalHeader
        title={title}
        actions={<MdOutlineClose className="text-gray-600" onClick={handleClose} />}
        showUnderLine={false}
      />
      <ModalContent>
        <AddSessionForm formik={formik} />
      </ModalContent>
      <ModalActions>
        <BaseButton
          loading={formik.isSubmitting}
          disabled={formik.isSubmitting}
          onClick={() => formik.handleSubmit()}
          className="bg-black text-sm hover:bg-gray-700 font-medium"
          fullWidth
        >
          search
        </BaseButton>
      </ModalActions>
    </BaseModal>
  );
};
