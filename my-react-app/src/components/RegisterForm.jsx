import { useFormik } from "formik";
import * as Yup from "yup";

function RegisterForm() {
  const formik = useFormik({
    initialValues: {
      name: "",
      email: "",
      password: "",
    },

    validationSchema: Yup.object({
      name: Yup.string()
        .min(3, "Minimum 3 characters")
        .required("Name is required"),

      email: Yup.string()
        .email("Invalid email")
        .required("Email is required"),

      password: Yup.string()
        .min(6, "Minimum 6 characters")
        .required("Password is required"),
    }),

    onSubmit: (values) => {
      alert(JSON.stringify(values, null, 2));
    },
  });

  return (
    <form onSubmit={formik.handleSubmit}>

      <h2>Register</h2>

      {/* Name */}

      <input
        type="text"
        name="name"
        placeholder="Enter Name"
        value={formik.values.name}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
      />

      {formik.touched.name && formik.errors.name && (
        <p>{formik.errors.name}</p>
      )}

      {/* Email */}

      <input
        type="email"
        name="email"
        placeholder="Enter Email"
        value={formik.values.email}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
      />

      {formik.touched.email && formik.errors.email && (
        <p>{formik.errors.email}</p>
      )}

      {/* Password */}

      <input
        type="password"
        name="password"
        placeholder="Enter Password"
        value={formik.values.password}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
      />

      {formik.touched.password && formik.errors.password && (
        <p>{formik.errors.password}</p>
      )}

      <button type="submit">
        Register
      </button>

    </form>
  );
}

export default RegisterForm;