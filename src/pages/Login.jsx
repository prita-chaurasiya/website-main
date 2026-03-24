import React, { useState } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import { FaEnvelope, FaLock, FaEye, FaEyeSlash } from "react-icons/fa";
import "../styles/auth.css";

import { useNavigate } from "react-router-dom";

const Login = () => {
    const navigate = useNavigate();
    const [showPass, setShowPass] = useState(false);

    const passwordRules =
        /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?& ]{8,}$/;

    const formik = useFormik({
        initialValues: {
            email: "",
            password: "",
            remember: false,
        },

        validationSchema: Yup.object({
            email: Yup.string().email("Invalid Email").required("This field is Required"),
            password: Yup.string()
                .matches(
                    passwordRules,
                    "Invalid Password Format (Uppercase, Lowercase, Number, Special char)"
                )
                .required("This field is Required"),
        }),

        onSubmit: (values) => {
            const savedUser = JSON.parse(localStorage.getItem("userData"));

            if (!savedUser) {
                alert("No user registered yet!");
                return;
            }

            if (values.email === savedUser.email && values.password === savedUser.password) {
                alert("Login Successful!");
                navigate("/dashboard");
            } else {
                alert("Invalid Email or Password!");
            }
        },
    });

    return (
        <div className="auth-wrapper">
            <div className="auth-card">
                <h2 className="title-heading">
                    <span className="underline-part">Lo</span>
                    <span className="tight">gin</span>
                </h2>

                <form onSubmit={formik.handleSubmit}>
                    {/* Email */}
                    <div className={`input-group ${formik.touched.email && formik.errors.email ? "error" : ""}`}>
                        <FaEnvelope className="input-icon" />
                        <input
                            name="email"
                            type="email"
                            placeholder="Enter your email"
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                        />
                    </div>
                    {formik.touched.email && formik.errors.email && <p className="error">{formik.errors.email}</p>}

                    {/* Password */}
                    <div className={`input-group ${formik.touched.password && formik.errors.password ? "error" : ""}`}>
                        <FaLock className="input-icon" />
                        <input
                            name="password"
                            type={showPass ? "text" : "password"}
                            placeholder="Enter password"
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                        />
                        <span className="eye-icon" onClick={() => setShowPass(!showPass)}>
                            {showPass ? <FaEyeSlash /> : <FaEye />}
                        </span>
                    </div>
                    {formik.touched.password && formik.errors.password && <p className="error">{formik.errors.password}</p>}

                    {/* Remember + Forgot */}
                    <div className="login-options">
                        <label className="remember-check">
                            <input type="checkbox" name="remember" onChange={formik.handleChange} />
                            Remember me
                        </label>

                        <a className="forgot-link" onClick={() => navigate("/forgot-password")}>
                            Forgot password?
                        </a>
                    </div>

                    <button type="submit">Login</button>
                </form>

                <div className="auth-footer">
                    Don't have an account? <a className="signup-link" onClick={() => navigate("/signup")}>Signup</a>
                </div>
            </div>
        </div>
    );
};

export default Login;
