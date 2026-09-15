import React, { useMemo, useState } from "react";

import {
  FiDollarSign,
  FiPercent,
  FiTrendingUp,
  FiUsers,
  FiSearch,
  FiEdit2,
  FiMoreHorizontal,
  FiRefreshCw,
  FiSave,
  FiTag,
  FiCheckCircle,
  FiAlertCircle,
} from "react-icons/fi";

import AdminSidebar from "../AdminDashboard/AdminSidebar";

import "../Css/AdminPricingPage.css";


/* =====================================================
   CATEGORY COMMISSION RULES
===================================================== */

const categoryRules = [
  {
    id: "COM001",
    category: "Plumbing",
    icon: "🔧",
    commission: 15,
    minimumCharge: 299,
    services: 6,
  },

  {
    id: "COM002",
    category: "Home Cleaning",
    icon: "🧹",
    commission: 18,
    minimumCharge: 499,
    services: 5,
  },

  {
    id: "COM003",
    category: "Carpentry",
    icon: "🪚",
    commission: 15,
    minimumCharge: 399,
    services: 4,
  },

  {
    id: "COM004",
    category: "RO Service",
    icon: "💧",
    commission: 12,
    minimumCharge: 349,
    services: 3,
  },

  {
    id: "COM005",
    category: "Appliance Repair",
    icon: "🔌",
    commission: 16,
    minimumCharge: 499,
    services: 7,
  },

  {
    id: "COM006",
    category: "Tank Cleaning",
    icon: "🪣",
    commission: 14,
    minimumCharge: 699,
    services: 2,
  },
];


/* =====================================================
   SERVICE PRICING DATA
===================================================== */

const servicePricingData = [
  {
    id: "SER001",
    service: "Tap Leakage Repair",
    category: "Plumbing",
    basePrice: 299,
    commission: 15,
    status: "Active",
  },

  {
    id: "SER002",
    service: "Pipe Leakage Repair",
    category: "Plumbing",
    basePrice: 399,
    commission: 15,
    status: "Active",
  },

  {
    id: "SER003",
    service: "Bathroom Cleaning",
    category: "Home Cleaning",
    basePrice: 499,
    commission: 18,
    status: "Active",
  },

  {
    id: "SER004",
    service: "Full Home Cleaning",
    category: "Home Cleaning",
    basePrice: 1499,
    commission: 18,
    status: "Active",
  },

  {
    id: "SER005",
    service: "Door Repair",
    category: "Carpentry",
    basePrice: 599,
    commission: 15,
    status: "Active",
  },

  {
    id: "SER006",
    service: "RO General Service",
    category: "RO Service",
    basePrice: 499,
    commission: 12,
    status: "Active",
  },

  {
    id: "SER007",
    service: "Washing Machine Repair",
    category: "Appliance Repair",
    basePrice: 699,
    commission: 16,
    status: "Active",
  },

  {
    id: "SER008",
    service: "Tank Cleaning",
    category: "Tank Cleaning",
    basePrice: 899,
    commission: 14,
    status: "Active",
  },

  {
    id: "SER009",
    service: "Fan Installation",
    category: "Electrical",
    basePrice: 349,
    commission: 15,
    status: "Inactive",
  },
];


const AdminPricingPage = () => {

  /* =====================================================
     SIDEBAR
  ===================================================== */

  const [sidebarOpen, setSidebarOpen] =
    useState(false);


  /* =====================================================
     SEARCH / FILTERS
  ===================================================== */

  const [searchTerm, setSearchTerm] =
    useState("");

  const [categoryFilter, setCategoryFilter] =
    useState("All Categories");

  const [statusFilter, setStatusFilter] =
    useState("All Status");


  /* =====================================================
     GLOBAL SETTINGS
  ===================================================== */

  const [defaultCommission, setDefaultCommission] =
    useState(15);

  const [minimumBookingAmount, setMinimumBookingAmount] =
    useState(299);

  const [platformFee, setPlatformFee] =
    useState(20);


  /* =====================================================
     FILTER SERVICE PRICING
  ===================================================== */

  const filteredServices = useMemo(() => {

    const search =
      searchTerm
        .trim()
        .toLowerCase();


    return servicePricingData.filter((item) => {

      const matchesSearch =
        !search ||
        item.id
          .toLowerCase()
          .includes(search) ||
        item.service
          .toLowerCase()
          .includes(search) ||
        item.category
          .toLowerCase()
          .includes(search);


      const matchesCategory =
        categoryFilter === "All Categories" ||
        item.category === categoryFilter;


      const matchesStatus =
        statusFilter === "All Status" ||
        item.status === statusFilter;


      return (
        matchesSearch &&
        matchesCategory &&
        matchesStatus
      );

    });

  }, [
    searchTerm,
    categoryFilter,
    statusFilter,
  ]);


  /* =====================================================
     RESET
  ===================================================== */

  const resetFilters = () => {

    setSearchTerm("");

    setCategoryFilter("All Categories");

    setStatusFilter("All Status");

  };


  /* =====================================================
     MONEY
  ===================================================== */

  const formatCurrency = (value) => {

    return `₹${value.toLocaleString("en-IN")}`;

  };


  /* =====================================================
     PLATFORM COMMISSION
  ===================================================== */

  const getCommissionAmount = (
    price,
    commission
  ) => {

    return Math.round(
      (price * commission) / 100
    );

  };


  /* =====================================================
     PROVIDER EARNING
  ===================================================== */

  const getProviderEarning = (
    price,
    commission
  ) => {

    const commissionAmount =
      getCommissionAmount(
        price,
        commission
      );

    return price - commissionAmount;

  };


  return (

    <AdminSidebar
      sidebarOpen={sidebarOpen}
      setSidebarOpen={setSidebarOpen}
      searchTerm={searchTerm}
      setSearchTerm={setSearchTerm}
      searchPlaceholder="Search pricing, services..."
    >

      <main className="pricing-page">


        {/* =================================================
            HEADER
        ================================================= */}

        <section className="pricing-page-header">

          <div>

            <p className="pricing-breadcrumb">
              Admin / Pricing & Commission
            </p>


            <h1>
              Pricing & Commission
            </h1>


            <p className="pricing-header-description">
              Manage service prices, provider earnings
              and NammaKai commission rates.
            </p>

          </div>


          <button
            type="button"
            className="pricing-save-button"
          >

            <FiSave />

            Save Changes

          </button>

        </section>


        {/* =================================================
            SUMMARY CARDS
        ================================================= */}

        <section className="pricing-stats">


          <article className="pricing-stat-card">

            <div className="pricing-stat-icon blue">

              <FiDollarSign />

            </div>


            <div>

              <span>
                Avg. Service Price
              </span>

              <strong>
                ₹624
              </strong>

              <small>
                Across active services
              </small>

            </div>

          </article>


          <article className="pricing-stat-card">

            <div className="pricing-stat-icon purple">

              <FiPercent />

            </div>


            <div>

              <span>
                Avg. Commission
              </span>

              <strong>
                15%
              </strong>

              <small>
                Platform commission
              </small>

            </div>

          </article>


          <article className="pricing-stat-card">

            <div className="pricing-stat-icon green">

              <FiTrendingUp />

            </div>


            <div>

              <span>
                Commission Revenue
              </span>

              <strong>
                ₹28,450
              </strong>

              <small>
                This month
              </small>

            </div>

          </article>


          <article className="pricing-stat-card">

            <div className="pricing-stat-icon orange">

              <FiUsers />

            </div>


            <div>

              <span>
                Provider Payout
              </span>

              <strong>
                ₹1.42L
              </strong>

              <small>
                This month
              </small>

            </div>

          </article>

        </section>


        {/* =================================================
            GLOBAL PRICING SETTINGS
        ================================================= */}

        <section className="pricing-settings-panel">

          <div className="pricing-section-heading">

            <div>

              <h2>
                Global Pricing Settings
              </h2>

              <p>
                Default rules applied when a service
                does not have custom pricing.
              </p>

            </div>


            <span className="pricing-settings-badge">

              <FiCheckCircle />

              Active

            </span>

          </div>


          <div className="pricing-settings-grid">


            {/* DEFAULT COMMISSION */}

            <div className="pricing-setting-field">

              <div className="pricing-setting-icon purple">

                <FiPercent />

              </div>


              <div className="pricing-setting-content">

                <label>
                  Default Commission
                </label>

                <p>
                  Commission charged on provider earnings.
                </p>


                <div className="pricing-input-wrapper">

                  <input
                    type="number"
                    min="0"
                    max="100"
                    value={defaultCommission}
                    onChange={(event) =>
                      setDefaultCommission(
                        event.target.value
                      )
                    }
                  />

                  <span>
                    %
                  </span>

                </div>

              </div>

            </div>


            {/* MINIMUM BOOKING */}

            <div className="pricing-setting-field">

              <div className="pricing-setting-icon blue">

                <FiDollarSign />

              </div>


              <div className="pricing-setting-content">

                <label>
                  Minimum Booking Amount
                </label>

                <p>
                  Lowest service booking value allowed.
                </p>


                <div className="pricing-input-wrapper">

                  <span className="pricing-prefix">
                    ₹
                  </span>

                  <input
                    type="number"
                    min="0"
                    value={minimumBookingAmount}
                    onChange={(event) =>
                      setMinimumBookingAmount(
                        event.target.value
                      )
                    }
                  />

                </div>

              </div>

            </div>


            {/* PLATFORM FEE */}

            <div className="pricing-setting-field">

              <div className="pricing-setting-icon green">

                <FiTag />

              </div>


              <div className="pricing-setting-content">

                <label>
                  Platform Fee
                </label>

                <p>
                  Additional booking platform charge.
                </p>


                <div className="pricing-input-wrapper">

                  <span className="pricing-prefix">
                    ₹
                  </span>

                  <input
                    type="number"
                    min="0"
                    value={platformFee}
                    onChange={(event) =>
                      setPlatformFee(
                        event.target.value
                      )
                    }
                  />

                </div>

              </div>

            </div>

          </div>

        </section>


        {/* =================================================
            CATEGORY COMMISSION
        ================================================= */}

        <section className="pricing-category-section">


          <div className="pricing-section-heading">

            <div>

              <h2>
                Category Commission Rules
              </h2>

              <p>
                Set different commission percentages
                for each service category.
              </p>

            </div>

          </div>


          <div className="pricing-category-grid">

            {categoryRules.map((category) => (

              <article
                className="pricing-category-card"
                key={category.id}
              >

                <div className="pricing-category-top">

                  <div className="pricing-category-icon">

                    {category.icon}

                  </div>


                  <button
                    type="button"
                    className="pricing-more-button"
                  >

                    <FiMoreHorizontal />

                  </button>

                </div>


                <h3>
                  {category.category}
                </h3>


                <span className="pricing-category-id">
                  {category.id}
                </span>


                <div className="pricing-category-values">

                  <div>

                    <span>
                      Commission
                    </span>

                    <strong>
                      {category.commission}%
                    </strong>

                  </div>


                  <div>

                    <span>
                      Minimum Price
                    </span>

                    <strong>
                      ₹{category.minimumCharge}
                    </strong>

                  </div>

                </div>


                <div className="pricing-category-footer">

                  <span>

                    {category.services} Services

                  </span>


                  <button type="button">

                    <FiEdit2 />

                    Edit Rule

                  </button>

                </div>

              </article>

            ))}

          </div>

        </section>


        {/* =================================================
            SERVICE PRICING TABLE
        ================================================= */}

        <section className="pricing-table-card">


          <div className="pricing-table-heading">

            <div>

              <h2>
                Service Pricing
              </h2>

              <p>
                Manage individual service prices
                and commission rates.
              </p>

            </div>


            <span>
              {filteredServices.length} services
            </span>

          </div>


          {/* FILTER BAR */}

          <div className="pricing-filter-bar">


            <div className="pricing-search">

              <FiSearch />


              <input
                type="text"
                placeholder="Search service, ID or category..."
                value={searchTerm}
                onChange={(event) =>
                  setSearchTerm(
                    event.target.value
                  )
                }
              />

            </div>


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

              {categoryRules.map(
                (category) => (

                  <option
                    key={category.id}
                    value={category.category}
                  >

                    {category.category}

                  </option>

                )
              )}

              <option value="Electrical">
                Electrical
              </option>

            </select>


            <select
              value={statusFilter}
              onChange={(event) =>
                setStatusFilter(
                  event.target.value
                )
              }
            >

              <option>
                All Status
              </option>

              <option>
                Active
              </option>

              <option>
                Inactive
              </option>

            </select>


            <button
              type="button"
              className="pricing-reset-button"
              onClick={resetFilters}
            >

              <FiRefreshCw />

              Reset

            </button>

          </div>


          {/* TABLE */}

          <div className="pricing-table-wrapper">

            <table className="pricing-table">

              <thead>

                <tr>

                  <th>
                    Service
                  </th>

                  <th>
                    Category
                  </th>

                  <th>
                    Customer Price
                  </th>

                  <th>
                    Commission
                  </th>

                  <th>
                    NammaKai Earns
                  </th>

                  <th>
                    Provider Earns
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

                {filteredServices.length > 0 ? (

                  filteredServices.map((service) => {

                    const commissionAmount =
                      getCommissionAmount(
                        service.basePrice,
                        service.commission
                      );


                    const providerEarning =
                      getProviderEarning(
                        service.basePrice,
                        service.commission
                      );


                    return (

                      <tr key={service.id}>


                        {/* SERVICE */}

                        <td>

                          <div className="pricing-service-cell">

                            <div className="pricing-service-icon">

                              <FiDollarSign />

                            </div>


                            <div>

                              <strong>
                                {service.service}
                              </strong>

                              <span>
                                {service.id}
                              </span>

                            </div>

                          </div>

                        </td>


                        {/* CATEGORY */}

                        <td>

                          <span className="pricing-category-pill">

                            {service.category}

                          </span>

                        </td>


                        {/* CUSTOMER PRICE */}

                        <td>

                          <strong className="pricing-customer-price">

                            {formatCurrency(
                              service.basePrice
                            )}

                          </strong>

                        </td>


                        {/* COMMISSION */}

                        <td>

                          <span className="pricing-commission-pill">

                            {service.commission}%

                          </span>

                        </td>


                        {/* PLATFORM EARNING */}

                        <td>

                          <strong className="pricing-platform-income">

                            {formatCurrency(
                              commissionAmount
                            )}

                          </strong>

                        </td>


                        {/* PROVIDER EARNING */}

                        <td>

                          <strong className="pricing-provider-income">

                            {formatCurrency(
                              providerEarning
                            )}

                          </strong>

                        </td>


                        {/* STATUS */}

                        <td>

                          <span
                            className={
                              service.status === "Active"
                                ? "pricing-status active"
                                : "pricing-status inactive"
                            }
                          >

                            <i />

                            {service.status}

                          </span>

                        </td>


                        {/* ACTION */}

                        <td>

                          <div className="pricing-actions">

                            <button
                              type="button"
                              className="pricing-edit-button"
                            >

                              <FiEdit2 />

                            </button>


                            <button
                              type="button"
                              className="pricing-row-more"
                            >

                              <FiMoreHorizontal />

                            </button>

                          </div>

                        </td>

                      </tr>

                    );

                  })

                ) : (

                  <tr>

                    <td
                      colSpan="8"
                      className="pricing-empty-cell"
                    >

                      <div className="pricing-empty-state">

                        <FiAlertCircle />

                        <h3>
                          No pricing records found
                        </h3>

                        <p>
                          Try changing your search
                          or filters.
                        </p>

                        <button
                          type="button"
                          onClick={resetFilters}
                        >
                          Clear Filters
                        </button>

                      </div>

                    </td>

                  </tr>

                )}

              </tbody>

            </table>

          </div>

        </section>

      </main>

    </AdminSidebar>

  );

};


export default AdminPricingPage;