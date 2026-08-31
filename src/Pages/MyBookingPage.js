import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

import Container from "react-bootstrap/Container";

import Header from "../Pages/Header";
import "../Css/MyBookingPage.css";


/* ==========================================
   SAMPLE BOOKINGS
========================================== */

const bookings = [
  {
    id: "NMK1025",
    type: "Active",
    service: "Plumbing – Tap Leakage",
    date: "18 May 2025",
    time: "10:00 AM",
    location: "Tenkasi, Tamil Nadu",
    status: "In Progress",

    serviceImage:
      "https://images.unsplash.com/photo-1585704032915-c3400ca199e7?auto=format&fit=crop&w=500&q=80",

    provider: {
      name: "Karthik P.",
      rating: "4.8",
      image:
        "https://randomuser.me/api/portraits/men/32.jpg",
    },
  },

  {
    id: "NMK1026",
    type: "Active",
    service: "Water Tank Cleaning",
    date: "20 May 2025",
    time: "02:00 PM",
    location: "Tenkasi, Tamil Nadu",
    status: "Confirmed",

    serviceImage:
      "https://images.unsplash.com/photo-1585776245991-cf89dd7fc73a?auto=format&fit=crop&w=500&q=80",

    provider: {
      name: "Manik S.",
      rating: "4.6",
      image:
        "https://randomuser.me/api/portraits/men/42.jpg",
    },
  },

  {
    id: "NMK1027",
    type: "Upcoming",
    service: "Home Cleaning",
    date: "22 May 2025",
    time: "09:00 AM",
    location: "Tenkasi, Tamil Nadu",
    status: "Upcoming",

    serviceImage:
      "https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=500&q=80",

    provider: {
      name: "Revathi R.",
      rating: "4.7",
      image:
        "https://randomuser.me/api/portraits/women/44.jpg",
    },
  },

  {
    id: "NMK1019",
    type: "Completed",
    service: "Car Mechanic",
    date: "15 May 2025",
    time: "04:30 PM",
    location: "Tenkasi, Tamil Nadu",
    status: "Completed",

    serviceImage:
      "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&w=500&q=80",

    provider: {
      name: "Bharath K.",
      rating: "4.7",
      image:
        "https://randomuser.me/api/portraits/men/44.jpg",
    },
  },

  {
    id: "NMK1017",
    type: "Cancelled",
    service: "Carpentry – Door Repair",
    date: "12 May 2025",
    time: "11:30 AM",
    location: "Tenkasi, Tamil Nadu",
    status: "Cancelled",

    serviceImage:
      "https://images.unsplash.com/photo-1601058268499-e52658b8bb88?auto=format&fit=crop&w=500&q=80",

    provider: {
      name: "Manoj M.",
      rating: "4.8",
      image:
        "https://randomuser.me/api/portraits/men/55.jpg",
    },
  },
];


const MyBookingPage = () => {
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState("Active");


  /* ==========================================
     FILTER BOOKINGS
  ========================================== */

  const filteredBookings = bookings.filter(
    (booking) => booking.type === activeTab
  );


  const getCount = (type) => {
    return bookings.filter((booking) => booking.type === type).length;
  };


  return (
    <div className="mybooking-page">

      {/* ==========================================
          HEADER (shared)
      ========================================== */}

      <Header />


      {/* ==========================================
          MAIN
      ========================================== */}

      <main className="booking-main">

        <Container>

          {/* HEADER */}

          <div className="booking-page-header">

            <div>
              <h1>My Bookings</h1>
              <p>
                Manage your active, upcoming and completed service bookings.
              </p>
            </div>

            <button
              type="button"
              className="booking-support-button"
              onClick={() => navigate("/support")}
            >
              🎧 Need Support?
            </button>

          </div>


          {/* ======================================
              TABS
          ====================================== */}

          <div className="booking-tabs">

            {["Active", "Upcoming", "Completed", "Cancelled"].map((tab) => (

              <button
                type="button"
                key={tab}
                className={
                  activeTab === tab ? "booking-tab active" : "booking-tab"
                }
                onClick={() => setActiveTab(tab)}
              >
                {tab}
                <span>{getCount(tab)}</span>
              </button>

            ))}

          </div>


          {/* ======================================
              BOOKING GRID
          ====================================== */}

          <div className="booking-content-layout">

            {/* LEFT */}

            <section className="booking-list-section">

              <div className="booking-section-title">

                <div>
                  <span className="booking-calendar-icon">📅</span>
                  <h2>{activeTab} Bookings</h2>
                </div>

                <span className="booking-result-count">
                  {filteredBookings.length} booking
                  {filteredBookings.length !== 1 ? "s" : ""}
                </span>

              </div>


              <div className="booking-list">

                {filteredBookings.length > 0 ? (

                  filteredBookings.map((booking) => (

                    <article className="booking-card" key={booking.id}>

                      {/* IMAGE */}

                      <div className="booking-service-image">

                        <img src={booking.serviceImage} alt={booking.service} />

                        <span
                          className={`booking-type-badge ${booking.type.toLowerCase()}`}
                        >
                          {booking.type}
                        </span>

                      </div>


                      {/* INFO */}

                      <div className="booking-info">

                        <span className="booking-id">
                          Booking ID: {booking.id}
                        </span>

                        <h3>{booking.service}</h3>

                        <div className="booking-provider">

                          <img
                            src={booking.provider.image}
                            alt={booking.provider.name}
                          />

                          <div>
                            <small>Assigned to</small>
                            <strong>{booking.provider.name}</strong>
                            <span>⭐ {booking.provider.rating}</span>
                          </div>

                        </div>

                      </div>


                      {/* META */}

                      <div className="booking-meta">

                        <div className="booking-meta-row">
                          <span>📅</span>
                          <div>
                            <small>Date</small>
                            <strong>
                              {booking.date}, {booking.time}
                            </strong>
                          </div>
                        </div>

                        <div className="booking-meta-row">
                          <span>📍</span>
                          <div>
                            <small>Location</small>
                            <strong>{booking.location}</strong>
                          </div>
                        </div>

                      </div>


                      {/* ACTION */}

                      <div className="booking-actions">

                        <div>
                          <small>Status</small>
                          <span
                            className={`booking-status ${booking.status
                              .toLowerCase()
                              .replace(" ", "-")}`}
                          >
                            {booking.status}
                          </span>
                        </div>

                        <button type="button" className="booking-details-button">
                          View Details
                          <span>›</span>
                        </button>

                      </div>

                    </article>

                  ))

                ) : (

                  <div className="booking-empty">

                    <span>📭</span>
                    <h3>No {activeTab} Bookings</h3>
                    <p>
                      You don't have any {activeTab.toLowerCase()} bookings
                      right now.
                    </p>

                    <button onClick={() => navigate("/")}>
                      Book a Service
                    </button>

                  </div>

                )}

              </div>

            </section>


            {/* ======================================
                RIGHT QUICK PANEL
            ====================================== */}

            <aside className="booking-side-panel">

              <div className="booking-side-header">
                <span>🎧</span>
                <h3>Need Help?</h3>
              </div>

              <button
                type="button"
                className="booking-help-card"
                onClick={() => navigate("/support")}
              >
                <span className="help-orange">⚠️</span>
                <div>
                  <strong>Raise Complaint</strong>
                  <small>Report an issue with your booking.</small>
                </div>
                <span>›</span>
              </button>

              <button
                type="button"
                className="booking-help-card"
                onClick={() => navigate("/support")}
              >
                <span className="help-green">☎</span>
                <div>
                  <strong>WhatsApp Support</strong>
                  <small>Chat with our support team.</small>
                </div>
                <span>›</span>
              </button>

              <button
                type="button"
                className="booking-help-card"
                onClick={() => navigate("/support")}
              >
                <span className="help-blue">☎</span>
                <div>
                  <strong>Call Support</strong>
                  <small>Speak directly with our team.</small>
                </div>
                <span>›</span>
              </button>

              <button
                type="button"
                className="booking-help-card"
                onClick={() => navigate("/support")}
              >
                <span className="help-purple">?</span>
                <div>
                  <strong>FAQ</strong>
                  <small>Find quick answers to common questions.</small>
                </div>
                <span>›</span>
              </button>

            </aside>

          </div>

        </Container>

      </main>


      {/* ==========================================
          FOOTER
      ========================================== */}

      <footer className="booking-footer">

        <Container>

          <div className="booking-footer-content">

            <h3>
              Namma
              <span>Kai</span>
            </h3>

            <div className="booking-footer-links">
              <button>About</button>
              <button>Privacy Policy</button>
              <button>Terms</button>
              <button>Contact</button>
            </div>

            <div className="booking-social">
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

export default MyBookingPage;