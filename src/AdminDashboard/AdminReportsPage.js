import React, { useMemo, useState } from "react";

import {
  FiBarChart2,
  FiCalendar,
  FiDollarSign,
  FiUsers,
  FiCheckCircle,
  FiTrendingUp,
  FiDownload,
  FiRefreshCw,
  FiTool,
  FiStar,
} from "react-icons/fi";

import AdminSidebar from "../AdminDashboard/AdminSidebar";

import "../Css/AdminReportsPage.css";


/* =====================================================
   BOOKING TREND DATA
===================================================== */

const bookingTrend = [
  { label: "Mon", bookings: 12, completed: 9 },
  { label: "Tue", bookings: 16, completed: 13 },
  { label: "Wed", bookings: 14, completed: 11 },
  { label: "Thu", bookings: 19, completed: 16 },
  { label: "Fri", bookings: 21, completed: 18 },
  { label: "Sat", bookings: 25, completed: 21 },
  { label: "Sun", bookings: 22, completed: 19 },
];


/* =====================================================
   SERVICE PERFORMANCE
===================================================== */

const servicePerformance = [
  {
    service: "Plumbing",
    bookings: 124,
    revenue: 48200,
    completion: 94,
    rating: 4.8,
  },
  {
    service: "Home Cleaning",
    bookings: 98,
    revenue: 57600,
    completion: 91,
    rating: 4.7,
  },
  {
    service: "Carpentry",
    bookings: 72,
    revenue: 38950,
    completion: 89,
    rating: 4.6,
  },
  {
    service: "RO Service",
    bookings: 61,
    revenue: 31400,
    completion: 96,
    rating: 4.9,
  },
  {
    service: "Appliance Repair",
    bookings: 84,
    revenue: 52600,
    completion: 87,
    rating: 4.5,
  },
];


/* =====================================================
   PROVIDER PERFORMANCE
===================================================== */

const providerPerformance = [
  {
    provider: "Karthik M",
    service: "Plumbing",
    jobs: 182,
    rating: 4.8,
    revenue: 68450,
    completion: 96,
  },
  {
    provider: "Suresh P",
    service: "Carpentry",
    jobs: 215,
    rating: 4.9,
    revenue: 89500,
    completion: 98,
  },
  {
    provider: "Manoj R",
    service: "RO Service",
    jobs: 121,
    rating: 4.6,
    revenue: 47200,
    completion: 93,
  },
  {
    provider: "Vignesh K",
    service: "Bike Mechanic",
    jobs: 98,
    rating: 4.5,
    revenue: 39200,
    completion: 90,
  },
];


const AdminReportsPage = () => {

  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [searchTerm, setSearchTerm] = useState("");

  const [dateRange, setDateRange] = useState("This Month");

  const [categoryFilter, setCategoryFilter] =
    useState("All Categories");


  /* =====================================================
     FILTER SERVICES
  ===================================================== */

  const filteredServices = useMemo(() => {

    if (categoryFilter === "All Categories") {
      return servicePerformance;
    }

    return servicePerformance.filter(
      (item) =>
        item.service === categoryFilter
    );

  }, [categoryFilter]);


  /* =====================================================
     RESET
  ===================================================== */

  const resetFilters = () => {

    setDateRange("This Month");

    setCategoryFilter("All Categories");

    setSearchTerm("");

  };


  /* =====================================================
     MONEY
  ===================================================== */

  const formatCurrency = (value) => {

    return `₹${value.toLocaleString("en-IN")}`;

  };


  return (

    <AdminSidebar
      sidebarOpen={sidebarOpen}
      setSidebarOpen={setSidebarOpen}
      searchTerm={searchTerm}
      setSearchTerm={setSearchTerm}
      searchPlaceholder="Search reports..."
    >

      <main className="reports-page">


        {/* =================================================
            HEADER
        ================================================= */}

        <section className="reports-header">

          <div>

            <p className="reports-breadcrumb">
              Admin / Reports
            </p>

            <h1>
              Reports & Analytics
            </h1>

            <p className="reports-header-description">
              Monitor business performance, bookings,
              revenue and provider activity.
            </p>

          </div>


          <button
            type="button"
            className="reports-export-button"
          >

            <FiDownload />

            Export Report

          </button>

        </section>


        {/* =================================================
            FILTER BAR
        ================================================= */}

        <section className="reports-filter-bar">

          <div className="reports-filter-item">

            <FiCalendar />

            <select
              value={dateRange}
              onChange={(event) =>
                setDateRange(
                  event.target.value
                )
              }
            >

              <option>
                Today
              </option>

              <option>
                This Week
              </option>

              <option>
                This Month
              </option>

              <option>
                This Year
              </option>

            </select>

          </div>


          <div className="reports-filter-item">

            <FiTool />

            <select
              value={categoryFilter}
              onChange={(event) =>
                setCategoryFilter(
                  event.target.value
                )
              }
            >

              <option>
                All Categories
              </option>

              {servicePerformance.map(
                (item) => (

                  <option
                    key={item.service}
                    value={item.service}
                  >
                    {item.service}
                  </option>

                )
              )}

            </select>

          </div>


          <button
            type="button"
            className="reports-reset-button"
            onClick={resetFilters}
          >

            <FiRefreshCw />

            Reset

          </button>

        </section>


        {/* =================================================
            KPI CARDS
        ================================================= */}

        <section className="reports-stats">


          <article className="reports-stat-card">

            <div className="reports-stat-icon blue">

              <FiBarChart2 />

            </div>

            <div>

              <span>
                Total Bookings
              </span>

              <strong>
                486
              </strong>

              <small className="positive">
                <FiTrendingUp />
                14.2% increase
              </small>

            </div>

          </article>


          <article className="reports-stat-card">

            <div className="reports-stat-icon green">

              <FiCheckCircle />

            </div>

            <div>

              <span>
                Completed
              </span>

              <strong>
                432
              </strong>

              <small>
                88.9% completion
              </small>

            </div>

          </article>


          <article className="reports-stat-card">

            <div className="reports-stat-icon purple">

              <FiDollarSign />

            </div>

            <div>

              <span>
                Total Revenue
              </span>

              <strong>
                ₹1.72L
              </strong>

              <small className="positive">
                <FiTrendingUp />
                18.4% growth
              </small>

            </div>

          </article>


          <article className="reports-stat-card">

            <div className="reports-stat-icon orange">

              <FiUsers />

            </div>

            <div>

              <span>
                Active Providers
              </span>

              <strong>
                28
              </strong>

              <small>
                4 joined this month
              </small>

            </div>

          </article>

        </section>


        {/* =================================================
            ANALYTICS GRID
        ================================================= */}

        <section className="reports-analytics-grid">


          {/* BOOKINGS TREND */}

          <article className="reports-panel">

            <div className="reports-panel-heading">

              <div>

                <h2>
                  Booking Trend
                </h2>

                <p>
                  New and completed bookings.
                </p>

              </div>

              <span>
                {dateRange}
              </span>

            </div>


            <div className="reports-chart-legend">

              <span>
                <i className="reports-blue-dot" />
                Bookings
              </span>

              <span>
                <i className="reports-green-dot" />
                Completed
              </span>

            </div>


            <div className="reports-line-chart">

              <div className="reports-y-axis">
                <span>30</span>
                <span>20</span>
                <span>10</span>
                <span>0</span>
              </div>


              <div className="reports-chart-area">

                <div className="reports-grid-lines">
                  <span />
                  <span />
                  <span />
                  <span />
                </div>


                <svg
                  viewBox="0 0 600 190"
                  preserveAspectRatio="none"
                >

                  <polyline
                    points="
                      0,120
                      100,92
                      200,105
                      300,70
                      400,55
                      500,25
                      600,45
                    "
                    fill="none"
                    stroke="#2387ef"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />


                  <polyline
                    points="
                      0,140
                      100,110
                      200,122
                      300,92
                      400,72
                      500,50
                      600,63
                    "
                    fill="none"
                    stroke="#13ad68"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />

                </svg>


                <div className="reports-x-axis">

                  {bookingTrend.map((item) => (

                    <span key={item.label}>
                      {item.label}
                    </span>

                  ))}

                </div>

              </div>

            </div>

          </article>


          {/* REVENUE BREAKDOWN */}

          <article className="reports-panel">

            <div className="reports-panel-heading">

              <div>

                <h2>
                  Revenue Breakdown
                </h2>

                <p>
                  Financial distribution.
                </p>

              </div>

            </div>


            <div className="reports-donut-section">

              <div className="reports-donut">

                <div className="reports-donut-inner">

                  <strong>
                    ₹1.72L
                  </strong>

                  <span>
                    Revenue
                  </span>

                </div>

              </div>


              <div className="reports-donut-list">

                <div>

                  <span>
                    <i className="customer" />
                    Customer Payments
                  </span>

                  <strong>
                    ₹1.72L
                  </strong>

                </div>


                <div>

                  <span>
                    <i className="commission" />
                    Commission
                  </span>

                  <strong>
                    ₹28.4K
                  </strong>

                </div>


                <div>

                  <span>
                    <i className="provider" />
                    Provider Payouts
                  </span>

                  <strong>
                    ₹1.44L
                  </strong>

                </div>

              </div>

            </div>

          </article>

        </section>


        {/* =================================================
            SECOND ANALYTICS ROW
        ================================================= */}

        <section className="reports-secondary-grid">


          {/* STATUS BREAKDOWN */}

          <article className="reports-panel">

            <div className="reports-panel-heading">

              <div>

                <h2>
                  Booking Status
                </h2>

                <p>
                  Current booking distribution.
                </p>

              </div>

            </div>


            <div className="reports-status-bars">

              <div>

                <div className="reports-status-label">

                  <span>
                    Completed
                  </span>

                  <strong>
                    432
                  </strong>

                </div>

                <div className="reports-status-track">

                  <div
                    className="completed"
                    style={{
                      width: "89%",
                    }}
                  />

                </div>

              </div>


              <div>

                <div className="reports-status-label">

                  <span>
                    In Progress
                  </span>

                  <strong>
                    24
                  </strong>

                </div>

                <div className="reports-status-track">

                  <div
                    className="progress"
                    style={{
                      width: "42%",
                    }}
                  />

                </div>

              </div>


              <div>

                <div className="reports-status-label">

                  <span>
                    Cancelled
                  </span>

                  <strong>
                    18
                  </strong>

                </div>

                <div className="reports-status-track">

                  <div
                    className="cancelled"
                    style={{
                      width: "26%",
                    }}
                  />

                </div>

              </div>


              <div>

                <div className="reports-status-label">

                  <span>
                    New
                  </span>

                  <strong>
                    12
                  </strong>

                </div>

                <div className="reports-status-track">

                  <div
                    className="new"
                    style={{
                      width: "18%",
                    }}
                  />

                </div>

              </div>

            </div>

          </article>


          {/* CUSTOMER INSIGHTS */}

          <article className="reports-panel">

            <div className="reports-panel-heading">

              <div>

                <h2>
                  Customer Insights
                </h2>

                <p>
                  Customer activity summary.
                </p>

              </div>

            </div>


            <div className="reports-insight-grid">

              <div>

                <span>
                  Total Customers
                </span>

                <strong>
                  326
                </strong>

                <small>
                  Registered
                </small>

              </div>


              <div>

                <span>
                  Returning
                </span>

                <strong>
                  68%
                </strong>

                <small>
                  Repeat customers
                </small>

              </div>


              <div>

                <span>
                  Avg. Booking
                </span>

                <strong>
                  ₹654
                </strong>

                <small>
                  Per order
                </small>

              </div>


              <div>

                <span>
                  Avg. Rating
                </span>

                <strong>
                  4.7
                </strong>

                <small>
                  Customer feedback
                </small>

              </div>

            </div>

          </article>

        </section>


        {/* =================================================
            SERVICE PERFORMANCE
        ================================================= */}

        <section className="reports-table-card">

          <div className="reports-table-heading">

            <div>

              <h2>
                Service Performance
              </h2>

              <p>
                Compare category performance.
              </p>

            </div>

          </div>


          <div className="reports-table-wrapper">

            <table className="reports-table">

              <thead>

                <tr>
                  <th>Service</th>
                  <th>Bookings</th>
                  <th>Revenue</th>
                  <th>Completion</th>
                  <th>Rating</th>
                  <th>Performance</th>
                </tr>

              </thead>


              <tbody>

                {filteredServices.map((item) => (

                  <tr key={item.service}>

                    <td>

                      <div className="reports-service-name">

                        <span>
                          <FiTool />
                        </span>

                        <strong>
                          {item.service}
                        </strong>

                      </div>

                    </td>


                    <td>
                      {item.bookings}
                    </td>


                    <td>

                      <strong className="reports-revenue-value">

                        {formatCurrency(
                          item.revenue
                        )}

                      </strong>

                    </td>


                    <td>

                      <span className="reports-completion">

                        {item.completion}%

                      </span>

                    </td>


                    <td>

                      <span className="reports-rating">

                        <FiStar />

                        {item.rating}

                      </span>

                    </td>


                    <td>

                      <div className="reports-performance-bar">

                        <div
                          style={{
                            width:
                              `${item.completion}%`,
                          }}
                        />

                      </div>

                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>

        </section>


        {/* =================================================
            PROVIDER PERFORMANCE
        ================================================= */}

        <section className="reports-table-card reports-provider-table">

          <div className="reports-table-heading">

            <div>

              <h2>
                Top Provider Performance
              </h2>

              <p>
                Best performing service providers.
              </p>

            </div>

          </div>


          <div className="reports-table-wrapper">

            <table className="reports-table">

              <thead>

                <tr>
                  <th>Provider</th>
                  <th>Service</th>
                  <th>Jobs</th>
                  <th>Revenue</th>
                  <th>Rating</th>
                  <th>Completion</th>
                </tr>

              </thead>


              <tbody>

                {providerPerformance.map((item) => (

                  <tr key={item.provider}>

                    <td>

                      <strong>
                        {item.provider}
                      </strong>

                    </td>

                    <td>
                      {item.service}
                    </td>

                    <td>
                      {item.jobs}
                    </td>

                    <td>

                      <strong className="reports-revenue-value">

                        {formatCurrency(
                          item.revenue
                        )}

                      </strong>

                    </td>

                    <td>

                      <span className="reports-rating">

                        <FiStar />

                        {item.rating}

                      </span>

                    </td>

                    <td>

                      <span className="reports-completion">

                        {item.completion}%

                      </span>

                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>

        </section>

      </main>

    </AdminSidebar>
  );
};


export default AdminReportsPage;