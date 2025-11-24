"use client";

import React from "react";
import { useFormik } from "formik";
import { Layers, Target, ClipboardList, Briefcase } from "lucide-react";
import { BaseButton } from "@/components/common/base-button";
import { InputText } from "@/components/common/base-input";
import { useAppDispatch } from "@/hook";
import { createSession } from "@/store/actions/create-session";
import { fetchSessions } from "@/store/actions/get-sessions";

export const CreateSessionPanel: React.FC = () => {
  const dispatch = useAppDispatch();

  const formik = useFormik({
    initialValues: {
      role: "",
      experience: 1,
      topicsToFocus: "",
      noOfQuestions: 5,
    },
    onSubmit: async (values, helpers) => {
      await dispatch(createSession(values));
      await dispatch(fetchSessions())
      helpers.resetForm();
    },
  });

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-3">
      <form onSubmit={formik.handleSubmit} className="space-y-3">
        <InputText
          label="Job Role"
          name="role"
          value={formik.values.role}
          onChange={formik.handleChange}
          startIcon={<Briefcase size={14} />}
          required
        />

        <InputText
          label="Experience (Years)"
          name="experience"
          type="number"
          value={formik.values.experience}
          onChange={formik.handleChange}
          startIcon={<Layers size={14} />}
          required
        />

        <InputText
          label="Topics to Focus"
          name="topicsToFocus"
          value={formik.values.topicsToFocus}
          onChange={formik.handleChange}
          startIcon={<Target size={14} />}
          required
        />

        <InputText
          label="No. of Questions"
          name="noOfQuestions"
          type="number"
          value={formik.values.noOfQuestions}
          onChange={formik.handleChange}
          startIcon={<ClipboardList size={14} />}
          required
        />

        <BaseButton
          type="submit"
          loading={formik.isSubmitting}
          disabled={formik.isSubmitting}
          className="w-full h-10 bg-black text-white rounded-lg text-sm hover:bg-gray-900 transition"
        >
          Start Session
        </BaseButton>
      </form>
    </div>
  );
};
