import React, { useMemo, useState } from "react";

import {
  FiMenu,
  FiSearch,
  FiBell,
  FiChevronDown,
  FiHome,
  FiCalendar,
  FiUsers,
  FiUserCheck,
  FiGrid,
  FiTag,
  FiStar,
  FiAlertCircle,
  FiCreditCard,
  FiBarChart2,
  FiSettings,
  FiCheck,
  FiClock,
  FiPlus,
  FiUserPlus,
  FiTool,
  FiTrendingUp,
  FiMapPin,
  FiEye,
  FiPhone,
  FiDollarSign,
} from "react-icons/fi";

import "../Css/Admindashborad.css";




const menuItems = [
  {
    icon: FiHome,
    label: "Dashboard",
    path:"/admindashboard"
  },
  {
    icon: FiCalendar,
    label: "Bookings",
    path:"/admin/bookings"
  },
  {
    icon: FiUsers,
    label: "Customers",
    path:"/"
  },
  {
    icon: FiUserCheck,
    label: "Service Providers",
    path:"/"
  },
  {
    icon: FiGrid,
    label: "Services & Categories",
    path:"/"
  },
  {
    icon: FiTag,
    label: "Pricing & Commission",
    path:"/"
  },
  {
    icon: FiStar,
    label: "Reviews & Ratings",
    path:""
  },
  {
    icon: FiAlertCircle,
    label: "Complaints",
    path:"/"
  },
  {
    icon: FiCreditCard,
    label: "Payments & Finance",
    path:"/"
  },
  {
    icon: FiBarChart2,
    label: "Reports",
    path:"/"
  },
  {
    icon: FiSettings,
    label: "Settings",
    path:"/"
  },
];




const statCards = [
  {
    icon: FiCalendar,
    value: "24",
    title: "Total Bookings",
    change: "↑ 12%",
    tone: "blue",
    graphColor: "#2587ee",
    graph: "2,14 15,10 28,12 40,5 53,8 68,2",
  },
  {
    icon: FiCheck,
    value: "18",
    title: "Completed",
    change: "↑ 20%",
    tone: "green",
    graphColor: "#0db574",
    graph: "2,14 15,9 28,11 41,7 54,9 68,2",
  },
  {
    icon: FiClock,
    value: "5",
    title: "In Progress",
    change: "↑ 0%",
    tone: "orange",
    graphColor: "#f3a20f",
    graph: "2,14 15,10 28,11 40,7 53,9 68,2",
  },
  {
    icon: FiAlertCircle,
    value: "1",
    title: "Complaints",
    change: "↑ 50%",
    tone: "red",
    graphColor: "#f24c55",
    graph: "2,14 15,9 28,11 40,5 53,7 68,2",
  },
  {
    icon: FiUsers,
    value: "32",
    title: "Customers",
    change: "↑ 15%",
    tone: "purple",
    graphColor: "#8348e8",
    graph: "2,14 15,9 28,11 40,5 53,8 68,2",
  },
];




const bookings = [
  {
    id: "NK1001",
    customer: "Ramesh K.",
    service: "Plumbing - Tap Leakage",
    date: "12 Nov 2024, 10:30 AM",
    status: "New",
  },
  {
    id: "NK1000",
    customer: "Priya S.",
    service: "Home Cleaning",
    date: "12 Nov 2024, 11:00 AM",
    status: "Assigned",
  },
  {
    id: "NK0999",
    customer: "Arun M.",
    service: "RO Service",
    date: "11 Nov 2024, 12:15 PM",
    status: "In Progress",
  },
  {
    id: "NK0998",
    customer: "Lakshmi T.",
    service: "Carpentry",
    date: "11 Nov 2024, 09:20 AM",
    status: "Completed",
  },
  {
    id: "NK0997",
    customer: "Senthil P.",
    service: "Tank Cleaning",
    date: "10 Nov 2024, 05:45 PM",
    status: "New",
  },
];



const tasks = [
  {
    icon: FiCalendar,
    label: "Assign provider for #NK1001",
    time: "10:00 AM",
    tone: "blue",
  },
  {
    icon: FiPhone,
    label: "Follow up with customer Priya S.",
    time: "11:30 AM",
    tone: "blue",
  },
  {
    icon: FiCreditCard,
    label: "Update payment for #NK0998",
    time: "01:00 PM",
    tone: "navy",
  },
  {
    icon: FiAlertCircle,
    label: "Review complaint #NK0992",
    time: "03:00 PM",
    tone: "red",
  },
  {
    icon: FiUserPlus,
    label: "Add new provider (Plumbing)",
    time: "04:30 PM",
    tone: "green",
  },
];




const categories = [
  {
    name: "Plumbing",
    value: 6,
    tone: "blue",
  },
  {
    name: "Home Cleaning",
    value: 5,
    tone: "green",
  },
  {
    name: "Tank Cleaning",
    value: 4,
    tone: "yellow",
  },
  {
    name: "Carpentry",
    value: 3,
    tone: "red",
  },
  {
    name: "RO Service",
    value: 2,
    tone: "purple",
  },
  {
    name: "Appliance Repair",
    value: 2,
    tone: "dark-purple",
  },
  {
    name: "Electrical",
    value: 1,
    tone: "orange",
  },
  {
    name: "Others",
    value: 1,
    tone: "gray",
  },
];


const Admindashboardpage = () => {


  const [
    sidebarOpen,
    setSidebarOpen,
  ] = useState(false);


  const [
    activeMenu,
    setActiveMenu,
  ] = useState("Dashboard");


  const [
    searchTerm,
    setSearchTerm,
  ] = useState("");


  /* ==========================================
     DATE
  ========================================== */

  const today = new Date();


  const formattedDate =
    today.toLocaleDateString(
      "en-IN",
      {
        day: "2-digit",
        month: "short",
        year: "numeric",
        weekday: "long",
      }
    );


  /* ==========================================
     SEARCH BOOKINGS
  ========================================== */

  const filteredBookings =
    useMemo(() => {

      const search =
        searchTerm
          .trim()
          .toLowerCase();


      if (!search) {
        return bookings;
      }


      return bookings.filter(
        (booking) =>
          booking.id
            .toLowerCase()
            .includes(search) ||

          booking.customer
            .toLowerCase()
            .includes(search) ||

          booking.service
            .toLowerCase()
            .includes(search) ||

          booking.status
            .toLowerCase()
            .includes(search)
      );

    }, [searchTerm]);


  /* ==========================================
     STATUS CLASS
  ========================================== */

  const getStatusClass = (
    status
  ) => {

    return status
      .toLowerCase()
      .replace(/\s/g, "-");

  };


  /* ==========================================
     SIDEBAR CLICK
  ========================================== */

  const handleMenuClick = (
    label
  ) => {

    setActiveMenu(label);

    setSidebarOpen(false);

  };


  return (
    <div className="admin-dashboard-page">


      {/* ========================================
          TOP HEADER
      ======================================== */}

      <header className="admin-topbar">


        {/* BRAND */}

        <div className="admin-brand-area">

          <button
            type="button"
            className="admin-menu-button"
            onClick={() =>
              setSidebarOpen(
                (previous) =>
                  !previous
              )
            }
          >
            <FiMenu />
          </button>


          <div className="admin-brand-logo">
            🤝
          </div>


          <div className="admin-brand-text">

            <h2>
              NammaKai
            </h2>

            <span>
              Your Local Helping Hand
            </span>

          </div>

        </div>


        {/* SEARCH */}

        <div className="admin-top-search">

          <FiSearch />


          <input
            type="text"
            placeholder="Search bookings, customers, providers..."
            value={searchTerm}
            onChange={(event) =>
              setSearchTerm(
                event.target.value
              )
            }
          />

        </div>


        {/* PROFILE */}

        <div className="admin-top-actions">

          <button
            type="button"
            className="admin-notification-button"
          >

            <FiBell />

            <span>
              3
            </span>

          </button>


          <div className="admin-avatar">
            A
          </div>


          <div className="admin-profile-name">

            <strong>
              Admin
            </strong>

            <small>
              Super Admin
            </small>

          </div>


          <button
            type="button"
            className="admin-profile-arrow"
          >
            <FiChevronDown />
          </button>

        </div>

      </header>


      <div className="admin-dashboard-layout">


        {/* ========================================
            SIDEBAR
        ======================================== */}

        <aside
          className={
            sidebarOpen
              ? "admin-sidebar open"
              : "admin-sidebar"
          }
        >

          <nav className="admin-sidebar-nav">

            {menuItems.map(
              (item) => {

                const Icon =
                  item.icon;


                return (

                  <button
                    type="button"
                    key={item.label}
                    className={
                      activeMenu ===
                      item.label
                        ? "admin-sidebar-item active"
                        : "admin-sidebar-item"
                    }
                    onClick={() =>
                      handleMenuClick(
                        item.label
                      )
                    }
                  >

                    <span className="admin-sidebar-icon">
                      <Icon />
                    </span>


                    <span>
                      {item.label}
                    </span>

                  </button>

                );

              }
            )}

          </nav>


          {/* LOCATION */}

          <div className="admin-sidebar-location">

            <div className="admin-location-art">

              <span>
                ⛰️
              </span>

              <span>
                🛕
              </span>

            </div>


            <div className="admin-serving-location">

              <FiMapPin />


              <div>

                <small>
                  Serving
                </small>

                <strong>
                  Tenkasi, Tamil Nadu
                </strong>

              </div>

            </div>

          </div>

        </aside>


        {/* ========================================
            MAIN
        ======================================== */}

        <main className="admin-main-content">


          {/* =====================================
              WELCOME
          ===================================== */}

          <section className="admin-welcome-row">

            <div className="admin-welcome-text">

              <h1>
                Good Morning, Admin! 👋
              </h1>

              <p>
                Here's what's happening
                with NammaKai today.
              </p>

            </div>


            <div className="admin-date">

              <span>
                {formattedDate}
              </span>

              <FiCalendar />

            </div>


            <div className="admin-quote-card">

              <span className="admin-quote-symbol">
                ❝
              </span>


              <strong>
                Better Services
                <br />
                Happier Homes
              </strong>


              <div className="admin-quote-art">
                🏠 🌿
              </div>

            </div>

          </section>


          {/* =====================================
              STAT CARDS
          ===================================== */}

          <section className="admin-stats-grid">

            {statCards.map(
              (card) => {

                const Icon =
                  card.icon;


                return (

                  <article
                    className={`admin-stat-card ${card.tone}`}
                    key={card.title}
                  >

                    <div
                      className={`admin-stat-icon ${card.tone}`}
                    >
                      <Icon />
                    </div>


                    <div className="admin-stat-details">

                      <strong className="admin-stat-value">
                        {card.value}
                      </strong>


                      <p>
                        {card.title}
                      </p>


                      <div className="admin-stat-footer">

                        <span className="admin-stat-change">
                          {card.change}
                        </span>


                        <svg
                          className="admin-mini-chart"
                          viewBox="0 0 70 18"
                        >

                          <polyline
                            points={card.graph}
                            fill="none"
                            stroke={
                              card.graphColor
                            }
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />


                          <circle
                            cx="68"
                            cy="2"
                            r="2.3"
                            fill={
                              card.graphColor
                            }
                          />

                        </svg>

                      </div>

                    </div>

                  </article>

                );

              }
            )}

          </section>


          {/* =====================================
              MIDDLE
          ===================================== */}

          <section className="admin-dashboard-middle">


            {/* ===================================
                BOOKINGS OVERVIEW
            =================================== */}

            <article className="admin-panel admin-bookings-chart-panel">

              <div className="admin-panel-heading">

                <h3>
                  Bookings Overview
                </h3>


                <select defaultValue="7">

                  <option value="7">
                    Last 7 Days
                  </option>

                  <option value="30">
                    Last 30 Days
                  </option>

                </select>

              </div>


              <div className="admin-chart-legend">

                <span>

                  <i className="legend-blue" />

                  New Bookings

                </span>


                <span>

                  <i className="legend-green" />

                  Completed Bookings

                </span>

              </div>


              <div className="admin-line-chart">


                {/* Y AXIS */}

                <div className="admin-y-axis">

                  <span>
                    20
                  </span>

                  <span>
                    15
                  </span>

                  <span>
                    10
                  </span>

                  <span>
                    5
                  </span>

                  <span>
                    0
                  </span>

                </div>


                {/* GRAPH */}

                <div className="admin-chart-area">


                  <div className="admin-grid-lines">

                    <span />
                    <span />
                    <span />
                    <span />
                    <span />

                  </div>


                  <svg
                    viewBox="0 0 420 160"
                    preserveAspectRatio="none"
                  >

                    {/* BLUE */}

                    <polyline
                      points="
                        0,135
                        70,92
                        140,112
                        210,72
                        280,118
                        350,82
                        420,32
                      "
                      fill="none"
                      stroke="#2788ff"
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />


                    {/* GREEN */}

                    <polyline
                      points="
                        0,145
                        70,122
                        140,136
                        210,105
                        280,128
                        350,110
                        420,72
                      "
                      fill="none"
                      stroke="#16b978"
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />


                    {[
                      [0, 135],
                      [70, 92],
                      [140, 112],
                      [210, 72],
                      [280, 118],
                      [350, 82],
                      [420, 32],
                    ].map(
                      ([x, y]) => (

                        <circle
                          key={`blue-${x}-${y}`}
                          cx={x}
                          cy={y}
                          r="4"
                          fill="#2788ff"
                        />

                      )
                    )}


                    {[
                      [0, 145],
                      [70, 122],
                      [140, 136],
                      [210, 105],
                      [280, 128],
                      [350, 110],
                      [420, 72],
                    ].map(
                      ([x, y]) => (

                        <circle
                          key={`green-${x}-${y}`}
                          cx={x}
                          cy={y}
                          r="4"
                          fill="#16b978"
                        />

                      )
                    )}

                  </svg>


                  <div className="admin-x-axis">

                    <span>Mon</span>
                    <span>Tue</span>
                    <span>Wed</span>
                    <span>Thu</span>
                    <span>Fri</span>
                    <span>Sat</span>
                    <span>Sun</span>

                  </div>

                </div>

              </div>

            </article>


            {/* ===================================
                CATEGORY
            =================================== */}

            <article className="admin-panel admin-category-panel">

              <h3>
                Bookings by Category
              </h3>


              <div className="admin-category-content">

                <div className="admin-donut-chart">

                  <div className="admin-donut-hole">

                    <strong>
                      24
                    </strong>

                    <span>
                      Total
                    </span>

                  </div>

                </div>


                <div className="admin-category-list">

                  {categories.map(
                    (category) => (

                      <div
                        key={
                          category.name
                        }
                      >

                        <span
                          className={`admin-category-dot ${category.tone}`}
                        />


                        <p>
                          {
                            category.name
                          }
                        </p>


                        <strong>
                          {
                            category.value
                          }
                        </strong>

                      </div>

                    )
                  )}

                </div>

              </div>

            </article>


            {/* ===================================
                RIGHT SIDE
            =================================== */}

            <div className="admin-right-stack">


              {/* QUICK ACTIONS */}

              <article className="admin-panel">

                <h3>
                  Quick Actions
                </h3>


                <div className="admin-quick-grid">


                  <button
                    type="button"
                    className="quick-blue"
                  >

                    <FiPlus />

                    <span>
                      New Booking
                    </span>

                  </button>


                  <button
                    type="button"
                    className="quick-green"
                  >

                    <FiUserPlus />

                    <span>
                      Add Provider
                    </span>

                  </button>


                  <button
                    type="button"
                    className="quick-orange"
                  >

                    <FiTool />

                    <span>
                      Manage Services
                    </span>

                  </button>


                  <button
                    type="button"
                    className="quick-purple"
                  >

                    <FiBarChart2 />

                    <span>
                      View Reports
                    </span>

                  </button>

                </div>

              </article>


              {/* =================================
                  TODAY REVENUE
              ================================= */}

              <article className="admin-revenue-card">


                <div className="admin-revenue-icon">

                  <FiDollarSign />

                </div>


                <div className="admin-revenue-info">

                  <span>
                    Today's Revenue
                  </span>


                  <strong>
                    ₹ 8,450
                  </strong>


                  <small>
                    Compared to yesterday
                  </small>

                </div>


                <div className="admin-revenue-graph">

                  <svg
                    viewBox="0 0 100 45"
                  >

                    <polyline
                      points="
                        0,38
                        15,32
                        28,34
                        42,24
                        55,28
                        68,17
                        82,20
                        100,8
                      "
                      fill="none"
                      stroke="#08a85a"
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />

                  </svg>


                  <span>
                    <FiTrendingUp />
                    18%
                  </span>

                </div>

              </article>

            </div>

          </section>


          {/* =====================================
              BOTTOM
          ===================================== */}

          <section className="admin-bottom-grid">


            {/* ===================================
                RECENT BOOKINGS
            =================================== */}

            <article className="admin-panel admin-recent-bookings">

              <div className="admin-panel-heading">

                <h3>
                  Recent Bookings
                </h3>


                <button
                  type="button"
                  className="admin-view-all"
                >
                  View All →
                </button>

              </div>


              <div className="admin-table-wrapper">

                <table className="admin-booking-table">

                  <thead>

                    <tr>

                      <th>
                        #
                      </th>

                      <th>
                        Customer
                      </th>

                      <th>
                        Service
                      </th>

                      <th>
                        Date & Time
                      </th>

                      <th>
                        Status
                      </th>

                      <th>
                        Action
                      </th>

                    </tr>

                  </thead>


                  <tbody>

                    {filteredBookings.length >
                    0 ? (

                      filteredBookings.map(
                        (booking) => (

                          <tr
                            key={
                              booking.id
                            }
                          >

                            <td>
                              {
                                booking.id
                              }
                            </td>


                            <td>
                              {
                                booking.customer
                              }
                            </td>


                            <td>
                              {
                                booking.service
                              }
                            </td>


                            <td>
                              {
                                booking.date
                              }
                            </td>


                            <td>

                              <span
                                className={`admin-status ${getStatusClass(
                                  booking.status
                                )}`}
                              >
                                {
                                  booking.status
                                }
                              </span>

                            </td>


                            <td>

                              <button
                                type="button"
                                className="admin-view-button"
                              >

                                <FiEye />

                                View

                              </button>

                            </td>

                          </tr>

                        )
                      )

                    ) : (

                      <tr>

                        <td
                          colSpan="6"
                          className="admin-no-results"
                        >
                          No bookings found
                          for "{searchTerm}"
                        </td>

                      </tr>

                    )}

                  </tbody>

                </table>

              </div>

            </article>


            {/* ===================================
                TODAY TASKS
            =================================== */}

            <article className="admin-panel admin-task-panel">

              <div className="admin-panel-heading">

                <h3>
                  Today's Tasks
                </h3>


                <button
                  type="button"
                  className="admin-view-all"
                >
                  View All →
                </button>

              </div>


              <div className="admin-task-list">

                {tasks.map(
                  (task) => {

                    const Icon =
                      task.icon;


                    return (

                      <label
                        className="admin-task-item"
                        key={
                          task.label
                        }
                      >

                        <input
                          type="checkbox"
                        />


                        <span
                          className={`admin-task-icon ${task.tone}`}
                        >
                          <Icon />
                        </span>


                        <span className="admin-task-label">
                          {
                            task.label
                          }
                        </span>


                        <small>
                          {
                            task.time
                          }
                        </small>

                      </label>

                    );

                  }
                )}

              </div>


              <div className="admin-motivation">

                <span>
                  💡
                </span>


                <div>

                  <strong>
                    Keep up the great work!
                  </strong>


                  <p>
                    You're making local
                    services better for
                    Tenkasi.
                  </p>

                </div>

              </div>

            </article>

          </section>

        </main>

      </div>

    </div>
  );
};


export default Admindashboardpage;