"use client";

import React from "react";
import { FormikProps } from "formik";
import { InputText } from "@/components/common/base-input";
import { AuthFormValues } from "@/core/interfaces/auth-interfaces";

interface SignUpFormProps {
  formik: FormikProps<AuthFormValues>;
}

export const SignUpForm: React.FC<SignUpFormProps> = ({ formik }) => {
  return (
    <div className="flex flex-col gap-[.5rem]">
      <InputText
        label="First Name"
        name="firstName"
        value={formik.values.firstName}
        onChange={formik.handleChange}
        placeholder="John"
        detachedLabel
        error={formik.touched.firstName && !!formik.errors.firstName}
        helperText={formik.touched.firstName ? formik.errors.firstName : ""}
        fullWidth
      />

      <InputText
        label="Last Name"
        name="lastName"
        value={formik.values.lastName}
        onChange={formik.handleChange}
        placeholder="Doe"
        detachedLabel
        error={formik.touched.lastName && !!formik.errors.lastName}
        helperText={formik.touched.lastName ? formik.errors.lastName : ""}
        fullWidth
      />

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

      <InputText
        label="Confirm Password"
        name="confirmPassword"
        type="password"
        value={formik.values.confirmPassword}
        onChange={formik.handleChange}
        detachedLabel
        error={formik.touched.confirmPassword && !!formik.errors.confirmPassword}
        helperText={formik.touched.confirmPassword ? formik.errors.confirmPassword : ""}
        fullWidth
      />
    </div>
  );
};
