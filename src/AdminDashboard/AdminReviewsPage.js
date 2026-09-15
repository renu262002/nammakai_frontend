import React, { useMemo, useState } from "react";

import {
  FiStar,
  FiMessageSquare,
  FiCheckCircle,
  FiAlertCircle,
  FiSearch,
  FiFilter,
  FiRefreshCw,
  FiUser,
  FiTool,
  FiCalendar,
  FiMoreHorizontal,
  FiEye,
  FiFlag,
} from "react-icons/fi";

import AdminSidebar from "../AdminDashboard/AdminSidebar";

import "../Css/AdminReviewsPage.css";


/* =====================================================
   REVIEW DATA
===================================================== */

const reviewData = [
  {
    id: "REV1001",
    customer: "Ramesh Kumar",
    initials: "RK",
    provider: "Karthik M",
    service: "Plumbing",
    bookingId: "NK-1025",
    rating: 5,
    date: "15 Sep 2026",
    comment:
      "Very professional service. The leakage was fixed quickly and the provider explained the issue clearly.",
    status: "Published",
  },

  {
    id: "REV1002",
    customer: "Priya S",
    initials: "PS",
    provider: "Selvam K",
    service: "Home Cleaning",
    bookingId: "NK-1024",
    rating: 4,
    date: "15 Sep 2026",
    comment:
      "Good cleaning service. The team arrived on time and completed the work neatly.",
    status: "Published",
  },

  {
    id: "REV1003",
    customer: "Arun M",
    initials: "AM",
    provider: "Manoj R",
    service: "RO Service",
    bookingId: "NK-1023",
    rating: 5,
    date: "14 Sep 2026",
    comment:
      "Excellent service. The RO is working perfectly now.",
    status: "Published",
  },

  {
    id: "REV1004",
    customer: "Lakshmi T",
    initials: "LT",
    provider: "Suresh P",
    service: "Carpentry",
    bookingId: "NK-1022",
    rating: 3,
    date: "14 Sep 2026",
    comment:
      "Work quality was good, but the provider arrived later than expected.",
    status: "Published",
  },

  {
    id: "REV1005",
    customer: "Senthil P",
    initials: "SP",
    provider: "Muthu R",
    service: "Tank Cleaning",
    bookingId: "NK-1021",
    rating: 2,
    date: "13 Sep 2026",
    comment:
      "The cleaning was okay but I expected better communication from the provider.",
    status: "Needs Review",
  },

  {
    id: "REV1006",
    customer: "Divya R",
    initials: "DR",
    provider: "Vignesh K",
    service: "Bike Mechanic",
    bookingId: "NK-1020",
    rating: 5,
    date: "13 Sep 2026",
    comment:
      "Fast roadside assistance. Very helpful and polite.",
    status: "Published",
  },

  {
    id: "REV1007",
    customer: "Karthik V",
    initials: "KV",
    provider: "Ramesh D",
    service: "Appliance Repair",
    bookingId: "NK-1019",
    rating: 1,
    date: "12 Sep 2026",
    comment:
      "The issue returned after one day. I would like the service team to contact me.",
    status: "Flagged",
  },

  {
    id: "REV1008",
    customer: "Meena S",
    initials: "MS",
    provider: "Saravanan M",
    service: "Car Mechanic",
    bookingId: "NK-1018",
    rating: 4,
    date: "11 Sep 2026",
    comment:
      "Good service overall. Provider was knowledgeable and explained the repair.",
    status: "Published",
  },
];


/* =====================================================
   RATING DISTRIBUTION
===================================================== */

const ratingDistribution = [
  {
    rating: 5,
    count: 68,
    percentage: 68,
  },
  {
    rating: 4,
    count: 20,
    percentage: 20,
  },
  {
    rating: 3,
    count: 7,
    percentage: 7,
  },
  {
    rating: 2,
    count: 3,
    percentage: 3,
  },
  {
    rating: 1,
    count: 2,
    percentage: 2,
  },
];


const AdminReviewsPage = () => {

  /* =====================================================
     SIDEBAR
  ===================================================== */

  const [
    sidebarOpen,
    setSidebarOpen,
  ] = useState(false);


  /* =====================================================
     FILTER STATES
  ===================================================== */

  const [
    searchTerm,
    setSearchTerm,
  ] = useState("");


  const [
    ratingFilter,
    setRatingFilter,
  ] = useState("All Ratings");


  const [
    statusFilter,
    setStatusFilter,
  ] = useState("All Status");


  const [
    serviceFilter,
    setServiceFilter,
  ] = useState("All Services");


  /* =====================================================
     STATS
  ===================================================== */

  const totalReviews =
    reviewData.length;


  const averageRating =
    (
      reviewData.reduce(
        (total, review) =>
          total + review.rating,
        0
      ) / totalReviews
    ).toFixed(1);


  const fiveStarReviews =
    reviewData.filter(
      (review) =>
        review.rating === 5
    ).length;


  const needsAttention =
    reviewData.filter(
      (review) =>
        review.status === "Needs Review" ||
        review.status === "Flagged"
    ).length;


  /* =====================================================
     FILTER REVIEWS
  ===================================================== */

  const filteredReviews =
    useMemo(() => {

      const search =
        searchTerm
          .trim()
          .toLowerCase();


      return reviewData.filter(
        (review) => {

          const matchesSearch =
            !search ||
            review.customer
              .toLowerCase()
              .includes(search) ||
            review.provider
              .toLowerCase()
              .includes(search) ||
            review.service
              .toLowerCase()
              .includes(search) ||
            review.bookingId
              .toLowerCase()
              .includes(search) ||
            review.comment
              .toLowerCase()
              .includes(search);


          const matchesRating =
            ratingFilter ===
              "All Ratings" ||
            review.rating ===
              Number(ratingFilter);


          const matchesStatus =
            statusFilter ===
              "All Status" ||
            review.status ===
              statusFilter;


          const matchesService =
            serviceFilter ===
              "All Services" ||
            review.service ===
              serviceFilter;


          return (
            matchesSearch &&
            matchesRating &&
            matchesStatus &&
            matchesService
          );

        }
      );

    }, [
      searchTerm,
      ratingFilter,
      statusFilter,
      serviceFilter,
    ]);


  /* =====================================================
     RESET
  ===================================================== */

  const resetFilters = () => {

    setSearchTerm("");

    setRatingFilter(
      "All Ratings"
    );

    setStatusFilter(
      "All Status"
    );

    setServiceFilter(
      "All Services"
    );

  };


  /* =====================================================
     STATUS CLASS
  ===================================================== */

  const getStatusClass = (
    status
  ) => {

    return status
      .toLowerCase()
      .replace(/\s+/g, "-");

  };


  /* =====================================================
     STAR RENDER
  ===================================================== */

  const renderStars = (
    rating
  ) => {

    return Array.from(
      { length: 5 },
      (_, index) => (

        <FiStar
          key={index}
          className={
            index < rating
              ? "review-star filled"
              : "review-star"
          }
        />

      )
    );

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
      searchPlaceholder="Search reviews, customers, providers..."
    >

      <main className="reviews-page">


        {/* =================================================
            HEADER
        ================================================= */}

        <section className="reviews-page-header">

          <div>

            <p className="reviews-breadcrumb">
              Admin / Reviews & Ratings
            </p>


            <h1>
              Reviews & Ratings
            </h1>


            <p className="reviews-header-description">

              Monitor customer feedback,
              service quality and provider
              performance.

            </p>

          </div>


          <button
            type="button"
            className="reviews-export-button"
          >

            <FiMessageSquare />

            Review Feedback

          </button>

        </section>


        {/* =================================================
            STATS
        ================================================= */}

        <section className="reviews-stats">


          {/* TOTAL */}

          <article className="reviews-stat-card">

            <div className="reviews-stat-icon blue">

              <FiMessageSquare />

            </div>


            <div>

              <span>
                Total Reviews
              </span>

              <strong>
                {totalReviews}
              </strong>

              <small>
                Customer feedback
              </small>

            </div>

          </article>


          {/* AVG RATING */}

          <article className="reviews-stat-card">

            <div className="reviews-stat-icon yellow">

              <FiStar />

            </div>


            <div>

              <span>
                Average Rating
              </span>

              <strong>
                {averageRating}
              </strong>

              <small>
                Out of 5 stars
              </small>

            </div>

          </article>


          {/* 5 STAR */}

          <article className="reviews-stat-card">

            <div className="reviews-stat-icon green">

              <FiCheckCircle />

            </div>


            <div>

              <span>
                5-Star Reviews
              </span>

              <strong>
                {fiveStarReviews}
              </strong>

              <small>
                Excellent ratings
              </small>

            </div>

          </article>


          {/* ATTENTION */}

          <article className="reviews-stat-card">

            <div className="reviews-stat-icon red">

              <FiAlertCircle />

            </div>


            <div>

              <span>
                Needs Attention
              </span>

              <strong>
                {needsAttention}
              </strong>

              <small>
                Review or resolve
              </small>

            </div>

          </article>

        </section>


        {/* =================================================
            REVIEW OVERVIEW
        ================================================= */}

        <section className="reviews-overview-grid">


          {/* RATING SUMMARY */}

          <article className="reviews-rating-summary">

            <div className="reviews-section-heading">

              <div>

                <h2>
                  Rating Overview
                </h2>

                <p>
                  Overall customer satisfaction.
                </p>

              </div>

            </div>


            <div className="reviews-rating-content">


              {/* BIG SCORE */}

              <div className="reviews-big-rating">

                <strong>
                  {averageRating}
                </strong>


                <div className="reviews-main-stars">

                  {renderStars(
                    Math.round(
                      Number(
                        averageRating
                      )
                    )
                  )}

                </div>


                <span>
                  Based on 100 ratings
                </span>

              </div>


              {/* DISTRIBUTION */}

              <div className="reviews-rating-bars">

                {ratingDistribution.map(
                  (item) => (

                    <div
                      className="reviews-rating-bar-row"
                      key={
                        item.rating
                      }
                    >

                      <span className="reviews-rating-number">

                        {item.rating}

                        <FiStar />

                      </span>


                      <div className="reviews-rating-track">

                        <div
                          className="reviews-rating-fill"
                          style={{
                            width:
                              `${item.percentage}%`,
                          }}
                        />

                      </div>


                      <strong>
                        {item.count}
                      </strong>

                    </div>

                  )
                )}

              </div>

            </div>

          </article>


          {/* QUICK INSIGHTS */}

          <article className="reviews-insights">

            <div className="reviews-section-heading">

              <div>

                <h2>
                  Quality Insights
                </h2>

                <p>
                  Key feedback indicators.
                </p>

              </div>

            </div>


            <div className="reviews-insight-list">


              <div className="reviews-insight-item positive">

                <FiCheckCircle />

                <div>

                  <strong>
                    88%
                  </strong>

                  <span>
                    Positive feedback
                  </span>

                </div>

              </div>


              <div className="reviews-insight-item warning">

                <FiAlertCircle />

                <div>

                  <strong>
                    5%
                  </strong>

                  <span>
                    Low-rating reviews
                  </span>

                </div>

              </div>


              <div className="reviews-insight-item blue">

                <FiUser />

                <div>

                  <strong>
                    4.7
                  </strong>

                  <span>
                    Provider average
                  </span>

                </div>

              </div>


              <div className="reviews-insight-item purple">

                <FiTool />

                <div>

                  <strong>
                    Plumbing
                  </strong>

                  <span>
                    Best rated category
                  </span>

                </div>

              </div>

            </div>

          </article>

        </section>


        {/* =================================================
            REVIEW LIST
        ================================================= */}

        <section className="reviews-list-card">


          {/* HEADER */}

          <div className="reviews-list-heading">

            <div>

              <h2>
                Customer Reviews
              </h2>

              <p>
                {
                  filteredReviews.length
                } reviews found
              </p>

            </div>


            <FiFilter />

          </div>


          {/* FILTERS */}

          <div className="reviews-filter-bar">


            {/* SEARCH */}

            <div className="reviews-search">

              <FiSearch />


              <input
                type="text"
                placeholder="Search customer, provider, service..."
                value={
                  searchTerm
                }
                onChange={(
                  event
                ) =>
                  setSearchTerm(
                    event.target.value
                  )
                }
              />

            </div>


            {/* RATING */}

            <select
              value={
                ratingFilter
              }
              onChange={(
                event
              ) =>
                setRatingFilter(
                  event.target.value
                )
              }
            >

              <option>
                All Ratings
              </option>

              <option value="5">
                5 Stars
              </option>

              <option value="4">
                4 Stars
              </option>

              <option value="3">
                3 Stars
              </option>

              <option value="2">
                2 Stars
              </option>

              <option value="1">
                1 Star
              </option>

            </select>


            {/* SERVICE */}

            <select
              value={
                serviceFilter
              }
              onChange={(
                event
              ) =>
                setServiceFilter(
                  event.target.value
                )
              }
            >

              <option>
                All Services
              </option>

              <option>
                Plumbing
              </option>

              <option>
                Home Cleaning
              </option>

              <option>
                RO Service
              </option>

              <option>
                Carpentry
              </option>

              <option>
                Tank Cleaning
              </option>

              <option>
                Bike Mechanic
              </option>

              <option>
                Appliance Repair
              </option>

              <option>
                Car Mechanic
              </option>

            </select>


            {/* STATUS */}

            <select
              value={
                statusFilter
              }
              onChange={(
                event
              ) =>
                setStatusFilter(
                  event.target.value
                )
              }
            >

              <option>
                All Status
              </option>

              <option>
                Published
              </option>

              <option>
                Needs Review
              </option>

              <option>
                Flagged
              </option>

            </select>


            {/* RESET */}

            <button
              type="button"
              className="reviews-reset-button"
              onClick={
                resetFilters
              }
            >

              <FiRefreshCw />

              Reset

            </button>

          </div>


          {/* =================================================
              REVIEW CARDS
          ================================================= */}

          <div className="reviews-list">

            {filteredReviews.length >
            0 ? (

              filteredReviews.map(
                (review) => (

                  <article
                    className="review-card"
                    key={
                      review.id
                    }
                  >


                    {/* CUSTOMER */}

                    <div className="review-card-customer">

                      <div className="review-avatar">

                        {
                          review.initials
                        }

                      </div>


                      <div>

                        <strong>
                          {
                            review.customer
                          }
                        </strong>

                        <span>
                          {
                            review.id
                          }
                        </span>

                      </div>

                    </div>


                    {/* RATING / COMMENT */}

                    <div className="review-card-content">

                      <div className="review-card-rating-row">

                        <div className="review-card-stars">

                          {renderStars(
                            review.rating
                          )}

                        </div>


                        <strong>

                          {
                            review.rating
                          }.0

                        </strong>


                        <span>

                          <FiCalendar />

                          {
                            review.date
                          }

                        </span>

                      </div>


                      <p>
                        "
                        {
                          review.comment
                        }
                        "
                      </p>


                      <div className="review-meta">

                        <span>

                          <FiTool />

                          {
                            review.service
                          }

                        </span>


                        <span>

                          <FiUser />

                          Provider:{" "}

                          <strong>

                            {
                              review.provider
                            }

                          </strong>

                        </span>


                        <span>

                          {
                            review.bookingId
                          }

                        </span>

                      </div>

                    </div>


                    {/* STATUS */}

                    <div className="review-card-status-area">

                      <span
                        className={`review-status ${getStatusClass(
                          review.status
                        )}`}
                      >

                        {
                          review.status
                        }

                      </span>

                    </div>


                    {/* ACTION */}

                    <div className="review-actions">

                      <button
                        type="button"
                        className="review-view-button"
                        aria-label="View review"
                      >

                        <FiEye />

                      </button>


                      <button
                        type="button"
                        className="review-flag-button"
                        aria-label="Flag review"
                      >

                        <FiFlag />

                      </button>


                      <button
                        type="button"
                        className="review-more-button"
                        aria-label="More review actions"
                      >

                        <FiMoreHorizontal />

                      </button>

                    </div>

                  </article>

                )
              )

            ) : (

              <div className="reviews-empty-state">

                <FiSearch />

                <h3>
                  No reviews found
                </h3>

                <p>
                  Try changing your
                  search or filters.
                </p>

                <button
                  type="button"
                  onClick={
                    resetFilters
                  }
                >
                  Clear Filters
                </button>

              </div>

            )}

          </div>

        </section>

      </main>

    </AdminSidebar>

  );

};


export default AdminReviewsPage;