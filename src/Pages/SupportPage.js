import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

import Container from "react-bootstrap/Container";

import Header from "../Pages/Header";
import "../Css/SupportPage.css";


const faqs = [
  {
    question: "How do I cancel a booking?",

    answer:
      "Open My Bookings, select the booking and choose the cancellation option when available.",
  },

  {
    question: "How is the final service price decided?",

    answer:
      "For visit-charge services, the professional inspects the issue and shares the final labour and material estimate before work begins.",
  },

  {
    question: "What if the service provider does not arrive?",

    answer:
      "Contact NammaKai Support and report Provider No-Show. Our team can help with reassignment.",
  },

  {
    question: "Can I change my booking time?",

    answer:
      "You can contact support and request a date or time change before the provider begins travelling.",
  },
];


const SupportPage = () => {
  const navigate = useNavigate();

  const [activeSupport, setActiveSupport] = useState("help");

  const [openFaq, setOpenFaq] = useState(null);

  const [complaint, setComplaint] = useState({
    bookingId: "",
    issue: "",
    message: "",
  });


  const handleComplaintChange = (event) => {

    const { name, value } = event.target;

    setComplaint((previous) => ({
      ...previous,
      [name]: value,
    }));

  };


  const handleComplaintSubmit = (event) => {

    event.preventDefault();

    console.log("Complaint:", complaint);

    alert("Complaint submitted successfully.");

    setComplaint({
      bookingId: "",
      issue: "",
      message: "",
    });

  };


  return (
    <div className="support-page">

      {/* ==========================================
          HEADER (shared)
      ========================================== */}

      <Header />


      {/* ==========================================
          MAIN
      ========================================== */}

      <main className="support-main">

        <Container>

          <div className="support-page-header">

            <h1>Support</h1>

            <p>
              Need assistance? We're here to help with your bookings,
              payments and service issues.
            </p>

          </div>


          {/* ======================================
              SUPPORT OPTIONS
          ====================================== */}

          <section className="support-options">

            <button
              type="button"
              className={
                activeSupport === "complaint"
                  ? "support-option-card active"
                  : "support-option-card"
              }
              onClick={() => setActiveSupport("complaint")}
            >

              <span className="support-option-icon orange">⚠</span>

              <div>
                <strong>Raise Complaint</strong>
                <p>Share your issue and we'll help resolve it.</p>
              </div>

              <span>›</span>

            </button>


            <a
              className="support-option-card"
              href="https://wa.me/919150012345"
              target="_blank"
              rel="noreferrer"
            >

              <span className="support-option-icon green">☎</span>

              <div>
                <strong>WhatsApp Support</strong>
                <p>Chat directly with our support team.</p>
              </div>

              <span>›</span>

            </a>


            <a className="support-option-card" href="tel:+919150012345">

              <span className="support-option-icon blue">☎</span>

              <div>
                <strong>Call Support</strong>
                <p>Speak directly with our support team.</p>
              </div>

              <span>›</span>

            </a>


            <button
              type="button"
              className={
                activeSupport === "faq"
                  ? "support-option-card active"
                  : "support-option-card"
              }
              onClick={() => setActiveSupport("faq")}
            >

              <span className="support-option-icon purple">?</span>

              <div>
                <strong>FAQ</strong>
                <p>Find answers to common questions.</p>
              </div>

              <span>›</span>

            </button>

          </section>


          {/* ======================================
              SUPPORT BODY
          ====================================== */}

          <div className="support-body-layout">

            {/* LEFT */}

            <section className="support-main-card">

              {activeSupport === "complaint" ? (

                <>

                  <div className="support-card-heading">

                    <span>⚠️</span>

                    <div>
                      <h2>Raise a Complaint</h2>
                      <p>
                        Tell us what happened and our support team will
                        review your request.
                      </p>
                    </div>

                  </div>


                  <form
                    className="complaint-form"
                    onSubmit={handleComplaintSubmit}
                  >

                    <div className="support-form-group">

                      <label>Booking ID</label>

                      <input
                        type="text"
                        name="bookingId"
                        placeholder="Example: NMK1025"
                        value={complaint.bookingId}
                        onChange={handleComplaintChange}
                        required
                      />

                    </div>


                    <div className="support-form-group">

                      <label>Problem Type</label>

                      <select
                        name="issue"
                        value={complaint.issue}
                        onChange={handleComplaintChange}
                        required
                      >

                        <option value="">Select a problem</option>
                        <option value="provider-no-show">
                          Provider No-Show
                        </option>
                        <option value="incomplete-work">
                          Incomplete Work
                        </option>
                        <option value="price-issue">Price Issue</option>
                        <option value="behaviour">Provider Behaviour</option>
                        <option value="damage">Property Damage</option>
                        <option value="payment">Payment Issue</option>
                        <option value="other">Other</option>

                      </select>

                    </div>


                    <div className="support-form-group">

                      <label>Describe the Issue</label>

                      <textarea
                        name="message"
                        rows="6"
                        placeholder="Please explain what happened..."
                        value={complaint.message}
                        onChange={handleComplaintChange}
                        required
                      />

                    </div>


                    <button type="submit" className="submit-complaint-button">
                      Submit Complaint
                      <span>→</span>
                    </button>

                  </form>

                </>

              ) : (

                <>

                  <div className="support-card-heading">

                    <span>❓</span>

                    <div>
                      <h2>Frequently Asked Questions</h2>
                      <p>Quick answers to common NammaKai questions.</p>
                    </div>

                  </div>


                  <div className="support-faq-list">

                    {faqs.map((faq, index) => (

                      <div className="support-faq-item" key={faq.question}>

                        <button
                          type="button"
                          onClick={() =>
                            setOpenFaq(openFaq === index ? null : index)
                          }
                        >
                          <span>{faq.question}</span>
                          <strong>{openFaq === index ? "−" : "+"}</strong>
                        </button>

                        {openFaq === index && <p>{faq.answer}</p>}

                      </div>

                    ))}

                  </div>

                </>

              )}

            </section>


            {/* ======================================
                RIGHT PANEL
            ====================================== */}

            <aside className="support-contact-panel">

              <h3>Contact NammaKai</h3>

              <div className="support-contact-item">
                <span>💬</span>
                <div>
                  <small>WhatsApp</small>
                  <strong>+91 91500 12345</strong>
                </div>
              </div>

              <div className="support-contact-item">
                <span>☎</span>
                <div>
                  <small>Phone</small>
                  <strong>+91 91500 12345</strong>
                </div>
              </div>

              <div className="support-contact-item">
                <span>✉️</span>
                <div>
                  <small>Email</small>
                  <strong>support@nammakai.in</strong>
                </div>
              </div>

              <div className="support-contact-item">
                <span>🕘</span>
                <div>
                  <small>Support Hours</small>
                  <strong>8 AM – 9 PM</strong>
                </div>
              </div>

              <div className="support-booking-help">

                <h4>Booking problem?</h4>

                <p>Check your booking status before raising a complaint.</p>

                <button
                  type="button"
                  onClick={() => navigate("/mybooking")}
                >
                  View My Bookings
                </button>

              </div>

            </aside>

          </div>


          {/* ======================================
              TRUST STRIP
          ====================================== */}

          <section className="support-trust-strip">

            <div>
              <span>🛡️</span>
              <strong>Verified Professionals</strong>
            </div>

            <div>
              <span>📋</span>
              <strong>Transparent Process</strong>
            </div>

            <div>
              <span>🎧</span>
              <strong>Local Support</strong>
            </div>

            <div>
              <span>⚡</span>
              <strong>Quick Resolution</strong>
            </div>

          </section>

        </Container>

      </main>


      {/* ==========================================
          FOOTER
      ========================================== */}

      <footer className="support-footer">

        <Container>

          <div className="support-footer-content">

            <h3>
              Namma
              <span>Kai</span>
            </h3>

            <div className="support-footer-links">
              <button>About</button>
              <button>Privacy Policy</button>
              <button>Terms</button>
              <button>Contact</button>
            </div>

            <div className="support-social">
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

export default SupportPage;