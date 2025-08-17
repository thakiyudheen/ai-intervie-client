"use client";

import React from "react";
import { FormikProps } from "formik";
import { InputText } from "@/components/common/base-input";
import { AddsessionForm } from "@/core/interfaces/interview";

interface SignUpFormProps {
  formik: FormikProps<AddsessionForm>;
}

export const AddSessionForm: React.FC<SignUpFormProps> = ({ formik }) => {
  return (
    <div className="flex flex-col gap-[.5rem]">
      <InputText
        label="Role"
        name="role"
        value={formik.values.role}
        onChange={formik.handleChange}
        detachedLabel
        placeholder="MERN Stack etc.."
        error={formik.touched.role && !!formik.errors.role}
        helperText={formik.touched.role ? formik.errors.role : ""}
        fullWidth
      />

      <InputText
        label="Experience"
        name="experience"
        value={formik.values.experience}
        onChange={formik.handleChange}
        type="number"
        placeholder="1,2 etc.."
        detachedLabel
        error={formik.touched.experience && !!formik.errors.experience}
        helperText={formik.touched.experience ? formik.errors.experience : ""}
        fullWidth
      />

      <InputText
        label="Topics To Focus"
        name="topicsToFocus"
        value={formik.values.topicsToFocus}
        onChange={formik.handleChange}
        placeholder="react , node js , backend "
        detachedLabel
        error={formik.touched.topicsToFocus && !!formik.errors.topicsToFocus}
        helperText={formik.touched.topicsToFocus ? formik.errors.topicsToFocus : ""}
        fullWidth
      />

      <InputText
        label="No Of Questions"
        name="noOfQuestions"
        type="number"
        value={formik.values.noOfQuestions}
        onChange={formik.handleChange}
        detachedLabel
        error={formik.touched.noOfQuestions && !!formik.errors.noOfQuestions}
        helperText={formik.touched.noOfQuestions ? formik.errors.noOfQuestions : ""}
        fullWidth
      />

    
    </div>
  );
};
