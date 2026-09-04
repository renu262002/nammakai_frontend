import React, {
  useRef,
  useState,
} from "react";

import {
  useNavigate,
} from "react-router-dom";

import Container from "react-bootstrap/Container";

import Header from "./Header";

import "../Css/Homepage.css";


/* ==========================================
   SERVICES
========================================== */

const services = [
  {
    icon: "🚰",
    title: "Plumbing",
    id: "plumbing",

    keywords:
      "plumber plumbing tap leakage pipe leakage sink blockage toilet flush bathroom kitchen water pipe repair",
  },

  {
    icon: "🧹",
    title: "Home Cleaning",
    id: "home-cleaning",

    keywords:
      "cleaning cleaner house cleaning bathroom kitchen floor sofa mattress deep cleaning",
  },

  {
    icon: "🚿",
    title:
      "Water Tank Cleaning",

    id: "tank-cleaning",

    keywords:
      "water tank cleaning overhead tank underground tank water storage cleaning",
  },

  {
    icon: "🪚",
    title: "Carpentry",
    id: "carpentry",

    keywords:
      "carpenter carpentry wood furniture door cot cupboard shelf hinge handle repair",
  },

  {
    icon: "💧",
    title: "RO Service",
    id: "ro-service",

    keywords:
      "ro water purifier filter membrane leakage water taste purifier service",
  },

  {
    icon: "🧺",
    title:
      "Appliance Repair",

    id:
      "appliance-repair",

    keywords:
      "appliance repair washing machine mixer grinder household appliance service",
  },

  {
    icon: "🏍️",
    title: "Bike Mechanic",
    id: "bike-mechanic",

    keywords:
      "bike motorcycle mechanic roadside assistance breakdown puncture battery chain brake clutch",
  },

  {
    icon: "🚗",
    title: "Car Mechanic",
    id: "car-mechanic",

    keywords:
      "car mechanic roadside assistance breakdown battery jump start puncture tyre starting problem",
  },

  {
    icon: "🚚",
    title:
      "Packers & Movers",

    id:
      "packers-movers",

    keywords:
      "packers movers shifting house shifting office shifting furniture moving packing loading unloading transport",
  },
];


/* ==========================================
   PROFESSIONALS
========================================== */

const professionals = [
  {
    name: "Karthik P.",
    role: "Plumber",
    rating: "4.8",

    image:
      "https://randomuser.me/api/portraits/men/32.jpg",
  },

  {
    name: "Bharath K.",
    role: "Mechanic",
    rating: "4.7",

    image:
      "https://randomuser.me/api/portraits/men/44.jpg",
  },

  {
    name: "Manoj M.",
    role: "Carpenter",
    rating: "4.8",

    image:
      "https://randomuser.me/api/portraits/men/55.jpg",
  },
];


const Homepage = () => {
  const navigate =
    useNavigate();


  const [
    searchTerm,
    setSearchTerm,
  ] = useState("");


  const servicesRef =
    useRef(null);


  /* ==========================================
     FILTER SERVICES
  ========================================== */

  const filteredServices =
    services.filter(
      (service) => {

        const value =
          searchTerm
            .trim()
            .toLowerCase();


        if (!value) {
          return true;
        }


        return (
          service.title
            .toLowerCase()
            .includes(value) ||

          service.keywords
            .toLowerCase()
            .includes(value)
        );

      }
    );


  /* ==========================================
     SEARCH
  ========================================== */

  const handleSearch = () => {

    servicesRef.current
      ?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });

  };


  const handleKeyDown = (
    event
  ) => {

    if (
      event.key === "Enter"
    ) {

      handleSearch();

    }

  };


  const clearSearch = () => {

    setSearchTerm("");

  };


  /* ==========================================
     EMERGENCY NAVIGATION
  ========================================== */

  const handleEmergency = (
    serviceId
  ) => {

    const service =
      services.find(
        (item) =>
          item.id ===
          serviceId
      );


    navigate(
      "/emergencybooking",
      {
        state: {
          serviceId,

          serviceName:
            service?.title ||
            "",
        },
      }
    );

  };


  /* ==========================================
     SERVICE CARD CLICK
  ========================================== */

  const handleServiceClick = (
    service
  ) => {

    const isEmergency =
      service.id ===
        "bike-mechanic" ||
      service.id ===
        "car-mechanic";


    if (isEmergency) {

      navigate(
        "/emergencybooking",
        {
          state: {
            serviceId:
              service.id,

            serviceName:
              service.title,
          },
        }
      );

      return;
    }


    navigate(
      "/service",
      {
        state: {
          serviceId:
            service.id,
        },
      }
    );

  };


  return (
    <div className="homepage">

      <Header />


      {/* ========================================
          HERO
      ======================================== */}

      <section className="hero-section">

        <Container>

          <div className="hero-grid">


            {/* LEFT */}

            <div className="hero-content">

              <div className="mobile-location d-lg-none">
                📍 Tenkasi
              </div>


              <h1>

                Book Trusted Local

                <br />

                Services in Minutes

              </h1>


              <p className="hero-description">

                Plumbers, cleaners,
                mechanics, movers and
                more — all at your
                doorstep.

              </p>


              {/* SEARCH */}

              <div className="search-box">

                <input
                  type="text"
                  placeholder="Search plumber, mechanic, cleaning..."
                  value={
                    searchTerm
                  }
                  onChange={(
                    event
                  ) =>
                    setSearchTerm(
                      event.target
                        .value
                    )
                  }
                  onKeyDown={
                    handleKeyDown
                  }
                />


                {searchTerm && (

                  <button
                    type="button"
                    className="clear-search"
                    onClick={
                      clearSearch
                    }
                  >
                    ×
                  </button>

                )}


                <button
                  type="button"
                  className="search-button"
                  onClick={
                    handleSearch
                  }
                >
                  🔍
                </button>

              </div>


              {searchTerm && (

                <p className="search-result-info">

                  {
                    filteredServices
                      .length > 0
                      ? `${filteredServices.length} service${
                          filteredServices.length >
                          1
                            ? "s"
                            : ""
                        } found`
                      : "No matching services found"
                  }

                </p>

              )}


              {/* TRUST */}

              <div className="hero-trust-row">

                <div className="hero-trust-item">

                  <span className="trust-circle">
                    ✓
                  </span>

                  <div>

                    <strong>
                      Verified
                    </strong>

                    <span>
                      Professionals
                    </span>

                  </div>

                </div>


                <div className="hero-trust-item">

                  <span className="trust-emoji">
                    ⚡
                  </span>

                  <div>

                    <strong>
                      Quick
                    </strong>

                    <span>
                      Bookings
                    </span>

                  </div>

                </div>


                <div className="hero-trust-item">

                  <span className="trust-emoji">
                    🎧
                  </span>

                  <div>

                    <strong>
                      24/7
                    </strong>

                    <span>
                      Support
                    </span>

                  </div>

                </div>

              </div>

            </div>


            {/* ==================================
                EMERGENCY
            ================================== */}

            <div className="hero-emergency-card">

              <div className="emergency-card-header">

                <div className="emergency-siren">
                  🚨
                </div>


                <div>

                  <span className="emergency-badge">

                    NEED IMMEDIATE HELP?

                  </span>


                  <h2>

                    We're Just a Tap Away!

                  </h2>


                  <p>

                    Facing a bike or car
                    breakdown? Request
                    roadside help quickly.

                  </p>

                </div>

              </div>


              <div className="hero-emergency-options">


                {/* BIKE */}

                <button
                  type="button"
                  className="hero-emergency-option bike-emergency"
                  onClick={() =>
                    handleEmergency(
                      "bike-mechanic"
                    )
                  }
                >

                  <div className="emergency-vehicle-art">

                    <img
                      src="https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=700&q=85"
                      alt="Bike roadside assistance"
                      className="emergency-vehicle-image"
                    />

                  </div>


                  <div className="emergency-option-bottom">

                    <div>

                      <h3>
                        Bike Breakdown
                      </h3>

                      <span>
                        Get help now
                      </span>

                    </div>


                    <span className="emergency-arrow">
                      →
                    </span>

                  </div>

                </button>


                {/* CAR */}

                <button
                  type="button"
                  className="hero-emergency-option car-emergency"
                  onClick={() =>
                    handleEmergency(
                      "car-mechanic"
                    )
                  }
                >

                  <div className="emergency-vehicle-art car-art">

                    <img
                      src="https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&w=700&q=85"
                      alt="Car roadside assistance"
                      className="emergency-vehicle-image"
                    />

                  </div>


                  <div className="emergency-option-bottom">

                    <div>

                      <h3>
                        Car Breakdown
                      </h3>

                      <span>
                        Get help now
                      </span>

                    </div>


                    <span className="emergency-arrow car-arrow">
                      →
                    </span>

                  </div>

                </button>

              </div>


              <div className="emergency-benefits">


                <div className="emergency-benefit">

                  <span className="emergency-benefit-icon">
                    📍
                  </span>

                  <div>

                    <strong>
                      Share Location
                    </strong>

                    <span>
                      Quickly
                    </span>

                  </div>

                </div>


                <div className="emergency-benefit">

                  <span className="verified-icon">
                    ✓
                  </span>

                  <div>

                    <strong>
                      Verified
                    </strong>

                    <span>
                      Experts
                    </span>

                  </div>

                </div>


                <div className="emergency-benefit">

                  <span className="emergency-benefit-icon">
                    🕘
                  </span>

                  <div>

                    <strong>
                      Fast
                    </strong>

                    <span>
                      Response
                    </span>

                  </div>

                </div>

              </div>

            </div>

          </div>

        </Container>

      </section>


      {/* ========================================
          SERVICES
      ======================================== */}

      <section
        className="services-section"
        ref={
          servicesRef
        }
      >

        <Container>


          <div className="services-heading-row">

            <div>

              <h2 className="section-title">

                {
                  searchTerm
                    ? "Search Results"
                    : "Explore Top Services"
                }

              </h2>


              {searchTerm && (

                <p className="searching-text">

                  Showing results for{" "}

                  <strong>
                    "{searchTerm}"
                  </strong>

                </p>

              )}

            </div>


            {searchTerm && (

              <button
                type="button"
                className="show-all-button"
                onClick={
                  clearSearch
                }
              >
                Show All Services
              </button>

            )}

          </div>


          {filteredServices.length >
          0 ? (

            <div className="services-grid">

              {filteredServices.map(
                (service) => (

                  <button
                    type="button"
                    className="service-card"
                    key={
                      service.id
                    }
                    onClick={() =>
                      handleServiceClick(
                        service
                      )
                    }
                  >

                    <div className="service-icon">
                      {
                        service.icon
                      }
                    </div>


                    <h3>
                      {
                        service.title
                      }
                    </h3>


                    <span className="service-arrow">
                      →
                    </span>

                  </button>

                )
              )}

            </div>

          ) : (

            <div className="no-services">

              <div className="no-service-icon">
                🔎
              </div>


              <h3>
                No services found
              </h3>


              <p>

                We couldn't find a
                service matching
                "{searchTerm}".

              </p>


              <button
                type="button"
                onClick={
                  clearSearch
                }
              >
                View All Services
              </button>

            </div>

          )}

        </Container>

      </section>


      {/* ========================================
          WHY CHOOSE
      ======================================== */}

      <section className="why-section">

        <Container>

          <h2 className="section-title">
            Why Choose NammaKai?
          </h2>


          <div className="why-grid">

            <div className="why-card">

              <span>
                🛡️
              </span>

              <div>

                <h4>
                  Verified Professionals
                </h4>

                <p>
                  Trusted local service
                  providers.
                </p>

              </div>

            </div>


            <div className="why-card">

              <span>
                ⚡
              </span>

              <div>

                <h4>
                  Quick Booking
                </h4>

                <p>
                  Book services in just
                  a few steps.
                </p>

              </div>

            </div>


            <div className="why-card">

              <span>
                📋
              </span>

              <div>

                <h4>
                  Transparent Pricing
                </h4>

                <p>
                  Clear pricing before
                  you proceed.
                </p>

              </div>

            </div>


            <div className="why-card">

              <span>
                🎧
              </span>

              <div>

                <h4>
                  Local Support
                </h4>

                <p>
                  Support when you need
                  assistance.
                </p>

              </div>

            </div>

          </div>

        </Container>

      </section>


      {/* ========================================
          PROFESSIONALS
      ======================================== */}

      <section className="professionals-section">

        <Container>

          <div className="section-heading-row">

            <h2 className="section-title">
              Top Rated Professionals
            </h2>


            <button
              type="button"
              className="view-all-button"
            >
              View All
            </button>

          </div>


          <div className="professionals-grid">

            {professionals.map(
              (
                professional
              ) => (

                <div
                  className="professional-card"
                  key={
                    professional.name
                  }
                >

                  <img
                    src={
                      professional.image
                    }
                    alt={
                      professional.name
                    }
                  />


                  <div>

                    <h4>
                      {
                        professional.name
                      }
                    </h4>

                    <p>
                      {
                        professional.role
                      }
                    </p>

                    <span>
                      ⭐{" "}
                      {
                        professional.rating
                      }
                    </span>

                  </div>

                </div>

              )
            )}

          </div>

        </Container>

      </section>


      {/* ========================================
          FOOTER
      ======================================== */}

      <footer className="footer-section">

        <Container>

          <div className="footer-content">

            <h3>

              <span>
                Namma
              </span>

              <span className="footer-green">
                Kai
              </span>

            </h3>


            <div className="footer-links">

              <button>
                About
              </button>

              <button>
                Privacy Policy
              </button>

              <button>
                Terms
              </button>

              <button>
                Contact
              </button>

            </div>


            <div className="social-links">

              <span>f</span>
              <span>◎</span>
              <span>◉</span>
              <span>▶</span>

            </div>

          </div>

        </Container>

      </footer>

    </div>
  );
};


export default Homepage;