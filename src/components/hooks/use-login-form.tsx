import { useAppDispatch } from "@/hook";
import { loginUser } from "@/store/actions/login";
import { AuthFormValues } from "@/core/interfaces/auth-interfaces";
import { useFormik } from "formik";

export const useLoginForm = (
  onComplete: (values: AuthFormValues) => void
) => {
  const dispatch = useAppDispatch();

  const formik = useFormik<AuthFormValues>({
    initialValues: {
      email: "",
      password: "",
    },

    onSubmit: async (values) => {
      await dispatch(loginUser(values));
      onComplete(values);
    },
  });

  return { formik };
};
