import React, {
  useEffect,
  useState,
} from "react";

import {
  useNavigate,
} from "react-router-dom";

import Container from "react-bootstrap/Container";

import Header from "../Pages/Header";

import "../Css/SignupPage.css";


const SignupPage = () => {
  const navigate = useNavigate();


  /* ==========================================
     FORM DATA
  ========================================== */

  const [formData, setFormData] =
    useState({
      fullName: "",
      mobile: "",
      email: "",

      username: "",
      useEmailAsUsername: false,

      pincode: "",
      city: "",
      district: "",
      state: "",
      address: "",

      password: "",
      confirmPassword: "",

      termsAccepted: false,
    });


  /* ==========================================
     PASSWORD VISIBILITY
  ========================================== */

  const [
    showPassword,
    setShowPassword,
  ] = useState(false);


  const [
    showConfirmPassword,
    setShowConfirmPassword,
  ] = useState(false);


  /* ==========================================
     FORM ERROR
  ========================================== */

  const [
    error,
    setError,
  ] = useState("");


  /* ==========================================
     PINCODE STATES
  ========================================== */

  const [
    pincodeLoading,
    setPincodeLoading,
  ] = useState(false);


  const [
    pincodeError,
    setPincodeError,
  ] = useState("");


  const [
    areaOptions,
    setAreaOptions,
  ] = useState([]);


  const [
    pincodeVerified,
    setPincodeVerified,
  ] = useState(false);


  /* ==========================================
     PINCODE AUTO LOOKUP
  ========================================== */

  useEffect(() => {
    if (
      formData.pincode.length !== 6
    ) {
      return;
    }


    const controller =
      new AbortController();


    const fetchPincodeDetails =
      async () => {
        try {
          setPincodeLoading(true);

          setPincodeError("");

          setPincodeVerified(false);


          const response =
            await fetch(
              `https://api.pincodeapi.in/api/v1/pincode/${formData.pincode}`,
              {
                signal:
                  controller.signal,
              }
            );


          if (!response.ok) {
            throw new Error(
              "Unable to find pincode"
            );
          }


          const result =
            await response.json();


          const postOffices =
            result?.data
              ?.post_offices || [];


          if (
            !result?.success ||
            postOffices.length === 0
          ) {
            throw new Error(
              "Invalid pincode"
            );
          }


          const firstOffice =
            postOffices[0];


          /* ======================================
             UNIQUE AREA NAMES
          ====================================== */

          const availableAreas =
            [
              ...new Set(
                postOffices
                  .map(
                    (office) =>
                      office.office_name
                  )
                  .filter(Boolean)
              ),
            ];


          setAreaOptions(
            availableAreas
          );


          setFormData(
            (previous) => ({
              ...previous,

              state:
                firstOffice.state ||
                "",

              district:
                firstOffice.district ||
                "",

              city:
                availableAreas[0] ||
                firstOffice.district ||
                "",
            })
          );


          setPincodeVerified(
            true
          );

        } catch (fetchError) {

          if (
            fetchError.name ===
            "AbortError"
          ) {
            return;
          }


          console.error(
            "Pincode lookup error:",
            fetchError
          );


          setAreaOptions([]);


          setPincodeVerified(
            false
          );


          setFormData(
            (previous) => ({
              ...previous,

              city: "",
              district: "",
              state: "",
            })
          );


          setPincodeError(
            "Pincode not found. Please check the 6 digit pincode."
          );

        } finally {

          if (
            !controller.signal
              .aborted
          ) {
            setPincodeLoading(
              false
            );
          }

        }
      };


    fetchPincodeDetails();


    return () => {
      controller.abort();
    };

  }, [formData.pincode]);


  /* ==========================================
     NORMAL INPUT CHANGE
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
      (previous) => {
        const updatedData = {
          ...previous,

          [name]:
            type === "checkbox"
              ? checked
              : value,
        };


        /* ======================================
           EMAIL CHANGE
           IF EMAIL IS USERNAME
        ====================================== */

        if (
          name === "email" &&
          previous.useEmailAsUsername
        ) {
          updatedData.username =
            value
              .trim()
              .toLowerCase();
        }


        return updatedData;
      }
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
        .toLowerCase()
        .replace(/\s/g, "")
        .slice(0, 30);


    setFormData(
      (previous) => ({
        ...previous,
        username: value,
      })
    );


    setError("");
  };


  /* ==========================================
     USE EMAIL AS USERNAME
  ========================================== */

  const handleEmailUsernameToggle = (
    event
  ) => {
    const checked =
      event.target.checked;


    setFormData(
      (previous) => ({
        ...previous,

        useEmailAsUsername:
          checked,

        username:
          checked
            ? previous.email
                .trim()
                .toLowerCase()
            : "",
      })
    );


    setError("");
  };


  /* ==========================================
     MOBILE NUMBER
  ========================================== */

  const handleMobileChange = (
    event
  ) => {
    const value =
      event.target.value
        .replace(
          /\D/g,
          ""
        )
        .slice(
          0,
          10
        );


    setFormData(
      (previous) => ({
        ...previous,

        mobile: value,
      })
    );


    setError("");
  };


  /* ==========================================
     PINCODE CHANGE
  ========================================== */

  const handlePincodeChange = (
    event
  ) => {
    const value =
      event.target.value
        .replace(
          /\D/g,
          ""
        )
        .slice(
          0,
          6
        );


    setFormData(
      (previous) => ({
        ...previous,

        pincode: value,

        city: "",
        district: "",
        state: "",
      })
    );


    setAreaOptions([]);

    setPincodeVerified(false);

    setPincodeError("");

    setError("");
  };


  /* ==========================================
     VALIDATION
  ========================================== */

  const validateForm = () => {

    if (
      !formData.fullName.trim()
    ) {
      return "Please enter your full name.";
    }


    if (
      formData.mobile.length !== 10
    ) {
      return "Please enter a valid 10 digit mobile number.";
    }


    const emailPattern =
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


    if (
      !emailPattern.test(
        formData.email.trim()
      )
    ) {
      return "Please enter a valid email address.";
    }


    if (
      !formData.username.trim()
    ) {
      return "Please enter a username.";
    }


    /* ======================================
       CUSTOM USERNAME VALIDATION

       If email is username,
       normal email validation already
       handles it.
    ====================================== */

    if (
      !formData.useEmailAsUsername
    ) {
      const usernamePattern =
        /^[a-zA-Z0-9._]{4,30}$/;


      if (
        !usernamePattern.test(
          formData.username.trim()
        )
      ) {
        return "Username must be 4-30 characters. Use only letters, numbers, dot or underscore.";
      }
    }


    if (
      formData.pincode.length !== 6
    ) {
      return "Please enter a valid 6 digit pincode.";
    }


    if (
      !pincodeVerified
    ) {
      return "Please enter a valid pincode and wait for location verification.";
    }


    if (
      !formData.city
    ) {
      return "Please select your city / area.";
    }


    if (
      !formData.district
    ) {
      return "District could not be identified.";
    }


    if (
      !formData.state
    ) {
      return "State could not be identified.";
    }


    if (
      !formData.address.trim()
    ) {
      return "Please enter your complete address.";
    }


    if (
      formData.password.length < 6
    ) {
      return "Password must contain at least 6 characters.";
    }


    if (
      formData.password !==
      formData.confirmPassword
    ) {
      return "Password and confirm password do not match.";
    }


    if (
      !formData.termsAccepted
    ) {
      return "Please accept the Terms & Privacy Policy.";
    }


    return "";
  };


  /* ==========================================
     SUBMIT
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


    const signupData = {
      fullName:
        formData.fullName
          .trim(),

      mobile:
        formData.mobile,

      email:
        formData.email
          .trim()
          .toLowerCase(),

      username:
        formData.username
          .trim()
          .toLowerCase(),

      address: {
        addressLine:
          formData.address
            .trim(),

        city:
          formData.city,

        district:
          formData.district,

        state:
          formData.state,

        pincode:
          formData.pincode,
      },

      password:
        formData.password,
    };


    console.log(
      "Signup Data:",
      signupData
    );


    alert(
      `Account created successfully!\nYour username: ${signupData.username}`
    );


    navigate(
      "/login"
    );
  };


  return (
    <div className="signup-page">

      <Header />


      <main className="signup-main">

        <Container>

          <div className="signup-shell">


            {/* ==================================
                LEFT PANEL
            ================================== */}

            <aside className="signup-brand-panel">

              <div>

                <span className="signup-brand-tag">
                  NAMMAKAI
                </span>


                <h1>
                  Local services.
                  <br />

                  One simple
                  <br />

                  account.
                </h1>


                <p>
                  Create your account
                  and connect with
                  trusted local service
                  professionals around
                  your location.
                </p>

              </div>


              <div className="signup-brand-features">


                <div>

                  <span>
                    ✓
                  </span>


                  <div>

                    <strong>
                      Verified Professionals
                    </strong>

                    <small>
                      Trusted local experts
                    </small>

                  </div>

                </div>


                <div>

                  <span>
                    ✓
                  </span>


                  <div>

                    <strong>
                      Easy Booking
                    </strong>

                    <small>
                      Book in just a few steps
                    </small>

                  </div>

                </div>


                <div>

                  <span>
                    ✓
                  </span>


                  <div>

                    <strong>
                      Smart Address
                    </strong>

                    <small>
                      Auto location using pincode
                    </small>

                  </div>

                </div>


                <div>

                  <span>
                    ✓
                  </span>


                  <div>

                    <strong>
                      Local Support
                    </strong>

                    <small>
                      Help when you need it
                    </small>

                  </div>

                </div>

              </div>


              <div className="signup-brand-footer">

                NammaKai
                <br />

                Your Local Helping Hand

              </div>

            </aside>


            {/* ==================================
                RIGHT PANEL
            ================================== */}

            <section className="signup-form-panel">


              {/* FORM HEADER */}

              <div className="signup-form-heading">

                <div className="signup-user-icon">
                  👤
                </div>


                <div>

                  <h2>
                    Create Account
                  </h2>

                  <p>
                    Fill in your details
                    to get started.
                  </p>

                </div>

              </div>


              <form
                className="signup-form"
                onSubmit={
                  handleSubmit
                }
              >


                {/* =================================
                    01 PERSONAL DETAILS
                ================================= */}

                <section className="signup-form-section">

                  <div className="signup-section-heading">

                    <span>
                      01
                    </span>


                    <div>

                      <strong>
                        Personal Details
                      </strong>

                      <small>
                        Basic account information
                      </small>

                    </div>

                  </div>


                  {/* FULL NAME */}

                  <div className="signup-field">

                    <label htmlFor="fullName">

                      Full Name

                      <span>
                        *
                      </span>

                    </label>


                    <input
                      id="fullName"
                      type="text"
                      name="fullName"
                      placeholder="Enter your full name"
                      value={
                        formData.fullName
                      }
                      onChange={
                        handleChange
                      }
                    />

                  </div>


                  <div className="signup-grid-two">


                    {/* MOBILE */}

                    <div className="signup-field">

                      <label htmlFor="mobile">

                        Mobile Number

                        <span>
                          *
                        </span>

                      </label>


                      <div className="signup-mobile-input">

                        <span>
                          +91
                        </span>


                        <input
                          id="mobile"
                          type="tel"
                          inputMode="numeric"
                          placeholder="98765 43210"
                          value={
                            formData.mobile
                          }
                          onChange={
                            handleMobileChange
                          }
                        />

                      </div>

                    </div>


                    {/* EMAIL */}

                    <div className="signup-field">

                      <label htmlFor="email">

                        Email Address

                        <span>
                          *
                        </span>

                      </label>


                      <input
                        id="email"
                        type="email"
                        name="email"
                        placeholder="name@email.com"
                        value={
                          formData.email
                        }
                        onChange={
                          handleChange
                        }
                      />

                    </div>

                  </div>


                  {/* =================================
                      USERNAME
                  ================================= */}

                  <div className="signup-field signup-username-field">

                    <label htmlFor="username">

                      Username

                      <span>
                        *
                      </span>

                    </label>


                    <div className="signup-username-wrapper">

                      <span className="signup-username-icon">
                        @
                      </span>


                      <input
                        id="username"
                        type="text"
                        name="username"
                        placeholder="Choose your username"
                        value={
                          formData.username
                        }
                        onChange={
                          handleUsernameChange
                        }
                        readOnly={
                          formData.useEmailAsUsername
                        }
                        className={
                          formData.useEmailAsUsername
                            ? "username-readonly"
                            : ""
                        }
                      />

                    </div>


                    {/* EMAIL AS USERNAME */}

                    <label className="signup-email-username-option">

                      <input
                        type="checkbox"
                        checked={
                          formData.useEmailAsUsername
                        }
                        onChange={
                          handleEmailUsernameToggle
                        }
                      />


                      <span>
                        Use my email address
                        as my username
                      </span>

                    </label>


                    {/* USERNAME CONFIRMATION */}

                    {
                      formData.useEmailAsUsername &&
                      formData.username && (

                        <div className="signup-username-info">

                          <span>
                            ✓
                          </span>


                          <div>

                            <strong>
                              Your username will be
                            </strong>

                            <small>
                              {
                                formData.username
                              }
                            </small>

                          </div>

                        </div>

                      )
                    }


                    <small className="signup-field-help">

                      You will use this
                      username when logging
                      in to NammaKai.

                    </small>

                  </div>

                </section>


                {/* =================================
                    02 ADDRESS DETAILS
                ================================= */}

                <section className="signup-form-section">

                  <div className="signup-section-heading">

                    <span>
                      02
                    </span>


                    <div>

                      <strong>
                        Address Details
                      </strong>

                      <small>
                        Enter pincode to
                        find your location
                        automatically
                      </small>

                    </div>

                  </div>


                  {/* PINCODE */}

                  <div className="signup-field">

                    <label htmlFor="pincode">

                      Pincode

                      <span>
                        *
                      </span>

                    </label>


                    <div className="signup-pincode-wrapper">

                      <input
                        id="pincode"
                        type="text"
                        inputMode="numeric"
                        placeholder="Enter 6 digit pincode"
                        value={
                          formData.pincode
                        }
                        onChange={
                          handlePincodeChange
                        }
                      />


                      {pincodeLoading && (

                        <span className="signup-pincode-status loading">

                          <span className="signup-mini-spinner" />

                          Checking

                        </span>

                      )}


                      {
                        pincodeVerified &&
                        !pincodeLoading && (

                          <span className="signup-pincode-status success">

                            ✓ Found

                          </span>

                        )
                      }

                    </div>


                    {
                      formData.pincode.length > 0 &&
                      formData.pincode.length < 6 && (

                        <small className="signup-pincode-help">

                          Enter all 6 digits
                          to auto-fill your
                          location.

                        </small>

                      )
                    }


                    {pincodeError && (

                      <small className="signup-pincode-error">

                        ⚠️{" "}
                        {
                          pincodeError
                        }

                      </small>

                    )}

                  </div>


                  {/* =================================
                      STATE DISTRICT CITY
                  ================================= */}

                  <div className="signup-location-grid">


                    {/* STATE */}

                    <div className="signup-field">

                      <label>
                        State
                      </label>


                      <div className="signup-auto-input">

                        <input
                          type="text"
                          placeholder="Auto-filled"
                          value={
                            formData.state
                          }
                          readOnly
                        />


                        {
                          formData.state && (

                            <span>
                              ✓
                            </span>

                          )
                        }

                      </div>

                    </div>


                    {/* DISTRICT */}

                    <div className="signup-field">

                      <label>
                        District
                      </label>


                      <div className="signup-auto-input">

                        <input
                          type="text"
                          placeholder="Auto-filled"
                          value={
                            formData.district
                          }
                          readOnly
                        />


                        {
                          formData.district && (

                            <span>
                              ✓
                            </span>

                          )
                        }

                      </div>

                    </div>


                    {/* CITY / AREA */}

                    <div className="signup-field">

                      <label>

                        City / Area

                        <span>
                          *
                        </span>

                      </label>


                      {
                        areaOptions.length > 1 ? (

                          <select
                            name="city"
                            value={
                              formData.city
                            }
                            onChange={
                              handleChange
                            }
                          >

                            {
                              areaOptions.map(
                                (
                                  area
                                ) => (

                                  <option
                                    key={
                                      area
                                    }
                                    value={
                                      area
                                    }
                                  >
                                    {
                                      area
                                    }
                                  </option>

                                )
                              )
                            }

                          </select>

                        ) : (

                          <div className="signup-auto-input">

                            <input
                              type="text"
                              placeholder="Auto-filled"
                              value={
                                formData.city
                              }
                              readOnly
                            />


                            {
                              formData.city && (

                                <span>
                                  ✓
                                </span>

                              )
                            }

                          </div>

                        )
                      }

                    </div>

                  </div>


                  {/* LOCATION FOUND */}

                  {pincodeVerified && (

                    <div className="signup-location-found">

                      <span className="signup-location-found-icon">
                        📍
                      </span>


                      <div>

                        <strong>
                          Location Found
                        </strong>


                        <p>

                          {
                            formData.city
                          }

                          {
                            formData.district
                              ? `, ${formData.district}`
                              : ""
                          }

                          {
                            formData.state
                              ? `, ${formData.state}`
                              : ""
                          }

                          {
                            formData.pincode
                              ? ` - ${formData.pincode}`
                              : ""
                          }

                        </p>

                      </div>

                    </div>

                  )}


                  {/* FULL ADDRESS */}

                  <div className="signup-field signup-address-field">

                    <label htmlFor="address">

                      Full Address

                      <span>
                        *
                      </span>

                    </label>


                    <textarea
                      id="address"
                      name="address"
                      rows="3"
                      placeholder="Door No, Street, Area, Landmark..."
                      value={
                        formData.address
                      }
                      onChange={
                        handleChange
                      }
                    />


                    <small className="signup-field-help">

                      Example: 12/4,
                      Main Road,
                      Near Bus Stand

                    </small>

                  </div>

                </section>


                {/* =================================
                    03 ACCOUNT SECURITY
                ================================= */}

                <section className="signup-form-section">

                  <div className="signup-section-heading">

                    <span>
                      03
                    </span>


                    <div>

                      <strong>
                        Account Security
                      </strong>

                      <small>
                        Create your login password
                      </small>

                    </div>

                  </div>


                  <div className="signup-grid-two">


                    {/* PASSWORD */}

                    <div className="signup-field">

                      <label htmlFor="password">

                        Password

                        <span>
                          *
                        </span>

                      </label>


                      <div className="signup-password">

                        <input
                          id="password"
                          type={
                            showPassword
                              ? "text"
                              : "password"
                          }
                          name="password"
                          placeholder="Minimum 6 characters"
                          value={
                            formData.password
                          }
                          onChange={
                            handleChange
                          }
                        />


                        <button
                          type="button"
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


                    {/* CONFIRM PASSWORD */}

                    <div className="signup-field">

                      <label htmlFor="confirmPassword">

                        Confirm Password

                        <span>
                          *
                        </span>

                      </label>


                      <div className="signup-password">

                        <input
                          id="confirmPassword"
                          type={
                            showConfirmPassword
                              ? "text"
                              : "password"
                          }
                          name="confirmPassword"
                          placeholder="Re-enter password"
                          value={
                            formData.confirmPassword
                          }
                          onChange={
                            handleChange
                          }
                        />


                        <button
                          type="button"
                          onClick={() =>
                            setShowConfirmPassword(
                              (previous) =>
                                !previous
                            )
                          }
                          aria-label="Toggle confirm password visibility"
                        >

                          {
                            showConfirmPassword
                              ? "🙈"
                              : "👁️"
                          }

                        </button>

                      </div>

                    </div>

                  </div>

                </section>


                {/* =================================
                    TERMS
                ================================= */}

                <label className="signup-terms">

                  <input
                    type="checkbox"
                    name="termsAccepted"
                    checked={
                      formData.termsAccepted
                    }
                    onChange={
                      handleChange
                    }
                  />


                  <span>

                    I agree to the{" "}

                    <button
                      type="button"
                    >
                      Terms & Conditions
                    </button>

                    {" "}and{" "}

                    <button
                      type="button"
                    >
                      Privacy Policy
                    </button>

                  </span>

                </label>


                {/* ERROR */}

                {error && (

                  <div className="signup-error">

                    <span>
                      ⚠️
                    </span>

                    <span>
                      {error}
                    </span>

                  </div>

                )}


                {/* CREATE ACCOUNT */}

                <button
                  type="submit"
                  className="signup-create-button"
                >

                  <span>
                    Create My Account
                  </span>

                  <span>
                    →
                  </span>

                </button>


                {/* LOGIN */}

                <p className="signup-login">

                  Already have an
                  account?

                  <button
                    type="button"
                    onClick={() =>
                      navigate(
                        "/login"
                      )
                    }
                  >
                    Login
                  </button>

                </p>

              </form>

            </section>

          </div>

        </Container>

      </main>

    </div>
  );
};


export default SignupPage;