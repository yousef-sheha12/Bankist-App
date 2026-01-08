import { ErrorMessage, Field, Form, Formik } from "formik";
import { useUIStore } from "../store/uiStore";
import * as Yup from "yup";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import toast from "react-hot-toast";
// import { useEffect } from "react";
import { domain } from "../store/uiStore";
export default function Modal() {
  const { isModalOpen, closeModal } = useUIStore();
  const navigate = useNavigate();
  const handleSubmit = (values) => {
    let endPoint = "api/auth/local/register";
    let url = domain + endPoint;
    let dataToSend = {
      username: values.name,
      email: values.email,
      password: values.pass,
    };
    axios
      .post(url, dataToSend)
      .then((res) => {
        let token = res.data.jwt;
        sessionStorage.setItem("token", token);
        toast.success("Login Success");
        navigate("/");
      })
      .catch((err) => {
        toast.error(err.response.data.error.message);
      });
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

  // useEffect(() => {
  //   let token =
  //     localStorage.getItem("token") || sessionStorage.getItem("token");
  //   if (token) navigate("/login");
  // }, [navigate]);

  if (!isModalOpen) return null;

  return (
    <Formik
      onSubmit={handleSubmit}
      initialValues={{ name: "", email: "", pass: "" }}
      validationSchema={validationSchema}
    >
      <Form className="modal modal-open bg-black/80" onClick={closeModal}>
        <div
          className="modal-box animate__animated animate__zoomIn bg-gray-200 flex flex-col gap-3 p-4 sm:p-6 lg:p-8 max-w-xs sm:max-w-sm lg:max-w-md"
          onClick={(e) => e.stopPropagation()}
        >
          <button
            type="button"
            onClick={closeModal}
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
            onClick={() => {
              closeModal();
              navigate("/dashboard");
            }}
            className="text-[#5ec576] text-lg sm:text-xl lg:text-2xl font-bold w-full mt-4 sm:mt-6 hover:scale-105 transition-transform"
          >
            Next →
          </button>
          <button
            onClick={() => {
              closeModal();
              navigate("/login");
            }}
            className="btn bg-transparent hover:bg-gray-300 mt-2 border-none text-black text-sm sm:text-base"
          >
            Already have account ? Please Login
          </button>
        </div>
      </Form>
    </Formik>
  );
}
