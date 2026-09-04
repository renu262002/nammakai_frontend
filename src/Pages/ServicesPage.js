import React, {
  useEffect,
  useState,
} from "react";

import {
  useLocation,
  useNavigate,
} from "react-router-dom";

import Container from "react-bootstrap/Container";

import Header from "../Pages/Header";
import "../Css/Servicepage.css";


/* ======================================================
   SERVICE DATA
====================================================== */

const servicesData = {
  plumbing: {
    name: "Plumbing",
    title: "Plumbing Service",

    description:
      "Expert plumbing solutions for your home — fast, reliable and hassle-free.",

    image:
      "https://images.unsplash.com/photo-1585704032915-c3400ca199e7?auto=format&fit=crop&w=900&q=85",

    visitCharge: 99,

    issues: [
      {
        id: "tap-leakage",
        icon: "🚰",
        name: "Tap Leakage",
      },
      {
        id: "pipe-leakage",
        icon: "🔧",
        name: "Pipe Leakage",
      },
      {
        id: "sink-blockage",
        icon: "🚿",
        name: "Sink Blockage",
      },
      {
        id: "toilet-repair",
        icon: "🚽",
        name: "Toilet Repair",
      },
      {
        id: "bathroom-fitting",
        icon: "🛁",
        name: "Bathroom Fitting",
      },
      {
        id: "other",
        icon: "•••",
        name: "Other",
      },
    ],
  },


  "home-cleaning": {
    name: "Home Cleaning",
    title: "Home Cleaning Service",

    description:
      "Professional cleaning services for a fresh, clean and comfortable home.",

    image:
      "https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=900&q=85",

    visitCharge: 299,

    issues: [
      {
        id: "full-home-cleaning",
        icon: "🏠",
        name: "Full Home Cleaning",
      },
      {
        id: "bathroom-cleaning",
        icon: "🚿",
        name: "Bathroom Cleaning",
      },
      {
        id: "kitchen-cleaning",
        icon: "🍳",
        name: "Kitchen Cleaning",
      },
      {
        id: "floor-cleaning",
        icon: "🧹",
        name: "Floor Cleaning",
      },
      {
        id: "sofa-cleaning",
        icon: "🛋️",
        name: "Sofa Cleaning",
      },
      {
        id: "other",
        icon: "•••",
        name: "Other",
      },
    ],
  },


  "tank-cleaning": {
    name: "Water Tank Cleaning",
    title: "Water Tank Cleaning Service",

    description:
      "Professional domestic water tank cleaning for clean and safe household water storage.",

    image:
      "https://images.unsplash.com/photo-1585776245991-cf89dd7fc73a?auto=format&fit=crop&w=900&q=85",

    visitCharge: 399,

    issues: [
      {
        id: "overhead-tank",
        icon: "💧",
        name: "Overhead Tank",
      },
      {
        id: "underground-tank",
        icon: "💧",
        name: "Underground Tank",
      },
      {
        id: "multiple-tanks",
        icon: "🚿",
        name: "Multiple Tanks",
      },
      {
        id: "other",
        icon: "•••",
        name: "Other",
      },
    ],
  },


  carpentry: {
    name: "Carpentry",
    title: "Carpentry Service",

    description:
      "Trusted carpenters for doors, furniture, cupboards and minor woodwork.",

    image:
      "https://images.unsplash.com/photo-1601058268499-e52658b8bb88?auto=format&fit=crop&w=900&q=85",

    visitCharge: 149,

    issues: [
      {
        id: "door-repair",
        icon: "🚪",
        name: "Door Repair",
      },
      {
        id: "cot-repair",
        icon: "🛏️",
        name: "Cot Repair",
      },
      {
        id: "cupboard-repair",
        icon: "🗄️",
        name: "Cupboard Repair",
      },
      {
        id: "furniture-repair",
        icon: "🪑",
        name: "Furniture Repair",
      },
      {
        id: "furniture-assembly",
        icon: "🔨",
        name: "Furniture Assembly",
      },
      {
        id: "other",
        icon: "•••",
        name: "Other",
      },
    ],
  },


  "ro-service": {
    name: "RO Service",
    title: "RO / Water Purifier Service",

    description:
      "Reliable water purifier repair, maintenance, filter replacement and installation.",

    image:
      "https://images.unsplash.com/photo-1548839140-29a749e1cf4d?auto=format&fit=crop&w=900&q=85",

    visitCharge: 149,

    issues: [
      {
        id: "general-service",
        icon: "⚙️",
        name: "General Service",
      },
      {
        id: "filter-replacement",
        icon: "💧",
        name: "Filter Replacement",
      },
      {
        id: "water-leakage",
        icon: "🚰",
        name: "Water Leakage",
      },
      {
        id: "low-water-flow",
        icon: "💦",
        name: "Low Water Flow",
      },
      {
        id: "installation",
        icon: "🛠️",
        name: "Installation",
      },
      {
        id: "other",
        icon: "•••",
        name: "Other",
      },
    ],
  },


  "appliance-repair": {
    name: "Appliance Repair",
    title: "Household Appliance Repair",

    description:
      "Trusted technicians for basic household appliance servicing and repairs.",

    image:
      "https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?auto=format&fit=crop&w=900&q=85",

    visitCharge: 149,

    issues: [
      {
        id: "washing-machine",
        icon: "🧺",
        name: "Washing Machine",
      },
      {
        id: "mixer",
        icon: "⚙️",
        name: "Mixer",
      },
      {
        id: "grinder",
        icon: "⚙️",
        name: "Grinder",
      },
      {
        id: "not-switching-on",
        icon: "🔌",
        name: "Not Switching On",
      },
      {
        id: "other",
        icon: "•••",
        name: "Other",
      },
    ],
  },


  "bike-mechanic": {
    name: "Bike Mechanic",
    title:
      "Bike Mechanic & Roadside Assistance",

    description:
      "Quick roadside bike assistance and trusted mechanic support around Tenkasi.",

    image:
      "https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=900&q=85",

    visitCharge: 149,

    issues: [
      {
        id: "bike-not-starting",
        icon: "🏍️",
        name: "Bike Not Starting",
      },
      {
        id: "battery-problem",
        icon: "🔋",
        name: "Battery Problem",
      },
      {
        id: "puncture",
        icon: "🛞",
        name: "Puncture",
      },
      {
        id: "chain-problem",
        icon: "⛓️",
        name: "Chain Problem",
      },
      {
        id: "brake-problem",
        icon: "⚙️",
        name: "Brake Problem",
      },
      {
        id: "other",
        icon: "•••",
        name: "Other",
      },
    ],
  },


  "car-mechanic": {
    name: "Car Mechanic",
    title:
      "Car Mechanic & Roadside Assistance",

    description:
      "Fast roadside assistance and trusted local mechanic support for your car.",

    image:
      "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&w=900&q=85",

    visitCharge: 199,

    issues: [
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
        icon: "•••",
        name: "Other",
      },
    ],
  },


  "packers-movers": {
    name: "Packers & Movers",
    title: "Packers & Movers",

    description:
      "Reliable local house, office, furniture and single-item shifting services.",

    image:
      "https://images.unsplash.com/photo-1600518464441-9154a4dea21b?auto=format&fit=crop&w=900&q=85",

    visitCharge: "Quote",

    issues: [
      {
        id: "1-bhk",
        icon: "🏠",
        name: "1 BHK Shifting",
      },
      {
        id: "2-bhk",
        icon: "🏠",
        name: "2 BHK Shifting",
      },
      {
        id: "3-bhk",
        icon: "🏠",
        name: "3 BHK Shifting",
      },
      {
        id: "office-shifting",
        icon: "🏢",
        name: "Office Shifting",
      },
      {
        id: "single-item",
        icon: "📦",
        name: "Single Item",
      },
      {
        id: "other",
        icon: "•••",
        name: "Other",
      },
    ],
  },
};


/* ======================================================
   COMPONENT
====================================================== */

const ServicesPage = () => {
  const navigate = useNavigate();
  const location = useLocation();


  const serviceFromLocation =
    location.state?.serviceId ||
    "plumbing";


  const initialServiceId =
    servicesData[serviceFromLocation]
      ? serviceFromLocation
      : "plumbing";


  const [
    currentServiceId,
    setCurrentServiceId,
  ] = useState(
    initialServiceId
  );


  const currentService =
    servicesData[currentServiceId] ||
    servicesData.plumbing;


  const [
    selectedIssue,
    setSelectedIssue,
  ] = useState(
    currentService.issues[0]
  );


  /* ==========================================
     UPDATE SERVICE
  ========================================== */

  useEffect(() => {
    const nextServiceId =
      servicesData[
        serviceFromLocation
      ]
        ? serviceFromLocation
        : "plumbing";


    const nextService =
      servicesData[
        nextServiceId
      ];


    setCurrentServiceId(
      nextServiceId
    );


    setSelectedIssue(
      nextService.issues[0]
    );

  }, [serviceFromLocation]);


  /* ==========================================
     ISSUE SELECT
  ========================================== */

  const handleIssueSelect = (
    issue
  ) => {
    setSelectedIssue(issue);
  };


  /* ==========================================
     CONTINUE BOOKING
  ========================================== */

  const handleContinueBooking = () => {

    navigate(
      "/booking",
      {
        state: {
          serviceId:
            currentServiceId,

          service:
            currentService,

          issue:
            selectedIssue,
        },
      }
    );

  };


  return (
    <div className="service-page">

      <Header />


      <main className="service-main">

        <Container>


          {/* BREADCRUMB */}

          <div className="service-breadcrumb-row">

            <div className="service-breadcrumb">

              <button
                type="button"
                onClick={() =>
                  navigate("/")
                }
              >
                🏠 Home
              </button>

              <span>›</span>

              <span>
                Services
              </span>

              <span>›</span>

              <strong>
                {
                  currentService.name
                }
              </strong>

            </div>


            <button
              type="button"
              className="back-services-button"
              onClick={() =>
                navigate("/")
              }
            >
              ← Back to Services
            </button>

          </div>


          {/* CONTENT */}

          <div className="service-content-grid">


            {/* ISSUES */}

            <aside className="service-issues-panel">

              <h2>
                Common{" "}
                {
                  currentService.name
                }{" "}
                Issues
              </h2>


              <div className="service-issues-list">

                {currentService.issues.map(
                  (issue) => (

                    <button
                      type="button"
                      key={issue.id}
                      className={
                        `service-issue-button ${
                          selectedIssue.id ===
                          issue.id
                            ? "active"
                            : ""
                        }`
                      }
                      onClick={() =>
                        handleIssueSelect(
                          issue
                        )
                      }
                    >

                      <span className="service-issue-icon">
                        {
                          issue.icon
                        }
                      </span>

                      <span className="service-issue-name">
                        {
                          issue.name
                        }
                      </span>

                      <span className="service-issue-arrow">
                        ›
                      </span>

                    </button>

                  )
                )}

              </div>

            </aside>


            {/* DETAILS */}

            <section className="service-details-card">

              <div className="service-detail-grid">


                <div className="service-image-wrapper">

                  <img
                    src={
                      currentService.image
                    }
                    alt={
                      currentService.name
                    }
                  />

                </div>


                <div className="service-information">

                  <h1>
                    {
                      currentService.title
                    }
                  </h1>


                  <p className="service-description">
                    {
                      currentService.description
                    }
                  </p>


                  {/* PRICE */}

                  <div className="service-price-box">

                    <span>

                      {
                        currentService.visitCharge ===
                        "Quote"
                          ? "Pricing"
                          : "Visit Charge"
                      }

                    </span>


                    {
                      currentService.visitCharge ===
                      "Quote" ? (

                        <div className="quotation-text">

                          Request Quote

                        </div>

                      ) : (

                        <div className="service-price">

                          <strong>
                            ₹
                            {
                              currentService.visitCharge
                            }
                          </strong>

                          <small>
                            Per Visit
                          </small>

                        </div>

                      )
                    }

                  </div>


                  {/* BENEFITS */}

                  <div className="benefits-heading">
                    Service Benefits
                  </div>


                  <div className="service-benefits-list">

                    <div className="service-benefit">

                      <span className="benefit-icon">
                        👥
                      </span>

                      <div>
                        <strong>
                          Experienced Experts
                        </strong>

                        <p>
                          Skilled and verified
                          professionals.
                        </p>
                      </div>

                    </div>


                    <div className="service-benefit">

                      <span className="benefit-icon">
                        ✓
                      </span>

                      <div>
                        <strong>
                          Quality Service
                        </strong>

                        <p>
                          Trusted workmanship
                          and reliable support.
                        </p>
                      </div>

                    </div>


                    <div className="service-benefit">

                      <span className="benefit-icon">
                        👍
                      </span>

                      <div>
                        <strong>
                          Customer Satisfaction
                        </strong>

                        <p>
                          Professional and
                          transparent service.
                        </p>
                      </div>

                    </div>

                  </div>


                  {/* SELECTED */}

                  <div className="selected-issue">

                    <span>
                      Selected Service:
                    </span>

                    <strong>
                      {
                        selectedIssue.icon
                      }
                      {" "}
                      {
                        selectedIssue.name
                      }
                    </strong>

                  </div>


                  {/* CONTINUE */}

                  <button
                    type="button"
                    className="continue-booking-button"
                    onClick={
                      handleContinueBooking
                    }
                  >

                    <span>
                      Continue Booking
                    </span>

                    <span>
                      →
                    </span>

                  </button>

                </div>

              </div>

            </section>

          </div>


          {/* TRUST */}

          <section className="service-trust-section">

            <div className="trust-detail">
              <span>🛡️</span>

              <div>
                <strong>
                  Verified Professionals
                </strong>

                <p>
                  Trusted and verified
                  experts.
                </p>
              </div>
            </div>


            <div className="trust-detail">
              <span>⏱️</span>

              <div>
                <strong>
                  Quick Booking
                </strong>

                <p>
                  Book in just a few
                  minutes.
                </p>
              </div>
            </div>


            <div className="trust-detail">
              <span>🎧</span>

              <div>
                <strong>
                  Local Support
                </strong>

                <p>
                  Support whenever you
                  need it.
                </p>
              </div>
            </div>


            <div className="trust-detail">
              <span>✅</span>

              <div>
                <strong>
                  Reliable Service
                </strong>

                <p>
                  Professional service
                  experience.
                </p>
              </div>
            </div>

          </section>

        </Container>

      </main>


      <footer className="service-footer">

        <Container>

          <div className="service-footer-content">

            <h3>
              Namma
              <span>Kai</span>
            </h3>

            <div className="service-footer-links">
              <button>About</button>
              <button>Privacy Policy</button>
              <button>Terms</button>
              <button>Contact</button>
            </div>

            <div className="service-social">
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


export default ServicesPage;