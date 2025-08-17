import { AuthFormValues } from "@/core/interfaces/auth-interfaces";
import { useAppDispatch } from "@/hook";
import { loginUser } from "@/store/actions/login";
import { sigupUser } from "@/store/actions/signup";
import { useFormik } from "formik";

type AuthMode = "signup" | "login";

export const useAuthForm = ({
  mode,
  onComplete,
}: {
  mode: AuthMode;
  onComplete: (values: AuthFormValues) => void;
}) => {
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
      console.log("this is ", values, mode);
      if (mode == "signup") {
        await dispatch(sigupUser(values));
      } else {
        await dispatch(
          loginUser({ email: values.email, password: values.password })
        );
      }
      onComplete(values);
    },
  });

  return { formik };
};
