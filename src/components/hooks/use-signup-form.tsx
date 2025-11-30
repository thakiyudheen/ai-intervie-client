import { useAppDispatch } from "@/hook";
import { sigupUser } from "@/store/actions/signup";
import { useFormik } from "formik";
import { TSignUpUserForm } from "@/store/interfaces/user";
import * as Yup from "yup";

export const useSignupForm = (
  onComplete: (values: TSignUpUserForm) => void
) => {
  const dispatch = useAppDispatch();

  const validationSchema = Yup.object({
    firstName: Yup.string()
      .trim()
      .required("First name is required")
      .min(2, "First name must be at least 2 characters"),

    lastName: Yup.string()
      .trim()
      .required("Last name is required"),

    email: Yup.string()
      .email("Invalid email format")
      .required("Email is required"),

    password: Yup.string()
      .required("Password is required")
      .min(6, "Password must be at least 6 characters"),

    confirmPassword: Yup.string()
      .oneOf([Yup.ref("password")], "Passwords do not match")
      .required("Confirm your password"),
  });

  const formik = useFormik<TSignUpUserForm>({
    initialValues: {
      firstName: "",
      lastName: "",
      email: "",
      password: "",
      confirmPassword: "",
    },

    validationSchema,

    onSubmit: async (values) => {
      await dispatch(sigupUser(values));
      onComplete(values);
    },
  });

  return { formik };
};
