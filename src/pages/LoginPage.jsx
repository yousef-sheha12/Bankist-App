import axios from "axios";
import { ErrorMessage, Field, Form, Formik } from "formik";
import toast from "react-hot-toast";
import { Link, useNavigate } from "react-router-dom";
import * as Yup from "yup";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion"; // استيراد Framer Motion
import { domain } from "../store/uiStore";

const LoginPage = () => {
  const navigate = useNavigate();

  const handleSubmit = (values) => {
    let endPoint = "api/auth/local";
    let url = domain + endPoint;
    let dataToSend = {
      identifier: values.userEmail,
      password: values.userPass,
    };
    axios
      .post(url, dataToSend)
      .then((res) => {
        let token = res.data.jwt;
        values.isChecked
          ? localStorage.setItem("token", token)
          : sessionStorage.setItem("token", token);
        toast.success("Login Success");
        navigate("/dashboard");
      })
      .catch((err) => {
        toast.error(err?.response?.data?.error?.message || "Login Failed");
      });
  };

  const validationSchema = Yup.object({
    userEmail: Yup.string()
      .required("Email is required")
      .email("Invalid email format"),
    userPass: Yup.string()
      .required("Password is required")
      .min(6, "Password too short"),
  });

  // إعدادات الحركة (Animations)
  const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, staggerChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -10 },
    visible: { opacity: 1, x: 0 },
  };

  return (
    <div className="w-full h-dvh overflow-hidden flex justify-center items-center bg-gradient-to-br from-blue-50 to-gray-200 p-4">
      <motion.div
        initial="hidden"
        animate="visible"
        variants={containerVariants}
        className="w-full max-w-[450px]"
      >
        <Formik
          validationSchema={validationSchema}
          initialValues={{ userEmail: "", userPass: "", isChecked: false }}
          onSubmit={handleSubmit}
        >
          <Form className="bg-white rounded-3xl shadow-2xl p-10 flex flex-col gap-5 border border-white/50 backdrop-blur-sm">
            {/* Header */}
            <div className="text-center mb-2">
              <motion.h1
                variants={itemVariants}
                className="text-4xl font-extrabold text-[#5ec576] tracking-tight"
              >
                Welcome Back
              </motion.h1>
              <motion.p variants={itemVariants} className="text-gray-500 mt-2">
                Please enter your details to sign in
              </motion.p>
            </div>

            {/* Email Field */}
            <motion.div variants={itemVariants} className="flex flex-col gap-1">
              <label className="text-sm font-bold text-gray-700 ml-1">
                Email Address
              </label>
              <Field
                name="userEmail"
                className="input input-bordered w-full bg-gray-50 focus:bg-white transition-all duration-300 border-gray-300 focus:border-blue-500 rounded-xl"
                type="email"
                placeholder="name@company.com"
              />
              <ErrorMessage
                name="userEmail"
                component="p"
                className="text-red-500 text-xs mt-1 ml-1"
              />
            </motion.div>

            {/* Password Field */}
            <motion.div variants={itemVariants} className="flex flex-col gap-1">
              <label className="text-sm font-bold text-gray-700 ml-1">
                Password
              </label>
              <Field
                name="userPass"
                className="input input-bordered w-full bg-gray-50 focus:bg-white transition-all duration-300 border-gray-300 focus:border-blue-500 rounded-xl"
                type="password"
                placeholder="••••••••"
              />
              <ErrorMessage
                name="userPass"
                component="p"
                className="text-red-500 text-xs mt-1 ml-1"
              />
            </motion.div>

            {/* Remember Me */}
            <motion.div
              variants={itemVariants}
              className="flex items-center justify-between"
            >
              <label className="flex items-center gap-2 cursor-pointer group">
                <Field
                  name="isChecked"
                  className="checkbox checkbox-primary checkbox-sm rounded"
                  type="checkbox"
                />
                <span className="text-sm text-gray-600 group-hover:text-[#5ec576] transition-colors">
                  Remember me
                </span>
              </label>
              <Link
                to="/forgot-password"
                name="forgot"
                className="text-sm text-[#5ec576] hover:underline"
              >
                Forgot password?
              </Link>
            </motion.div>

            {/* Submit Button */}
            <motion.button
              variants={itemVariants}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              className={`btn bg-[#5ec576] w-full rounded-xl text-lg font-bold shadow-lg shadow-blue-200 border-none 
                  
                `}
            >
              Sign In
            </motion.button>

            <div className="divider text-gray-400 text-xs uppercase">OR</div>

            {/* Register Link */}
            <motion.div variants={itemVariants} className="text-center">
              <p className="text-gray-600 text-sm">
                Don't have an account?{" "}
                <Link
                  to="/"
                  className="text-[#5ec576] font-bold hover:text-blue-800 transition-colors"
                >
                  Create New Account
                </Link>
              </p>
            </motion.div>
          </Form>
        </Formik>
      </motion.div>
    </div>
  );
};

export default LoginPage;
