"use client";

import React from "react";
import { FormikProps } from "formik";
import { InputText } from "@/components/common/base-input";
import { LoginFormValues } from "@/core/interfaces/auth-interfaces";

interface LoginFormProps {
  formik: FormikProps<LoginFormValues>;
}

export const LoginForm: React.FC<LoginFormProps> = ({ formik }) => {
  return (
    <div className="flex flex-col gap-[.5rem]">
      <InputText
        label="Email"
        name="email"
        value={formik.values.email}
        onChange={formik.handleChange}
        placeholder="you@example.com"
        detachedLabel
        error={formik.touched.email && !!formik.errors.email}
        helperText={formik.touched.email ? formik.errors.email : ""}
        fullWidth
      />

      <InputText
        label="Password"
        name="password"
        type="password"
        value={formik.values.password}
        onChange={formik.handleChange}
        detachedLabel
        error={formik.touched.password && !!formik.errors.password}
        helperText={formik.touched.password ? formik.errors.password : ""}
        fullWidth
      />
    </div>
  );
};
