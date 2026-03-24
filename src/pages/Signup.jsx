import React, { useState } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import { FaUser, FaEnvelope, FaLock, FaEye, FaEyeSlash } from "react-icons/fa";
import "../styles/auth.css";

import { useNavigate } from "react-router-dom";

const Signup = () => {
    const navigate = useNavigate();
    const [showPass, setShowPass] = useState(false);
    const [showConfirm, setShowConfirm] = useState(false);

    const passwordRules =
        /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?& ]{8,}$/;

    const formik = useFormik({
        initialValues: {
            name: "",
            email: "",
            password: "",
            confirm: "",
            terms: false,
        },

        validationSchema: Yup.object({
            name: Yup.string().required("This field is name"),
            email: Yup.string().email("Invalid Email").required("This field is email"),
            password: Yup.string()
                .matches(
                    passwordRules,
                    "Password must have Uppercase, Lowercase, Number, Special char & min 8 chars"
                )
                .required("This field is password"),
            confirm: Yup.string()
                .oneOf([Yup.ref("password")], "Passwords must match")
                .required("This field is confirm"),
            terms: Yup.bool().oneOf([true], "You must accept the Terms & Conditions"),
        }),

        onSubmit: (values) => {
            const userData = {
                name: values.name,
                email: values.email,
                password: values.password,
            };

            localStorage.setItem("userData", JSON.stringify(userData));
            alert("Registration Successful!");
            navigate("/login");
        },
    });

    return (
        <div className="auth-wrapper">
            <div className="auth-card">
                <h2 className="title-heading">
                    <span className="underline-part">Re</span>
                    <span className="tight">gistration</span>
                </h2>

                <form onSubmit={formik.handleSubmit}>
                    {/* Name */}
                    <div className={`input-group ${formik.touched.name && formik.errors.name ? "error" : ""}`}>
                        <FaUser className="input-icon" />
                        <input
                            name="name"
                            type="text"
                            placeholder="Enter your name"
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                        />
                    </div>
                    {formik.touched.name && formik.errors.name && <p className="error">{formik.errors.name}</p>}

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
                            placeholder="Create a password"
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                        />
                        <span className="eye-icon" onClick={() => setShowPass(!showPass)}>
                            {showPass ? <FaEyeSlash /> : <FaEye />}
                        </span>
                    </div>
                    {formik.touched.password && formik.errors.password && <p className="error">{formik.errors.password}</p>}

                    {/* Confirm */}
                    <div className={`input-group ${formik.touched.confirm && formik.errors.confirm ? "error" : ""}`}>
                        <FaLock className="input-icon" />
                        <input
                            name="confirm"
                            type={showConfirm ? "text" : "password"}
                            placeholder="Confirm password"
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                        />
                        <span className="eye-icon" onClick={() => setShowConfirm(!showConfirm)}>
                            {showConfirm ? <FaEyeSlash /> : <FaEye />}
                        </span>
                    </div>
                    {formik.touched.confirm && formik.errors.confirm && <p className="error">{formik.errors.confirm}</p>}

                    {/* Terms */}
                    <label className="terms">
                        <input type="checkbox" name="terms" onChange={formik.handleChange} />
                        I accept the Terms & Conditions
                    </label>
                    {formik.errors.terms && <p className="error">{formik.errors.terms}</p>}

                    <button type="submit" className="auth-btn">Register</button>
                </form>

                <div className="auth-footer">
                    Already have an account? <a className="login-link" onClick={() => navigate("/login")}>Login</a>
                </div>
            </div>
        </div>
    );
};

export default Signup;
