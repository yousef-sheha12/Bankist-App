import { supabase } from "../supabaseClient";
import { useUIStore } from "../store/uiStore";
import { useNavigate } from "react-router-dom";
import { ErrorMessage, Field, Form, Formik } from "formik";
import * as Yup from "yup";
import toast from "react-hot-toast";

export default function Modal() {
  const { isModalOpen, closeModal } = useUIStore();
  const navigate = useNavigate();

  const handleSubmit = async (values, { setSubmitting }) => {
    try {
      const { data, error } = await supabase.auth.signUp({
        email: values.email,
        password: values.pass,
        options: {
          data: {
            username: values.name,
          },
        },
      });

      if (error) throw error;

      if (data?.user) {
        toast.success("Registration Success! Please check your email for verification.");
        closeModal();
        navigate("/dashboard");
      }
    } catch (err) {
      toast.error(err.message || "Registration Failed");
    } finally {
      setSubmitting(false);
    }
  };

  const validationSchema = Yup.object({
    name: Yup.string().required("Name is required"),
    email: Yup.string()
      .required("Email is required")
      .email("Invalid email format"),
    pass: Yup.string()
      .required("Password is required")
      .min(6, "Min 6 characters"),
  });

  if (!isModalOpen) return null;

  return (
    <Formik
      onSubmit={handleSubmit}
      initialValues={{ name: "", email: "", pass: "" }}
      validationSchema={validationSchema}
    >
      {({ isSubmitting }) => (
        <Form className="modal modal-open bg-black/80" onClick={closeModal}>
          <div
            className="modal-box animate__animated animate__zoomIn bg-gray-200 flex flex-col gap-3 p-4 sm:p-6 lg:p-8 max-w-xs sm:max-w-sm lg:max-w-md"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={closeModal}
              disabled={isSubmitting}
              className="btn btn-sm btn-circle absolute bg-white text-black right-2 top-2"
            >
              ✕
            </button>

            <h3 className="font-bold text-2xl sm:text-3xl lg:text-4xl mb-4">
              Open your account in
              <span className="bg-[#5ec576] px-1 sm:px-2 ml-1 sm:ml-2">
                5 minutes
              </span>
            </h3>

            <div className="flex flex-col gap-1">
              <label className="flex flex-col sm:flex-row w-full font-semibold items-start sm:items-center gap-1 sm:gap-9 text-sm sm:text-base">
                Name
                <Field
                  name="name"
                  className="input bg-white w-full text-sm sm:text-base"
                  placeholder="write your name"
                />
              </label>
              <ErrorMessage
                name="name"
                className="text-red-500 text-xs sm:text-sm ml-0 sm:ml-24"
                component="p"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label className="flex flex-col sm:flex-row w-full font-semibold items-start sm:items-center gap-1 sm:gap-10 text-sm sm:text-base">
                Email
                <Field
                  name="email"
                  type="email"
                  className="input bg-white w-full text-sm sm:text-base"
                  placeholder="write your email"
                />
              </label>
              <ErrorMessage
                name="email"
                className="text-red-500 text-xs sm:text-sm ml-0 sm:ml-24"
                component="p"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label className="flex flex-col sm:flex-row w-full font-semibold items-start sm:items-center gap-1 sm:gap-3 text-sm sm:text-base">
                Password
                <Field
                  name="pass"
                  type="password"
                  className="input bg-white w-full text-sm sm:text-base"
                  placeholder="write your password"
                />
              </label>
              <ErrorMessage
                name="pass"
                className="text-red-500 text-xs sm:text-sm ml-0 sm:ml-24"
                component="p"
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className={`text-[#5ec576] text-lg sm:text-xl lg:text-2xl font-bold w-full mt-4 sm:mt-6 hover:scale-105 transition-transform ${
                isSubmitting ? "opacity-50 cursor-not-allowed" : ""
              }`}
            >
              {isSubmitting ? "Processing..." : "Next →"}
            </button>
            <button
              type="button"
              onClick={() => {
                closeModal();
                navigate("/login");
              }}
              disabled={isSubmitting}
              className="btn bg-transparent hover:bg-gray-300 mt-2 border-none text-black text-sm sm:text-base"
            >
              Already have account ? Please Login
            </button>
          </div>
        </Form>
      )}
    </Formik>
  );
}
