"use client";

import { BaseModal } from "@/components/common/base-modal/base-modal";
import { ModalActions } from "@/components/common/base-modal/modal-actions";
import { ModalContent } from "@/components/common/base-modal/modal-content";
import { ModalHeader } from "@/components/common/base-modal/modal-header";
import { MdOutlineClose } from "react-icons/md";
import React, { useState } from "react";
import { BaseButton } from "@/components/common/base-button";
import { SignUpForm } from "../auth/form/signup-form";
import { LoginForm } from "../auth/form/login-form";
import { useAuthForm } from "../hooks/use-register-form";
interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
}

export const SignupModal: React.FC<ModalProps> = ({ isOpen, onClose }) => {
  const [types, setTypes] = useState<"signup" | "login">("login");

  const { formik } = useAuthForm({
    mode: types,
    onComplete: (values) => {
      console.log("Signup", values);
      formik.resetForm()
      onClose()
    },
  });
  return (
    <BaseModal
      isOpen={isOpen}
      onClose={onClose}
      className="w-[30rem]"
      animation="slide"
    >
      <ModalHeader
        title={types}
        actions={<MdOutlineClose className="text-gray-600" onClick={onClose} />}
        showUnderLine={false}
      />
      <ModalContent>
        {types == "signup" && <SignUpForm formik={formik} />}
        {types === "login" && <LoginForm formik={formik} />}
      </ModalContent>
      <ModalActions>
        <BaseButton
          loading={formik.isSubmitting}
          disabled={formik.isSubmitting}
          onClick={() => formik.handleSubmit()}
          className="bg-black text-sm hover:bg-gray-700 font-medium"
          fullWidth
        >
        {types}
        </BaseButton>
      </ModalActions>
      {types == "signup" && (
        <p className="text-xs my-[1rem]">
          Already have an account?{" "}
          <a
            onClick={() => setTypes("login")}
            className="text-blue-600 hover:underline"
          >
            Login
          </a>
        </p>
      )}
      {types == "login" && (
        <p className="text-xs my-[1rem]">
          dont have any account?{" "}
          <a
            onClick={() => setTypes("signup")}
            className="text-blue-600 hover:underline"
          >
            signup
          </a>
        </p>
      )}
    </BaseModal>
  );
};
