import { useFormik } from "formik";
import { createSession } from "@/store/actions/create-session";
import { getInterviewSessions } from "@/store/actions/get-sessions";
import { useAppDispatch } from "@/hook";
import { TCreateSession } from "@/store/interfaces/session";



export const useCreateSessionForm = () => {
  const dispatch = useAppDispatch();

  const formik = useFormik<TCreateSession>({
    initialValues: {
      role: "",
      experience: 1,
      topicsToFocus: "",
      noOfQuestions: 5,
    },

    onSubmit: async (values, helpers) => {
      await dispatch(createSession(values));
      await dispatch(getInterviewSessions());
      helpers.resetForm();
    },
  });

  return { formik };
};
