import React from "react";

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
  FiMapPin,
} from "react-icons/fi";

import {
  useLocation,
  useNavigate,
} from "react-router-dom";

import "../Css/AdminSidebar.css";


/* =====================================================
   SIDEBAR MENU
===================================================== */

const menuItems = [
  {
    icon: FiHome,
    label: "Dashboard",
    path: "/admindashboard",
  },

  {
    icon: FiCalendar,
    label: "Bookings",
    path: "/admin/bookings",
  },

  {
    icon: FiUsers,
    label: "Customers",
    path: "/admin/customers",
  },

  {
    icon: FiUserCheck,
    label: "Service Providers",
    path: "/admin/serviceproviders",
  },

  {
    icon: FiGrid,
    label: "Services & Categories",
    path: "/admin/services",
  },

  {
    icon: FiTag,
    label: "Pricing & Commission",
    path: "/admin/pricing",
  },

  {
    icon: FiStar,
    label: "Reviews & Ratings",
    path: "/admin/reviews",
  },

  {
    icon: FiAlertCircle,
    label: "Complaints",
    path: "/admin/complaints",
  },

  {
    icon: FiCreditCard,
    label: "Payments & Finance",
    path: "/admin/payments",
  },

  {
    icon: FiBarChart2,
    label: "Reports",
    path: "/admin/reports",
  },

  {
    icon: FiSettings,
    label: "Settings",
    path: "/admin/settings",
  },
];


const AdminSidebar = ({
  sidebarOpen = false,

  setSidebarOpen = () => {},

  searchTerm = "",

  setSearchTerm = () => {},

  searchPlaceholder =
    "Search bookings, customers, providers...",

  children,
}) => {

  const navigate = useNavigate();

  const location = useLocation();


  /* =====================================================
     TOGGLE SIDEBAR
  ===================================================== */

  const toggleSidebar = () => {

    setSidebarOpen(
      (previous) => !previous
    );

  };


  /* =====================================================
     CLOSE SIDEBAR
  ===================================================== */

  const closeSidebar = () => {

    setSidebarOpen(false);

  };


  /* =====================================================
     MENU CLICK
  ===================================================== */

  const handleMenuClick = (item) => {

    navigate(item.path);

    closeSidebar();

  };


  /* =====================================================
     SEARCH
  ===================================================== */

  const handleSearchChange = (event) => {

    setSearchTerm(
      event.target.value
    );

  };


  /* =====================================================
     ACTIVE MENU
  ===================================================== */

  const checkActiveMenu = (item) => {

    /*
      Dashboard should only be active
      on exact dashboard URL.
    */

    if (
      item.path ===
      "/admindashboard"
    ) {

      return (
        location.pathname ===
        "/admindashboard"
      );

    }


    /*
      Other admin pages can also
      include nested routes.

      Example:

      /admin/bookings
      /admin/bookings/NMK1025
    */

    return location.pathname.startsWith(
      item.path
    );

  };


  return (

    <div className="admin-layout-page">


      {/* =================================================
          TOPBAR
      ================================================= */}

      <header className="admin-topbar">


        {/* ===============================================
            BRAND
        =============================================== */}

        <div className="admin-brand-area">


          {/* MENU BUTTON */}

          <button
            type="button"
            className="admin-menu-button"
            onClick={toggleSidebar}
            aria-label="Toggle admin sidebar"
          >

            <FiMenu />

          </button>


          {/* LOGO */}

          <div className="admin-brand-logo">

            🤝

          </div>


          {/* BRAND TEXT */}

          <div className="admin-brand-text">

            <h2>
              NammaKai
            </h2>

            <span>
              Your Local Helping Hand
            </span>

          </div>

        </div>


        {/* ===============================================
            TOP SEARCH
        =============================================== */}

        <div className="admin-top-search">

          <FiSearch />


          <input
            type="text"
            placeholder={
              searchPlaceholder
            }
            value={searchTerm}
            onChange={
              handleSearchChange
            }
          />

        </div>


        {/* ===============================================
            ADMIN PROFILE
        =============================================== */}

        <div className="admin-top-actions">


          {/* NOTIFICATION */}

          <button
            type="button"
            className="admin-notification-button"
            aria-label="Notifications"
          >

            <FiBell />

            <span>
              3
            </span>

          </button>


          {/* AVATAR */}

          <div className="admin-avatar">

            A

          </div>


          {/* ADMIN NAME */}

          <div className="admin-profile-name">

            <strong>
              Admin
            </strong>

            <small>
              Super Admin
            </small>

          </div>


          {/* DROPDOWN */}

          <button
            type="button"
            className="admin-profile-arrow"
            aria-label="Admin menu"
          >

            <FiChevronDown />

          </button>

        </div>

      </header>


      {/* =================================================
          PAGE LAYOUT
      ================================================= */}

      <div className="admin-layout-body">


        {/* =================================================
            SIDEBAR
        ================================================= */}

        <aside
          className={
            sidebarOpen
              ? "admin-sidebar open"
              : "admin-sidebar"
          }
        >


          {/* ===============================================
              SIDEBAR MENU
          =============================================== */}

          <nav className="admin-sidebar-nav">

            {menuItems.map(
              (item) => {

                const Icon =
                  item.icon;


                const isActive =
                  checkActiveMenu(
                    item
                  );


                return (

                  <button
                    type="button"
                    key={
                      item.label
                    }
                    className={
                      isActive
                        ? "admin-sidebar-item active"
                        : "admin-sidebar-item"
                    }
                    onClick={() =>
                      handleMenuClick(
                        item
                      )
                    }
                  >

                    <span className="admin-sidebar-icon">

                      <Icon />

                    </span>


                    <span className="admin-sidebar-label">

                      {
                        item.label
                      }

                    </span>

                  </button>

                );

              }
            )}

          </nav>


          {/* ===============================================
              LOCATION
          =============================================== */}

          <div className="admin-sidebar-location">


            {/* LOCATION ART */}

            <div className="admin-location-art">

              <span>
                ⛰️
              </span>

              <span>
                🛕
              </span>

            </div>


            {/* LOCATION TEXT */}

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


            <p className="admin-sidebar-message">

              Better Services

              <br />

              Happier Homes

            </p>

          </div>

        </aside>


        {/* =================================================
            MOBILE OVERLAY
        ================================================= */}

        {sidebarOpen && (

          <button
            type="button"
            className="admin-sidebar-overlay"
            onClick={
              closeSidebar
            }
            aria-label="Close sidebar"
          />

        )}


        {/* =================================================
            CURRENT PAGE CONTENT
        ================================================= */}

        <div className="admin-page-content">

          {children}

        </div>

      </div>

    </div>

  );

};


export default AdminSidebar;