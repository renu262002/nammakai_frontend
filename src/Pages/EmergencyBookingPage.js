import React, {
  useState,
} from "react";

import {
  useLocation,
  useNavigate,
} from "react-router-dom";

import Container from "react-bootstrap/Container";

import Header from "../Pages/Header";

import "../Css/EmergencyBookingPage.css";



const bikeProblems = [
  {
    id: "bike-not-starting",
    icon: "🏍️",
    name: "Bike Not Starting",
  },
  {
    id: "puncture",
    icon: "🛞",
    name: "Puncture",
  },
  {
    id: "battery-problem",
    icon: "🔋",
    name: "Battery Problem",
  },
  {
    id: "chain-problem",
    icon: "⛓️",
    name: "Chain Problem",
  },
  {
    id: "other",
    icon: "🆘",
    name: "Other",
  },
];


const carProblems = [
  {
    id: "car-not-starting",
    icon: "🚗",
    name: "Car Not Starting",
  },
  {
    id: "battery-jump-start",
    icon: "🔋",
    name: "Battery Jump Start",
  },
  {
    id: "tyre-puncture",
    icon: "🛞",
    name: "Tyre / Puncture",
  },
  {
    id: "starting-trouble",
    icon: "⚙️",
    name: "Starting Trouble",
  },
  {
    id: "other",
    icon: "🆘",
    name: "Other",
  },
];


const EmergencyBookingPage = () => {
  const navigate =
    useNavigate();

  const location =
    useLocation();


 

  const initialVehicle =
    location.state
      ?.serviceId ===
    "car-mechanic"
      ? "car-mechanic"
      : location.state
          ?.serviceId ===
        "bike-mechanic"
      ? "bike-mechanic"
      : "";


  const [
    vehicleType,
    setVehicleType,
  ] = useState(
    initialVehicle
  );


  const [
    selectedProblem,
    setSelectedProblem,
  ] = useState(null);


  const [
    locationType,
    setLocationType,
  ] = useState("");


  const [
    manualLocation,
    setManualLocation,
  ] = useState("");


  const [
    currentLocation,
    setCurrentLocation,
  ] = useState("");


  const [
    landmark,
    setLandmark,
  ] = useState("");


  const [
    mobile,
    setMobile,
  ] = useState("");


  const [
    locationLoading,
    setLocationLoading,
  ] = useState(false);


  const [
    submittedRequest,
    setSubmittedRequest,
  ] = useState(null);



  const problems =
    vehicleType ===
    "car-mechanic"
      ? carProblems
      : bikeProblems;


  const vehicleName =
    vehicleType ===
    "car-mechanic"
      ? "Car"
      : "Bike";


  /* ==========================================
     SELECT VEHICLE
  ========================================== */

  const handleVehicleSelect = (
    vehicle
  ) => {

    setVehicleType(
      vehicle
    );

    setSelectedProblem(
      null
    );

  };


  /* ==========================================
     CURRENT LOCATION
  ========================================== */

  const handleCurrentLocation =
    () => {

      if (
        !navigator.geolocation
      ) {

        alert(
          "Location is not supported on this device."
        );

        return;
      }


      setLocationLoading(
        true
      );


      navigator.geolocation
        .getCurrentPosition(

          (position) => {

            const latitude =
              position.coords
                .latitude
                .toFixed(6);

            const longitude =
              position.coords
                .longitude
                .toFixed(6);


            setCurrentLocation(
              `${latitude}, ${longitude}`
            );


            setLocationType(
              "current"
            );


            setLocationLoading(
              false
            );

          },

          () => {

            setLocationLoading(
              false
            );


            alert(
              "Unable to access your location. Please enter your location manually."
            );


            setLocationType(
              "manual"
            );

          }

        );

    };


  /* ==========================================
     MOBILE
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


    setMobile(
      value
    );

  };


  /* ==========================================
     GET HELP
  ========================================== */

  const handleGetHelp = () => {

    if (!vehicleType) {

      alert(
        "Please select Bike or Car."
      );

      return;
    }


    if (!selectedProblem) {

      alert(
        "Please select your problem."
      );

      return;
    }


    if (!locationType) {

      alert(
        "Please share or enter your location."
      );

      return;
    }


    if (
      locationType ===
        "manual" &&
      !manualLocation.trim()
    ) {

      alert(
        "Please enter your location."
      );

      return;
    }


    if (
      mobile.length !== 10
    ) {

      alert(
        "Please enter a valid 10 digit mobile number."
      );

      return;
    }


    const requestId =
      `NMK-E${String(
        Date.now()
      ).slice(-5)}`;


    const emergencyData = {

      requestId,

      vehicleType,

      vehicle:
        vehicleName,

      problem:
        selectedProblem,

      location:
        locationType ===
        "current"
          ? currentLocation
          : manualLocation,

      landmark,

      mobile,

      status:
        "Finding Professional",

    };


    console.log(
      "Emergency Request:",
      emergencyData
    );


    setSubmittedRequest(
      emergencyData
    );

  };


  /* ==========================================
     SUCCESS SCREEN
  ========================================== */

  if (
    submittedRequest
  ) {

    return (
      <div className="emergency-page">

        <Header />


        <main className="emergency-main">

          <Container>

            <div className="emergency-success-card">

              <div className="emergency-success-icon">
                ✓
              </div>


              <span className="emergency-success-badge">
                REQUEST RECEIVED
              </span>


              <h1>
                Help is on the way
              </h1>


              <p>
                We're finding a nearby
                verified mechanic for
                your{" "}
                {
                  submittedRequest.vehicle
                }.
              </p>


              <div className="emergency-request-id">

                <small>
                  Emergency Request ID
                </small>

                <strong>
                  {
                    submittedRequest.requestId
                  }
                </strong>

              </div>


              <div className="emergency-success-details">

                <div>

                  <span>
                    Vehicle
                  </span>

                  <strong>
                    {
                      submittedRequest.vehicle
                    }
                  </strong>

                </div>


                <div>

                  <span>
                    Problem
                  </span>

                  <strong>
                    {
                      submittedRequest.problem
                        .name
                    }
                  </strong>

                </div>


                <div>

                  <span>
                    Status
                  </span>

                  <strong className="emergency-finding-status">
                    Finding Professional...
                  </strong>

                </div>

              </div>


              <div className="emergency-success-actions">

                <button
                  type="button"
                  onClick={() =>
                    navigate(
                      "/mybooking"
                    )
                  }
                >
                  View My Bookings
                </button>


                <button
                  type="button"
                  className="emergency-home-button"
                  onClick={() =>
                    navigate("/")
                  }
                >
                  Back to Home
                </button>

              </div>

            </div>

          </Container>

        </main>

      </div>
    );

  }


  return (
    <div className="emergency-page">

      <Header />


      <main className="emergency-main">

        <Container>


          {/* ====================================
              HEADING
          ==================================== */}

          <div className="emergency-page-heading">

            <button
              type="button"
              className="emergency-back-button"
              onClick={() =>
                navigate("/")
              }
            >
              ←
            </button>


            <div>

              <span className="emergency-label">
                🚨 ROADSIDE ASSISTANCE
              </span>


              <h1>
                Need Help Now?
              </h1>


              <p>
                Share a few quick
                details and we'll start
                finding nearby help.
              </p>

            </div>

          </div>


          <div className="emergency-layout">


            <section className="emergency-form-card">


              {/* =================================
                  VEHICLE
              ================================= */}

              <div className="emergency-section">

                <div className="emergency-section-title">

                  <span>
                    1
                  </span>

                  <div>

                    <h2>
                      Which vehicle needs help?
                    </h2>

                    <p>
                      Select Bike or Car.
                    </p>

                  </div>

                </div>


                <div className="emergency-vehicle-buttons">

                  <button
                    type="button"
                    className={
                      vehicleType ===
                      "bike-mechanic"
                        ? "emergency-vehicle-button active"
                        : "emergency-vehicle-button"
                    }
                    onClick={() =>
                      handleVehicleSelect(
                        "bike-mechanic"
                      )
                    }
                  >

                    <span>
                      🏍️
                    </span>

                    <strong>
                      Bike
                    </strong>

                  </button>


                  <button
                    type="button"
                    className={
                      vehicleType ===
                      "car-mechanic"
                        ? "emergency-vehicle-button active"
                        : "emergency-vehicle-button"
                    }
                    onClick={() =>
                      handleVehicleSelect(
                        "car-mechanic"
                      )
                    }
                  >

                    <span>
                      🚗
                    </span>

                    <strong>
                      Car
                    </strong>

                  </button>

                </div>

              </div>


              {/* =================================
                  PROBLEM
              ================================= */}

              {vehicleType && (

                <div className="emergency-section">

                  <div className="emergency-section-title">

                    <span>
                      2
                    </span>

                    <div>

                      <h2>
                        What's the problem?
                      </h2>

                      <p>
                        Tap the closest
                        matching issue.
                      </p>

                    </div>

                  </div>


                  <div className="emergency-problem-grid">

                    {problems.map(
                      (
                        problem
                      ) => (

                        <button
                          type="button"
                          key={
                            problem.id
                          }
                          className={
                            selectedProblem
                              ?.id ===
                            problem.id
                              ? "emergency-problem-button active"
                              : "emergency-problem-button"
                          }
                          onClick={() =>
                            setSelectedProblem(
                              problem
                            )
                          }
                        >

                          <span>
                            {
                              problem.icon
                            }
                          </span>

                          <strong>
                            {
                              problem.name
                            }
                          </strong>

                        </button>

                      )
                    )}

                  </div>

                </div>

              )}


              {/* =================================
                  LOCATION
              ================================= */}

              <div className="emergency-section">

                <div className="emergency-section-title">

                  <span>
                    3
                  </span>

                  <div>

                    <h2>
                      Where are you?
                    </h2>

                    <p>
                      Share current
                      location or enter it
                      manually.
                    </p>

                  </div>

                </div>


                <button
                  type="button"
                  className="use-location-button"
                  onClick={
                    handleCurrentLocation
                  }
                >

                  <span>
                    📍
                  </span>


                  <div>

                    <strong>

                      {
                        locationLoading
                          ? "Getting your location..."
                          : "Use My Current Location"
                      }

                    </strong>


                    <small>
                      Best option for
                      roadside emergencies
                    </small>

                  </div>

                </button>


                {currentLocation && (

                  <div className="current-location-success">

                    ✓ Location shared

                    <small>
                      {
                        currentLocation
                      }
                    </small>

                  </div>

                )}


                <div className="emergency-or">

                  <span>
                    or
                  </span>

                </div>


                <button
                  type="button"
                  className={
                    locationType ===
                    "manual"
                      ? "manual-location-toggle active"
                      : "manual-location-toggle"
                  }
                  onClick={() =>
                    setLocationType(
                      "manual"
                    )
                  }
                >
                  ✏️ Enter Location Manually
                </button>


                {locationType ===
                  "manual" && (

                  <input
                    type="text"
                    className="emergency-input"
                    placeholder="Road, area, nearby place..."
                    value={
                      manualLocation
                    }
                    onChange={(
                      event
                    ) =>
                      setManualLocation(
                        event.target
                          .value
                      )
                    }
                  />

                )}


                <input
                  type="text"
                  className="emergency-input emergency-landmark"
                  placeholder="Landmark / note (optional)"
                  value={
                    landmark
                  }
                  onChange={(
                    event
                  ) =>
                    setLandmark(
                      event.target
                        .value
                    )
                  }
                />

              </div>


              {/* =================================
                  PHONE
              ================================= */}

              <div className="emergency-section">

                <div className="emergency-section-title">

                  <span>
                    4
                  </span>

                  <div>

                    <h2>
                      Mobile Number
                    </h2>

                    <p>
                      We need this to
                      contact you quickly.
                    </p>

                  </div>

                </div>


                <div className="emergency-phone-input">

                  <span>
                    +91
                  </span>

                  <input
                    type="tel"
                    inputMode="numeric"
                    placeholder="Enter 10 digit number"
                    value={
                      mobile
                    }
                    onChange={
                      handleMobileChange
                    }
                  />

                </div>

              </div>


              {/* =================================
                  GET HELP
              ================================= */}

              <button
                type="button"
                className="get-help-now-button"
                onClick={
                  handleGetHelp
                }
              >

                <span>
                  🚨
                </span>

                GET HELP NOW

                <span>
                  →
                </span>

              </button>


              <p className="emergency-submit-note">

                No payment required now.
                Our team will contact you
                after assigning a nearby
                professional.

              </p>

            </section>


            {/* =================================
                SIDE CARD
            ================================= */}

            <aside className="emergency-side-card">

              <div className="emergency-side-icon">
                🛡️
              </div>


              <h3>
                NammaKai Roadside Help
              </h3>


              <p>
                Quick support when your
                vehicle breaks down.
              </p>


              <div className="emergency-side-points">

                <div>
                  <span>
                    ✓
                  </span>
                  Verified local mechanics
                </div>

                <div>
                  <span>
                    ✓
                  </span>
                  Quick location sharing
                </div>

                <div>
                  <span>
                    ✓
                  </span>
                  Fast admin assignment
                </div>

                <div>
                  <span>
                    ✓
                  </span>
                  Local support
                </div>

              </div>


              <div className="emergency-side-warning">

                <strong>
                  ⚠️ Safety First
                </strong>

                <p>
                  If you're on a busy
                  road, move to a safe
                  location before using
                  your phone.
                </p>

              </div>

            </aside>

          </div>

        </Container>

      </main>

    </div>
  );
};


export default EmergencyBookingPage;