"use client";

import React from "react";
import { Mail, Lock, Brain, ArrowRight } from "lucide-react";
import { useLoginForm } from "@/components/hooks/use-login-form";
import { InputText } from "@/components/common/base-input";
import { BaseButton } from "@/components/common/base-button";
import { useRouter } from "next/navigation";
import { AppRouteConstants } from "@/navigation";


export const LoginPage: React.FC = () => {
  const router = useRouter();
  const { formik } = useLoginForm(() => router.push(AppRouteConstants.HOME));

  return (
    <div className="min-h flex items-center justify-center ">
      <div className="w-full max-w-md">

        {/* Card */}
        <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-6">
          
          {/* Header */}
          <div className="text-center mb-6">
            <div className="w-12 h-12 bg-gray-900 rounded-xl flex items-center justify-center mx-auto mb-3 shadow-sm">
              <Brain size={22} className="text-white" />
            </div>

            <h2 className="text-xl font-semibold text-gray-900">
              Welcome Back
            </h2>
            <p className="text-gray-600 text-xs mt-1">Sign in to continue</p>
          </div>

          {/* Form */}
          <form onSubmit={formik.handleSubmit} className="space-y-[.75rem]">

            <InputText
              label="Email Address"
              name="email"
              value={formik.values.email}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={!!(formik.touched.email && formik.errors.email)}
              helperText={formik.touched.email && formik.errors.email}
              startIcon={<Mail size={15} />}
              disabled={formik.isSubmitting}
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
              disabled={formik.isSubmitting}
              required
            />

            {/* Forgot Password */}
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => router.push(AppRouteConstants.FORGOT_PASSWORD)}
                className="text-xs text-gray-900 hover:text-gray-700 font-medium transition-colors"
              >
                Forgot Password?
              </button>
            </div>

            {/* Submit Button */}
            <BaseButton
              type="submit"
              className="w-full h-11 bg-gray-900 text-white rounded-lg text-sm font-semibold hover:bg-gray-800 transition-all flex items-center justify-center gap-2"
              loading={formik.isSubmitting}
              disabled={formik.isSubmitting}
            >
              Sign In <ArrowRight size={16} />
            </BaseButton>

            {/* Sign Up Link */}
            <p className="text-center text-xs text-gray-600 mt-3">
              Don’t have an account?{" "}
              <button
                type="button"
                onClick={() => router.push(AppRouteConstants.SIGNUP)}
                className="text-gray-900 font-semibold hover:text-gray-700"
              >
                Create Account
              </button>
            </p>

          </form>
        </div>

        {/* Footer */}
        <p className="text-center text-[10px] text-gray-500 mt-4">
          © {new Date().getFullYear()} Interview AI
        </p>
        
      </div>
    </div>
  );
};
