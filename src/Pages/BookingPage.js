import React, {
  useState,
} from "react";

import {
  Navigate,
  useLocation,
  useNavigate,
} from "react-router-dom";

import Container from "react-bootstrap/Container";

import Header from "./Header";

import "../Css/BookingPage.css";


const timeSlots = [
  "08:00 AM – 10:00 AM",
  "10:00 AM – 12:00 PM",
  "12:00 PM – 02:00 PM",
  "02:00 PM – 04:00 PM",
  "04:00 PM – 06:00 PM",
  "06:00 PM – 08:00 PM",
];


const steps = [
  "Service",
  "Problem",
  "Description",
  "Photo",
  "Address",
  "Date & Time",
  "Review",
];


const BookingPage = () => {
  const navigate =
    useNavigate();

  const location =
    useLocation();


  /* ==========================================
     DATA
  ========================================== */

  const serviceId =
    location.state
      ?.serviceId || "";


  const currentService =
    location.state
      ?.service || null;


  const currentIssue =
    location.state
      ?.issue || null;


  /* ==========================================
     STATES
  ========================================== */

  const [
    currentStep,
    setCurrentStep,
  ] = useState(2);


  const [
    formData,
    setFormData,
  ] = useState({
    description: "",
    address: "",
    date: "",
    timeSlot: "",
  });


  const [
    photos,
    setPhotos,
  ] = useState([]);


  /* ==========================================
     BIKE / CAR PROTECTION
  ========================================== */

  const isEmergencyVehicle =
    serviceId ===
      "bike-mechanic" ||
    serviceId ===
      "car-mechanic";


  if (isEmergencyVehicle) {

    return (
      <Navigate
        to="/emergencybooking"
        replace
        state={{
          serviceId,

          serviceName:
            currentService?.name ||
            "",
        }}
      />
    );

  }


  /* ==========================================
     DIRECT PAGE PROTECTION
  ========================================== */

  if (
    !serviceId ||
    !currentService ||
    !currentIssue
  ) {

    return (
      <div className="booking-page">

        <Header />

        <Container>

          <div className="booking-empty-state">

            <span>
              🛠️
            </span>

            <h2>
              Select a Service First
            </h2>

            <p>
              Please choose a service
              and problem before
              booking.
            </p>

            <button
              type="button"
              onClick={() =>
                navigate("/")
              }
            >
              View Services
            </button>

          </div>

        </Container>

      </div>
    );
  }


  /* ==========================================
     FORM CHANGE
  ========================================== */

  const handleChange = (
    event
  ) => {

    const {
      name,
      value,
    } = event.target;


    setFormData(
      (previous) => ({
        ...previous,
        [name]: value,
      })
    );

  };


  /* ==========================================
     PHOTO
  ========================================== */

  const handlePhotoUpload = (
    event
  ) => {

    const files =
      Array.from(
        event.target.files ||
        []
      );


    const remaining =
      4 -
      photos.length;


    const validFiles =
      files
        .filter(
          (file) =>
            file.type
              .startsWith(
                "image/"
              ) &&

            file.size <=
              5 *
              1024 *
              1024
        )
        .slice(
          0,
          remaining
        );


    const newPhotos =
      validFiles.map(
        (file) => ({

          file,

          preview:
            URL
              .createObjectURL(
                file
              ),

        })
      );


    setPhotos(
      (previous) => [
        ...previous,
        ...newPhotos,
      ]
    );


    event.target.value =
      "";

  };


  const removePhoto = (
    index
  ) => {

    const photo =
      photos[index];


    if (photo) {

      URL.revokeObjectURL(
        photo.preview
      );

    }


    setPhotos(
      (previous) =>
        previous.filter(
          (
            item,
            photoIndex
          ) =>
            photoIndex !==
            index
        )
    );

  };


  /* ==========================================
     NEXT
  ========================================== */

  const nextStep = () => {

    if (
      currentStep === 2 &&
      !formData
        .description
        .trim()
    ) {

      alert(
        "Please describe the issue."
      );

      return;
    }


    if (
      currentStep === 4 &&
      !formData
        .address
        .trim()
    ) {

      alert(
        "Please enter your service address."
      );

      return;
    }


    if (
      currentStep === 5 &&
      (
        !formData.date ||
        !formData.timeSlot
      )
    ) {

      alert(
        "Please select date and time."
      );

      return;
    }


    setCurrentStep(
      (previous) =>
        Math.min(
          previous + 1,
          steps.length - 1
        )
    );

  };


  /* ==========================================
     BACK
  ========================================== */

  const previousStep = () => {

    if (
      currentStep === 2
    ) {

      navigate(
        "/service",
        {
          state: {
            serviceId,
          },
        }
      );

      return;
    }


    setCurrentStep(
      (previous) =>
        Math.max(
          previous - 1,
          2
        )
    );

  };


  /* ==========================================
     CONFIRM
  ========================================== */

  const handleConfirmBooking =
    () => {

      const bookingData = {

        serviceId,

        service:
          currentService.name,

        issueId:
          currentIssue.id,

        issue:
          currentIssue.name,

        description:
          formData.description,

        address:
          formData.address,

        date:
          formData.date,

        timeSlot:
          formData.timeSlot,

        visitCharge:
          currentService
            .visitCharge,

        photos:
          photos.map(
            (photo) =>
              photo.file
          ),

      };


      console.log(
        "Booking:",
        bookingData
      );


      alert(
        "Booking confirmed successfully!"
      );


      navigate(
        "/mybooking",
        {
          state: {
            bookingData,
          },
        }
      );

    };


  /* ==========================================
     STEP UI
  ========================================== */

  const renderStep = () => {


    /* DESCRIPTION */

    if (
      currentStep === 2
    ) {

      return (
        <div className="booking-step-content">

          <div className="booking-step-heading">

            <span className="booking-step-icon">
              ✍️
            </span>

            <div>

              <h2>
                Describe the Issue
              </h2>

              <p>
                Tell us what is
                happening so our
                professional can
                prepare before
                visiting.
              </p>

            </div>

          </div>


          <div className="booking-selected-box">

            <span>
              Selected Problem
            </span>

            <strong>

              {
                currentIssue.icon
              }

              {" "}

              {
                currentIssue.name
              }

            </strong>

          </div>


          <div className="booking-textarea-box">

            <textarea
              name="description"
              maxLength="300"
              rows="7"
              value={
                formData.description
              }
              placeholder={`Explain your ${currentIssue.name.toLowerCase()} problem...`}
              onChange={
                handleChange
              }
            />


            <span>

              {
                formData
                  .description
                  .length
              }
              /300

            </span>

          </div>

        </div>
      );

    }


    /* PHOTO */

    if (
      currentStep === 3
    ) {

      return (
        <div className="booking-step-content">

          <div className="booking-step-heading">

            <span className="booking-step-icon">
              📷
            </span>

            <div>

              <h2>
                Upload Photos
              </h2>

              <p>
                Photos are optional,
                but they help the
                professional understand
                your issue.
              </p>

            </div>

          </div>


          <div className="booking-photo-grid">

            {photos.map(
              (
                photo,
                index
              ) => (

                <div
                  className="booking-photo-preview"
                  key={
                    photo.preview
                  }
                >

                  <img
                    src={
                      photo.preview
                    }
                    alt={`Issue ${index + 1}`}
                  />


                  <button
                    type="button"
                    onClick={() =>
                      removePhoto(
                        index
                      )
                    }
                  >
                    ×
                  </button>

                </div>

              )
            )}


            {photos.length <
              4 && (

              <label className="booking-upload-box">

                <span>
                  ☁️
                </span>

                <strong>
                  Upload Photo
                </strong>

                <small>
                  JPG / PNG
                  <br />
                  Max 5MB
                </small>

                <input
                  type="file"
                  accept="image/png,image/jpeg"
                  multiple
                  onChange={
                    handlePhotoUpload
                  }
                />

              </label>

            )}

          </div>


          <div className="booking-skip-note">

            Photo upload is
            optional. You can continue
            without it.

          </div>

        </div>
      );

    }


    /* ADDRESS */

    if (
      currentStep === 4
    ) {

      return (
        <div className="booking-step-content">

          <div className="booking-step-heading">

            <span className="booking-step-icon">
              📍
            </span>

            <div>

              <h2>
                Service Address
              </h2>

              <p>
                Tell us where our
                professional should
                visit.
              </p>

            </div>

          </div>


          <div className="booking-address-input">

            <span>
              📍
            </span>

            <input
              type="text"
              name="address"
              value={
                formData.address
              }
              placeholder="House no, street, area, Tenkasi..."
              onChange={
                handleChange
              }
            />

          </div>


          <div className="booking-address-info">

            <span>
              ℹ️
            </span>

            <p>
              Enter a complete address
              with a nearby landmark.
            </p>

          </div>

        </div>
      );

    }


    /* DATE & TIME */

    if (
      currentStep === 5
    ) {

      return (
        <div className="booking-step-content">

          <div className="booking-step-heading">

            <span className="booking-step-icon">
              📅
            </span>

            <div>

              <h2>
                Choose Date & Time
              </h2>

              <p>
                Select when you would
                prefer the professional
                to visit.
              </p>

            </div>

          </div>


          <div className="booking-date-grid">

            <div>

              <label>
                Preferred Date
              </label>

              <input
                type="date"
                name="date"
                value={
                  formData.date
                }
                onChange={
                  handleChange
                }
              />

            </div>


            <div>

              <label>
                Preferred Time
              </label>

              <select
                name="timeSlot"
                value={
                  formData.timeSlot
                }
                onChange={
                  handleChange
                }
              >

                <option value="">
                  Select time slot
                </option>

                {timeSlots.map(
                  (slot) => (

                    <option
                      key={slot}
                      value={slot}
                    >
                      {slot}
                    </option>

                  )
                )}

              </select>

            </div>

          </div>


          <div className="booking-arrival-info">

            <span>
              ✓
            </span>

            Professional will arrive
            within your selected time
            slot.

          </div>

        </div>
      );

    }


    /* REVIEW */

    return (
      <div className="booking-step-content">

        <div className="booking-step-heading">

          <span className="booking-step-icon">
            ✅
          </span>

          <div>

            <h2>
              Review Your Booking
            </h2>

            <p>
              Please check your booking
              details before confirming.
            </p>

          </div>

        </div>


        <div className="booking-review-card">

          <div className="booking-review-row">

            <span>
              Service
            </span>

            <strong>
              {
                currentService.name
              }
            </strong>

          </div>


          <div className="booking-review-row">

            <span>
              Problem
            </span>

            <strong>
              {
                currentIssue.name
              }
            </strong>

          </div>


          <div className="booking-review-row">

            <span>
              Description
            </span>

            <strong>
              {
                formData.description
              }
            </strong>

          </div>


          <div className="booking-review-row">

            <span>
              Photos
            </span>

            <strong>
              {
                photos.length
              } uploaded
            </strong>

          </div>


          <div className="booking-review-row">

            <span>
              Address
            </span>

            <strong>
              {
                formData.address
              }
            </strong>

          </div>


          <div className="booking-review-row">

            <span>
              Schedule
            </span>

            <strong>

              {
                formData.date
              }

              {" • "}

              {
                formData.timeSlot
              }

            </strong>

          </div>


          <div className="booking-review-price">

            <span>

              {
                currentService
                  .visitCharge ===
                "Quote"
                  ? "Pricing"
                  : "Visit Charge"
              }

            </span>

            <strong>

              {
                currentService
                  .visitCharge ===
                "Quote"
                  ? "Request Quote"
                  : `₹${currentService.visitCharge}`
              }

            </strong>

          </div>

        </div>


        <div className="booking-final-note">

          ⓘ Final labour and material
          charges will be confirmed
          after inspection.

        </div>

      </div>
    );

  };


  return (
    <div className="booking-page">

      <Header />


      <main className="booking-main">

        <Container>


          <div className="booking-title">

            <button
              type="button"
              onClick={
                previousStep
              }
            >
              ←
            </button>


            <div>

              <h1>

                Book{" "}

                {
                  currentService.title
                }

              </h1>

              <p>
                Complete your booking
                in a few simple steps.
              </p>

            </div>

          </div>


          {/* PROGRESS */}

          <div className="booking-progress">

            {steps.map(
              (
                step,
                index
              ) => (

                <div
                  key={step}
                  className={`booking-progress-step ${
                    index <
                    currentStep
                      ? "completed"
                      : index ===
                        currentStep
                      ? "active"
                      : ""
                  }`}
                >

                  <div className="booking-progress-circle">

                    {
                      index <
                      currentStep
                        ? "✓"
                        : index + 1
                    }

                  </div>

                  <span>
                    {step}
                  </span>

                </div>

              )
            )}

          </div>


          <div className="booking-layout">


            {/* LEFT */}

            <section className="booking-content-card">

              {renderStep()}


              <div className="booking-navigation">

                <button
                  type="button"
                  className="booking-secondary-button"
                  onClick={
                    previousStep
                  }
                >
                  ← Back
                </button>


                {currentStep <
                steps.length -
                  1 ? (

                  <button
                    type="button"
                    className="booking-primary-button"
                    onClick={
                      nextStep
                    }
                  >
                    Continue →
                  </button>

                ) : (

                  <button
                    type="button"
                    className="booking-confirm-button"
                    onClick={
                      handleConfirmBooking
                    }
                  >
                    ✓ Confirm Booking
                  </button>

                )}

              </div>

            </section>


            {/* SUMMARY */}

            <aside className="booking-summary">

              <h3>
                Booking Summary
              </h3>


              <div className="booking-summary-service">

                <span className="booking-service-icon">
                  {
                    currentIssue.icon
                  }
                </span>

                <div>

                  <small>
                    Service
                  </small>

                  <strong>
                    {
                      currentService.name
                    }
                  </strong>

                </div>

              </div>


              <div className="booking-summary-item">

                <span>
                  Problem
                </span>

                <strong>
                  {
                    currentIssue.name
                  }
                </strong>

              </div>


              <div className="booking-summary-item">

                <span>

                  {
                    currentService
                      .visitCharge ===
                    "Quote"
                      ? "Pricing"
                      : "Visit Charge"
                  }

                </span>

                <strong className="booking-summary-price">

                  {
                    currentService
                      .visitCharge ===
                    "Quote"
                      ? "Request Quote"
                      : `₹${currentService.visitCharge}`
                  }

                </strong>

              </div>


              <div className="booking-summary-info">

                ⓘ Final labour and
                material charges will
                be confirmed after
                inspection.

              </div>


              <div className="booking-summary-benefits">

                <span>
                  ✓ Verified Professionals
                </span>

                <span>
                  ✓ Transparent Pricing
                </span>

                <span>
                  ✓ Local Support
                </span>

              </div>

            </aside>

          </div>

        </Container>

      </main>

    </div>
  );
};


export default BookingPage;