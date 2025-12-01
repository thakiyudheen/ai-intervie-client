import { useAppDispatch } from "@/hook";
import { loginUser } from "@/store/actions/login";
import { useFormik } from "formik";
import { TLoginUserForm } from "@/store/interfaces/user";
import * as Yup from "yup";

export const useLoginForm = (onComplete: (values: TLoginUserForm) => void) => {
  const dispatch = useAppDispatch();

  const formik = useFormik<TLoginUserForm>({
    initialValues: {
      email: "",
      password: "",
    },

    validationSchema: Yup.object({
      email: Yup.string()
        .email("Invalid email format")
        .required("Email is required"),
      password: Yup.string(),
    }),

    onSubmit: async (values) => {
      await dispatch(loginUser(values)).unwrap();
      onComplete(values);
    },
  });

  return { formik };
};
