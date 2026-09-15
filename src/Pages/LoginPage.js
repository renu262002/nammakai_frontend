import React, {
  useState,
} from "react";

import {
  useNavigate,
} from "react-router-dom";

import Container from "react-bootstrap/Container";

import Header from "../Pages/Header";

import "../Css/LoginPage.css";


const LoginPage = () => {
  const navigate =
    useNavigate();


  /* ==========================================
     FORM DATA
  ========================================== */

  const [
    formData,
    setFormData,
  ] = useState({
    username: "",
    password: "",
    rememberMe: false,
  });


  const [
    showPassword,
    setShowPassword,
  ] = useState(false);


  const [
    error,
    setError,
  ] = useState("");


  /* ==========================================
     INPUT CHANGE
  ========================================== */

  const handleChange = (
    event
  ) => {
    const {
      name,
      value,
      type,
      checked,
    } = event.target;


    setFormData(
      (previous) => ({
        ...previous,

        [name]:
          type === "checkbox"
            ? checked
            : value,
      })
    );


    setError("");
  };


  /* ==========================================
     USERNAME CHANGE
  ========================================== */

  const handleUsernameChange = (
    event
  ) => {
    const value =
      event.target.value
        .replace(
          /\s/g,
          ""
        )
        .toLowerCase();


    setFormData(
      (previous) => ({
        ...previous,
        username: value,
      })
    );


    setError("");
  };


  /* ==========================================
     VALIDATION
  ========================================== */

  const validateForm = () => {

    if (
      !formData.username.trim()
    ) {
      return "Please enter your username.";
    }


    if (
      !formData.password
    ) {
      return "Please enter your password.";
    }


    if (
      formData.password.length < 6
    ) {
      return "Password must contain at least 6 characters.";
    }


    return "";
  };


  /* ==========================================
     LOGIN SUBMIT
  ========================================== */

  const handleSubmit = (
    event
  ) => {
    event.preventDefault();


    const validationError =
      validateForm();


    if (
      validationError
    ) {
      setError(
        validationError
      );

      return;
    }


    const loginData = {
      username:
        formData.username
          .trim()
          .toLowerCase(),

      password:
        formData.password,

      rememberMe:
        formData.rememberMe,
    };


    console.log(
      "Login Data:",
      loginData
    );


    /*
      Backend connect pannina apram:

      const response =
        await fetch(...)

      localStorage.setItem(
        "token",
        response.token
      );
    */


    alert(
      "Login successful!"
    );


    navigate("/");
  };


  /* ==========================================
     FORGOT PASSWORD
  ========================================== */

  const handleForgotPassword =
    () => {

      alert(
        "Forgot Password feature will be added soon."
      );

    };


  return (
    <div className="login-page">

      <Header />


      <main className="login-main">

        <Container>

          <div className="login-shell">


            {/* ==================================
                LEFT PANEL
            ================================== */}

            <aside className="login-brand-panel">


              <div className="login-brand-content">

                <span className="login-brand-badge">
                  NAMMAKAI
                </span>


                <h1>
                  Welcome
                  <br />

                  back to
                  <br />

                  NammaKai.
                </h1>


                <p>
                  Login using your
                  username to manage
                  bookings and access
                  trusted local services.
                </p>


                <div className="login-trust-list">


                  <div className="login-trust-item">

                    <span>
                      ✓
                    </span>


                    <div>

                      <strong>
                        Quick Booking
                      </strong>

                      <small>
                        Book local services easily
                      </small>

                    </div>

                  </div>


                  <div className="login-trust-item">

                    <span>
                      ✓
                    </span>


                    <div>

                      <strong>
                        Track Your Bookings
                      </strong>

                      <small>
                        View booking status anytime
                      </small>

                    </div>

                  </div>


                  <div className="login-trust-item">

                    <span>
                      ✓
                    </span>


                    <div>

                      <strong>
                        Trusted Professionals
                      </strong>

                      <small>
                        Verified local service experts
                      </small>

                    </div>

                  </div>


                  <div className="login-trust-item">

                    <span>
                      ✓
                    </span>


                    <div>

                      <strong>
                        Local Support
                      </strong>

                      <small>
                        Help whenever you need it
                      </small>

                    </div>

                  </div>

                </div>

              </div>


              <div className="login-brand-footer">

                <span>
                  Namma
                </span>

                <strong>
                  Kai
                </strong>


                <p>
                  Your Local Helping Hand
                </p>

              </div>

            </aside>


            {/* ==================================
                RIGHT PANEL
            ================================== */}

            <section className="login-form-panel">

              <div className="login-form-wrapper">


                {/* HEADER */}

                <div className="login-form-header">

                  <div className="login-user-icon">
                    👤
                  </div>


                  <div>

                    <h2>
                      Login to NammaKai
                    </h2>

                    <p>
                      Enter your username
                      and password.
                    </p>

                  </div>

                </div>


                {/* FORM */}

                <form
                  className="login-form"
                  onSubmit={
                    handleSubmit
                  }
                >


                  {/* =================================
                      USERNAME
                  ================================= */}

                  <div className="login-field">

                    <label htmlFor="username">

                      Username

                      <span>
                        *
                      </span>

                    </label>


                    <div className="login-input-wrapper">

                      <span className="login-input-icon">
                        @
                      </span>


                      <input
                        id="username"
                        type="text"
                        name="username"
                        placeholder="Enter your username"
                        value={
                          formData.username
                        }
                        onChange={
                          handleUsernameChange
                        }
                        autoComplete="username"
                      />

                    </div>


                    <small className="login-username-help">

                      Use the username
                      created during signup.
                      If you selected email
                      as username, enter your
                      email address here.

                    </small>

                  </div>


                  {/* =================================
                      PASSWORD
                  ================================= */}

                  <div className="login-field">

                    <div className="login-password-label">

                      <label htmlFor="password">

                        Password

                        <span>
                          *
                        </span>

                      </label>


                      <button
                        type="button"
                        className="login-forgot-button"
                        onClick={
                          handleForgotPassword
                        }
                      >
                        Forgot Password?
                      </button>

                    </div>


                    <div className="login-password-wrapper">

                      <span className="login-input-icon">
                        🔒
                      </span>


                      <input
                        id="password"
                        type={
                          showPassword
                            ? "text"
                            : "password"
                        }
                        name="password"
                        placeholder="Enter your password"
                        value={
                          formData.password
                        }
                        onChange={
                          handleChange
                        }
                        autoComplete="current-password"
                      />


                      <button
                        type="button"
                        className="login-password-toggle"
                        onClick={() =>
                          setShowPassword(
                            (previous) =>
                              !previous
                          )
                        }
                        aria-label="Toggle password visibility"
                      >

                        {
                          showPassword
                            ? "🙈"
                            : "👁️"
                        }

                      </button>

                    </div>

                  </div>


                  {/* =================================
                      REMEMBER ME
                  ================================= */}

                  <label className="login-remember">

                    <input
                      type="checkbox"
                      name="rememberMe"
                      checked={
                        formData.rememberMe
                      }
                      onChange={
                        handleChange
                      }
                    />


                    <span>
                      Remember me
                    </span>

                  </label>


                  {/* ERROR */}

                  {error && (

                    <div className="login-error">

                      <span>
                        ⚠️
                      </span>

                      <span>
                        {error}
                      </span>

                    </div>

                  )}


                  {/* LOGIN */}

                  <button
                    type="submit"
                    className="login-submit-button"
                  >

                    <span>
                      Login
                    </span>

                    <span>
                      →
                    </span>

                  </button>


                  {/* DIVIDER */}

                  <div className="login-divider">

                    <span>
                      New to NammaKai?
                    </span>

                  </div>


                  {/* SIGNUP */}

                  <button
                    type="button"
                    className="login-signup-button"
                    onClick={() =>
                      navigate(
                        "/signup"
                      )
                    }
                  >

                    Create New Account

                  </button>

                </form>


                {/* SECURITY */}

                <div className="login-security-note">

                  <span>
                    🛡️
                  </span>


                  <p>
                    Your account
                    information is
                    protected and used
                    only to provide
                    NammaKai services.
                  </p>

                </div>

              </div>

            </section>

          </div>

        </Container>

      </main>

    </div>
  );
};


export default LoginPage;