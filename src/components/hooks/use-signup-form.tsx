import { useAppDispatch } from "@/hook";
import { sigupUser } from "@/store/actions/signup";
import { AuthFormValues } from "@/core/interfaces/auth-interfaces";
import { useFormik } from "formik";

export const useSignupForm = (onComplete: (values: AuthFormValues) => void) => {
  const dispatch = useAppDispatch();

  const formik = useFormik<AuthFormValues>({
    initialValues: {
      firstName: "",
      lastName: "",
      email: "",
      password: "",
      confirmPassword: "",
    },

    onSubmit: async (values) => {
      await dispatch(sigupUser(values));
      onComplete(values);
    },
  });

  return { formik };
};
