"use client";

import React from "react";
import { Mail, Lock, User, CheckCircle2, Brain } from "lucide-react";
import { useSignupForm } from "@/components/hooks/use-signup-form";
import { InputText } from "@/components/common/base-input";
import { BaseButton } from "@/components/common/base-button";
import { AppRouteConstants } from "@/navigation";
import { useRouter } from "next/navigation";

export const SignupPage: React.FC = () => {
  const router = useRouter();

  const { formik } = useSignupForm((values) => {
    console.log("Signup completed:", values);
  });

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4 py-8">
      <div className="w-full max-w-md">

        <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-6">

          <div className="text-center mb-6">
            <div className="w-12 h-12 bg-gray-900 rounded-xl flex items-center justify-center mx-auto mb-3 shadow-sm">
              <Brain size={22} className="text-white" />
            </div>

            <h2 className="text-xl font-semibold text-gray-900">
              Create Account
            </h2>
            <p className="text-gray-600 text-xs mt-1">Join Interview AI</p>
          </div>

          <form onSubmit={formik.handleSubmit}>
            
            <div className="grid grid-cols-2 gap-[.75rem]">
              <InputText
                label="First Name"
                name="firstName"
                value={formik.values.firstName}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={!!(formik.touched.firstName && formik.errors.firstName)}
                helperText={formik.touched.firstName && formik.errors.firstName}
                startIcon={<User size={15} />}
                required
              />

              <InputText
                label="Last Name"
                name="lastName"
                value={formik.values.lastName}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={!!(formik.touched.lastName && formik.errors.lastName)}
                helperText={formik.touched.lastName && formik.errors.lastName}
                startIcon={<User size={15} />}
                required
              />
            </div>

            <div className="space-y-[.75rem]">
              <InputText
                label="Email Address"
                name="email"
                value={formik.values.email}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={!!(formik.touched.email && formik.errors.email)}
                helperText={formik.touched.email && formik.errors.email}
                startIcon={<Mail size={15} />}
                required
              />

              <InputText
                label="Password"
                name="password"
                type="password"
                value={formik.values.password}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={!!(formik.touched.password && formik.errors.password)}
                helperText={formik.touched.password && formik.errors.password}
                startIcon={<Lock size={15} />}
                showPasswordToggle
                required
              />

              <InputText
                label="Confirm Password"
                name="confirmPassword"
                type="password"
                value={formik.values.confirmPassword}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={
                  !!(
                    formik.touched.confirmPassword &&
                    formik.errors.confirmPassword
                  )
                }
                helperText={
                  formik.touched.confirmPassword &&
                  formik.errors.confirmPassword
                }
                startIcon={<Lock size={15} />}
                showPasswordToggle
                success={
                  formik.values.confirmPassword &&
                  formik.values.password === formik.values.confirmPassword
                }
                required
              />
            </div>

            <BaseButton
              type="submit"
              disabled={formik.isSubmitting}
              loading={formik.isSubmitting}
              className="w-full h-11 bg-gray-900 text-white rounded-lg text-sm font-semibold hover:bg-gray-800 transition-all"
            >
              Create Account <CheckCircle2 size={16} />
            </BaseButton>

            <p className="text-center text-xs text-gray-600 mt-3">
              Already have an account?{" "}
              <button
                type="button"
                onClick={() => router.push(AppRouteConstants.LOGIN)}
                className="text-gray-900 font-semibold hover:text-gray-700"
              >
                Sign In
              </button>
            </p>
          </form>
        </div>

        <p className="text-center text-[10px] text-gray-500 mt-4">
          © {new Date().getFullYear()} Interview AI
        </p>
      </div>
    </div>
  );
};
