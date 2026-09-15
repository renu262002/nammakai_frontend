import React, { useState } from "react";

import {
 
  FiSave,
  FiRefreshCw,
  FiMapPin,
  FiPhone,
  FiMail,
  FiGlobe,
  FiCalendar,
  FiBell,
  FiCreditCard,
  FiPercent,
  FiShield,
  FiUser,
  FiCheckCircle,
  FiAlertCircle,
  FiLock,
  FiChevronRight,
  FiBriefcase,
} from "react-icons/fi";

import AdminSidebar from "./AdminSidebar";

import "../Css/AdminSettingsPage.css";


/* =========================================================
   TOGGLE
========================================================= */

const SettingsToggle = ({
  checked,
  onChange,
}) => {

  return (

    <button
      type="button"
      className={
        checked
          ? "settings2-toggle active"
          : "settings2-toggle"
      }
      onClick={() =>
        onChange(!checked)
      }
    >

      <span />

    </button>

  );

};


/* =========================================================
   MAIN COMPONENT
========================================================= */

const AdminSettingsPage = () => {

  const [
    sidebarOpen,
    setSidebarOpen,
  ] = useState(false);


  const [
    searchTerm,
    setSearchTerm,
  ] = useState("");


  /* =====================================================
     BUSINESS
  ===================================================== */

  const [
    businessName,
    setBusinessName,
  ] = useState("NammaKai");


  const [
    phone,
    setPhone,
  ] = useState(
    "+91 98765 43210"
  );


  const [
    email,
    setEmail,
  ] = useState(
    "support@nammakai.com"
  );


  const [
    website,
    setWebsite,
  ] = useState(
    "www.nammakai.com"
  );


  /* =====================================================
     BOOKING
  ===================================================== */

  const [
    sameDayBooking,
    setSameDayBooking,
  ] = useState(true);


  const [
    emergencyBooking,
    setEmergencyBooking,
  ] = useState(true);


  const [
    autoAssign,
    setAutoAssign,
  ] = useState(false);


  const [
    advanceTime,
    setAdvanceTime,
  ] = useState("60");


  /* =====================================================
     AREA
  ===================================================== */

  const [
    city,
    setCity,
  ] = useState("Tenkasi");


  const [
    radius,
    setRadius,
  ] = useState("25");


  const [
    outsideArea,
    setOutsideArea,
  ] = useState(false);


  /* =====================================================
     PAYMENTS
  ===================================================== */

  const [
    commission,
    setCommission,
  ] = useState("15");


  const [
    platformFee,
    setPlatformFee,
  ] = useState("20");


  const [
    cashPayment,
    setCashPayment,
  ] = useState(true);


  const [
    onlinePayment,
    setOnlinePayment,
  ] = useState(true);


  /* =====================================================
     NOTIFICATIONS
  ===================================================== */

  const [
    bookingAlert,
    setBookingAlert,
  ] = useState(true);


  const [
    complaintAlert,
    setComplaintAlert,
  ] = useState(true);


  const [
    paymentAlert,
    setPaymentAlert,
  ] = useState(true);


  const [
    providerAlert,
    setProviderAlert,
  ] = useState(false);


  /* =====================================================
     SECURITY
  ===================================================== */

  const [
    twoFactor,
    setTwoFactor,
  ] = useState(false);


  const [
    loginAlert,
    setLoginAlert,
  ] = useState(true);


  /* =====================================================
     SAVE STATE
  ===================================================== */

  const [
    saved,
    setSaved,
  ] = useState(false);


  const handleSave = () => {

    setSaved(true);

    setTimeout(() => {

      setSaved(false);

    }, 2200);

  };


  return (

    <AdminSidebar
      sidebarOpen={
        sidebarOpen
      }
      setSidebarOpen={
        setSidebarOpen
      }
      searchTerm={
        searchTerm
      }
      setSearchTerm={
        setSearchTerm
      }
      searchPlaceholder="Search settings..."
    >

      <main className="settings2-page">


        {/* =================================================
            HEADER
        ================================================= */}

        <section className="settings2-header">

          <div>

            <p className="settings2-breadcrumb">
              Admin / Settings
            </p>


            <h1>
              System Settings
            </h1>


            <p>
              Configure your NammaKai
              administration preferences.
            </p>

          </div>


          <div className="settings2-header-actions">

            <button
              type="button"
              className="settings2-reset"
            >

              <FiRefreshCw />

              Reset

            </button>


            <button
              type="button"
              className={
                saved
                  ? "settings2-save saved"
                  : "settings2-save"
              }
              onClick={
                handleSave
              }
            >

              {saved ? (
                <>
                  <FiCheckCircle />
                  Saved
                </>
              ) : (
                <>
                  <FiSave />
                  Save Changes
                </>
              )}

            </button>

          </div>

        </section>


        {/* =================================================
            ADMIN OVERVIEW
        ================================================= */}

        <section className="settings2-admin-card">

          <div className="settings2-admin-profile">

            <div className="settings2-avatar">
              A
            </div>


            <div>

              <span>
                Administrator
              </span>

              <h2>
                NammaKai Admin
              </h2>

              <p>
                Super Admin • Full access
              </p>

            </div>

          </div>


          <div className="settings2-account-status">

            <div>

              <FiCheckCircle />

              <span>
                Account
              </span>

              <strong>
                Active
              </strong>

            </div>


            <div>

              <FiShield />

              <span>
                Security
              </span>

              <strong>
                Good
              </strong>

            </div>


            <div>

              <FiMapPin />

              <span>
                Service Area
              </span>

              <strong>
                Tenkasi
              </strong>

            </div>

          </div>

        </section>


        {/* =================================================
            SETTINGS GRID
        ================================================= */}

        <section className="settings2-grid">


          {/* =================================================
              BUSINESS PROFILE
          ================================================= */}

          <article className="settings2-card settings2-business-card">

            <div className="settings2-card-heading">

              <div className="settings2-icon blue">

                <FiBriefcase />

              </div>


              <div>

                <h3>
                  Business Profile
                </h3>

                <p>
                  Basic company information.
                </p>

              </div>

            </div>


            <div className="settings2-form-grid">


              <div className="settings2-field full">

                <label>
                  Business Name
                </label>

                <input
                  type="text"
                  value={
                    businessName
                  }
                  onChange={(
                    event
                  ) =>
                    setBusinessName(
                      event.target.value
                    )
                  }
                />

              </div>


              <div className="settings2-field">

                <label>
                  Support Phone
                </label>

                <div className="settings2-input-icon">

                  <FiPhone />

                  <input
                    type="text"
                    value={
                      phone
                    }
                    onChange={(
                      event
                    ) =>
                      setPhone(
                        event.target.value
                      )
                    }
                  />

                </div>

              </div>


              <div className="settings2-field">

                <label>
                  Support Email
                </label>

                <div className="settings2-input-icon">

                  <FiMail />

                  <input
                    type="email"
                    value={
                      email
                    }
                    onChange={(
                      event
                    ) =>
                      setEmail(
                        event.target.value
                      )
                    }
                  />

                </div>

              </div>


              <div className="settings2-field full">

                <label>
                  Website
                </label>

                <div className="settings2-input-icon">

                  <FiGlobe />

                  <input
                    type="text"
                    value={
                      website
                    }
                    onChange={(
                      event
                    ) =>
                      setWebsite(
                        event.target.value
                      )
                    }
                  />

                </div>

              </div>

            </div>

          </article>


          {/* =================================================
              BOOKING SETTINGS
          ================================================= */}

          <article className="settings2-card">

            <div className="settings2-card-heading">

              <div className="settings2-icon orange">

                <FiCalendar />

              </div>


              <div>

                <h3>
                  Booking Rules
                </h3>

                <p>
                  Control booking behaviour.
                </p>

              </div>

            </div>


            <div className="settings2-small-field">

              <div>

                <label>
                  Minimum advance booking
                </label>

                <span>
                  Customer booking notice time
                </span>

              </div>


              <div className="settings2-unit-input">

                <input
                  type="number"
                  value={
                    advanceTime
                  }
                  onChange={(
                    event
                  ) =>
                    setAdvanceTime(
                      event.target.value
                    )
                  }
                />

                <span>
                  Min
                </span>

              </div>

            </div>


            <div className="settings2-option-list">

              <div className="settings2-option">

                <div>

                  <strong>
                    Same-Day Booking
                  </strong>

                  <span>
                    Allow bookings for today
                  </span>

                </div>

                <SettingsToggle
                  checked={
                    sameDayBooking
                  }
                  onChange={
                    setSameDayBooking
                  }
                />

              </div>


              <div className="settings2-option">

                <div>

                  <strong>
                    Emergency Booking
                  </strong>

                  <span>
                    Enable emergency requests
                  </span>

                </div>

                <SettingsToggle
                  checked={
                    emergencyBooking
                  }
                  onChange={
                    setEmergencyBooking
                  }
                />

              </div>


              <div className="settings2-option">

                <div>

                  <strong>
                    Auto Assign Provider
                  </strong>

                  <span>
                    Assign nearby provider automatically
                  </span>

                </div>

                <SettingsToggle
                  checked={
                    autoAssign
                  }
                  onChange={
                    setAutoAssign
                  }
                />

              </div>

            </div>

          </article>


          {/* =================================================
              SERVICE AREA
          ================================================= */}

          <article className="settings2-card">

            <div className="settings2-card-heading">

              <div className="settings2-icon green">

                <FiMapPin />

              </div>


              <div>

                <h3>
                  Service Area
                </h3>

                <p>
                  Manage operating locations.
                </p>

              </div>

            </div>


            <div className="settings2-location-banner">

              <div className="settings2-location-image">

                <span>⛰️</span>
                <span>🛕</span>

              </div>


              <div>

                <small>
                  Primary Location
                </small>

                <strong>
                  Tenkasi, Tamil Nadu
                </strong>

                <span>
                  Main NammaKai operating area
                </span>

              </div>

            </div>


            <div className="settings2-form-grid">

              <div className="settings2-field">

                <label>
                  City
                </label>

                <input
                  type="text"
                  value={
                    city
                  }
                  onChange={(
                    event
                  ) =>
                    setCity(
                      event.target.value
                    )
                  }
                />

              </div>


              <div className="settings2-field">

                <label>
                  Service Radius
                </label>

                <div className="settings2-unit-input full">

                  <input
                    type="number"
                    value={
                      radius
                    }
                    onChange={(
                      event
                    ) =>
                      setRadius(
                        event.target.value
                      )
                    }
                  />

                  <span>
                    KM
                  </span>

                </div>

              </div>

            </div>


            <div className="settings2-option single">

              <div>

                <strong>
                  Accept Outside Radius
                </strong>

                <span>
                  Accept requests outside service area
                </span>

              </div>

              <SettingsToggle
                checked={
                  outsideArea
                }
                onChange={
                  setOutsideArea
                }
              />

            </div>

          </article>


          {/* =================================================
              PAYMENT SETTINGS
          ================================================= */}

          <article className="settings2-card">

            <div className="settings2-card-heading">

              <div className="settings2-icon purple">

                <FiCreditCard />

              </div>


              <div>

                <h3>
                  Payments & Commission
                </h3>

                <p>
                  Payment and earning configuration.
                </p>

              </div>

            </div>


            <div className="settings2-money-grid">

              <div>

                <span>
                  Default Commission
                </span>


                <div className="settings2-money-input">

                  <FiPercent />

                  <input
                    type="number"
                    value={
                      commission
                    }
                    onChange={(
                      event
                    ) =>
                      setCommission(
                        event.target.value
                      )
                    }
                  />

                  <strong>
                    %
                  </strong>

                </div>

              </div>


              <div>

                <span>
                  Platform Fee
                </span>


                <div className="settings2-money-input">

                  <strong>
                    ₹
                  </strong>

                  <input
                    type="number"
                    value={
                      platformFee
                    }
                    onChange={(
                      event
                    ) =>
                      setPlatformFee(
                        event.target.value
                      )
                    }
                  />

                </div>

              </div>

            </div>


            <div className="settings2-option-list">

              <div className="settings2-option">

                <div>

                  <strong>
                    Cash Payment
                  </strong>

                  <span>
                    Pay provider after service
                  </span>

                </div>

                <SettingsToggle
                  checked={
                    cashPayment
                  }
                  onChange={
                    setCashPayment
                  }
                />

              </div>


              <div className="settings2-option">

                <div>

                  <strong>
                    Online Payment
                  </strong>

                  <span>
                    UPI and card payments
                  </span>

                </div>

                <SettingsToggle
                  checked={
                    onlinePayment
                  }
                  onChange={
                    setOnlinePayment
                  }
                />

              </div>

            </div>

          </article>


          {/* =================================================
              NOTIFICATIONS
          ================================================= */}

          <article className="settings2-card">

            <div className="settings2-card-heading">

              <div className="settings2-icon yellow">

                <FiBell />

              </div>


              <div>

                <h3>
                  Admin Notifications
                </h3>

                <p>
                  Choose important admin alerts.
                </p>

              </div>

            </div>


            <div className="settings2-notification-list">


              <div>

                <span className="settings2-notification-icon blue">

                  <FiCalendar />

                </span>


                <div>

                  <strong>
                    New Bookings
                  </strong>

                  <small>
                    Alert for new booking requests
                  </small>

                </div>


                <SettingsToggle
                  checked={
                    bookingAlert
                  }
                  onChange={
                    setBookingAlert
                  }
                />

              </div>


              <div>

                <span className="settings2-notification-icon red">

                  <FiAlertCircle />

                </span>


                <div>

                  <strong>
                    Complaints
                  </strong>

                  <small>
                    Alert for new complaints
                  </small>

                </div>


                <SettingsToggle
                  checked={
                    complaintAlert
                  }
                  onChange={
                    setComplaintAlert
                  }
                />

              </div>


              <div>

                <span className="settings2-notification-icon green">

                  <FiCreditCard />

                </span>


                <div>

                  <strong>
                    Payments
                  </strong>

                  <small>
                    Payments and refunds
                  </small>

                </div>


                <SettingsToggle
                  checked={
                    paymentAlert
                  }
                  onChange={
                    setPaymentAlert
                  }
                />

              </div>


              <div>

                <span className="settings2-notification-icon purple">

                  <FiUser />

                </span>


                <div>

                  <strong>
                    Provider Requests
                  </strong>

                  <small>
                    New provider applications
                  </small>

                </div>


                <SettingsToggle
                  checked={
                    providerAlert
                  }
                  onChange={
                    setProviderAlert
                  }
                />

              </div>

            </div>

          </article>


          {/* =================================================
              SECURITY
          ================================================= */}

          <article className="settings2-card">

            <div className="settings2-card-heading">

              <div className="settings2-icon red">

                <FiShield />

              </div>


              <div>

                <h3>
                  Security & Access
                </h3>

                <p>
                  Protect your administrator account.
                </p>

              </div>

            </div>


            <div className="settings2-security-score">

              <div className="settings2-security-circle">

                <strong>
                  85
                </strong>

                <span>
                  %
                </span>

              </div>


              <div>

                <strong>
                  Security looks good
                </strong>

                <p>
                  Enable 2FA for stronger
                  administrator security.
                </p>

              </div>

            </div>


            <div className="settings2-option-list">

              <div className="settings2-option">

                <div>

                  <strong>
                    Two-Factor Authentication
                  </strong>

                  <span>
                    Extra login verification
                  </span>

                </div>

                <SettingsToggle
                  checked={
                    twoFactor
                  }
                  onChange={
                    setTwoFactor
                  }
                />

              </div>


              <div className="settings2-option">

                <div>

                  <strong>
                    Login Alerts
                  </strong>

                  <span>
                    Alert for new device login
                  </span>

                </div>

                <SettingsToggle
                  checked={
                    loginAlert
                  }
                  onChange={
                    setLoginAlert
                  }
                />

              </div>

            </div>


            <button
              type="button"
              className="settings2-password-button"
            >

              <FiLock />

              Change Password

              <FiChevronRight />

            </button>

          </article>

        </section>

      </main>

    </AdminSidebar>

  );

};


export default AdminSettingsPage;