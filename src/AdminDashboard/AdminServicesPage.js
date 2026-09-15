import React, { useMemo, useState } from "react";

import {
  FiGrid,
  FiTool,
  FiCheckCircle,
  FiSlash,
  FiSearch,
  FiPlus,
  FiEdit2,
  FiEye,
  FiMoreHorizontal,
  FiRefreshCw,
  FiDollarSign,
  FiClock,
  FiTag,
} from "react-icons/fi";

import AdminSidebar from "../AdminDashboard/AdminSidebar";

import "../Css/AdminServicesPage.css";


/* =====================================================
   CATEGORY DATA
===================================================== */

const categoryData = [
  {
    id: "CAT001",
    name: "Plumbing",
    icon: "🔧",
    services: 6,
    bookings: 124,
    status: "Active",
  },

  {
    id: "CAT002",
    name: "Home Cleaning",
    icon: "🧹",
    services: 5,
    bookings: 98,
    status: "Active",
  },

  {
    id: "CAT003",
    name: "Carpentry",
    icon: "🪚",
    services: 4,
    bookings: 72,
    status: "Active",
  },

  {
    id: "CAT004",
    name: "RO Service",
    icon: "💧",
    services: 3,
    bookings: 61,
    status: "Active",
  },

  {
    id: "CAT005",
    name: "Appliance Repair",
    icon: "🔌",
    services: 7,
    bookings: 84,
    status: "Active",
  },

  {
    id: "CAT006",
    name: "Tank Cleaning",
    icon: "🪣",
    services: 2,
    bookings: 43,
    status: "Active",
  },

  {
    id: "CAT007",
    name: "Bike Mechanic",
    icon: "🏍️",
    services: 4,
    bookings: 52,
    status: "Active",
  },

  {
    id: "CAT008",
    name: "Electrical",
    icon: "⚡",
    services: 5,
    bookings: 0,
    status: "Inactive",
  },
];


/* =====================================================
   SERVICE DATA
===================================================== */

const serviceData = [
  {
    id: "SER001",
    name: "Tap Leakage Repair",
    category: "Plumbing",
    price: 299,
    duration: "45 mins",
    providers: 7,
    bookings: 46,
    status: "Active",
  },

  {
    id: "SER002",
    name: "Pipe Leakage Repair",
    category: "Plumbing",
    price: 399,
    duration: "1 hour",
    providers: 6,
    bookings: 39,
    status: "Active",
  },

  {
    id: "SER003",
    name: "Bathroom Cleaning",
    category: "Home Cleaning",
    price: 499,
    duration: "1.5 hours",
    providers: 9,
    bookings: 51,
    status: "Active",
  },

  {
    id: "SER004",
    name: "Full Home Cleaning",
    category: "Home Cleaning",
    price: 1499,
    duration: "4 hours",
    providers: 5,
    bookings: 32,
    status: "Active",
  },

  {
    id: "SER005",
    name: "Door Repair",
    category: "Carpentry",
    price: 599,
    duration: "1.5 hours",
    providers: 4,
    bookings: 28,
    status: "Active",
  },

  {
    id: "SER006",
    name: "RO General Service",
    category: "RO Service",
    price: 499,
    duration: "1 hour",
    providers: 5,
    bookings: 41,
    status: "Active",
  },

  {
    id: "SER007",
    name: "Washing Machine Repair",
    category: "Appliance Repair",
    price: 699,
    duration: "1.5 hours",
    providers: 6,
    bookings: 33,
    status: "Active",
  },

  {
    id: "SER008",
    name: "Overhead Tank Cleaning",
    category: "Tank Cleaning",
    price: 899,
    duration: "2 hours",
    providers: 4,
    bookings: 29,
    status: "Active",
  },

  {
    id: "SER009",
    name: "Bike Breakdown Support",
    category: "Bike Mechanic",
    price: 499,
    duration: "1 hour",
    providers: 5,
    bookings: 22,
    status: "Active",
  },

  {
    id: "SER010",
    name: "Fan Installation",
    category: "Electrical",
    price: 349,
    duration: "45 mins",
    providers: 0,
    bookings: 0,
    status: "Inactive",
  },
];


const AdminServicesPage = () => {

  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [searchTerm, setSearchTerm] = useState("");

  const [categoryFilter, setCategoryFilter] =
    useState("All Categories");

  const [statusFilter, setStatusFilter] =
    useState("All Status");


  /* =====================================================
     STATS
  ===================================================== */

  const activeCategories =
    categoryData.filter(
      (category) =>
        category.status === "Active"
    ).length;


  const activeServices =
    serviceData.filter(
      (service) =>
        service.status === "Active"
    ).length;


  const inactiveServices =
    serviceData.filter(
      (service) =>
        service.status === "Inactive"
    ).length;


  /* =====================================================
     FILTER SERVICES
  ===================================================== */

  const filteredServices = useMemo(() => {

    const search =
      searchTerm.trim().toLowerCase();


    return serviceData.filter((service) => {

      const matchesSearch =
        !search ||
        service.id.toLowerCase().includes(search) ||
        service.name.toLowerCase().includes(search) ||
        service.category.toLowerCase().includes(search);


      const matchesCategory =
        categoryFilter === "All Categories" ||
        service.category === categoryFilter;


      const matchesStatus =
        statusFilter === "All Status" ||
        service.status === statusFilter;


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
     RESET FILTERS
  ===================================================== */

  const resetFilters = () => {

    setSearchTerm("");

    setCategoryFilter("All Categories");

    setStatusFilter("All Status");

  };


  const getStatusClass = (status) => {

    return status
      .toLowerCase()
      .replace(/\s+/g, "-");

  };


  return (

    <AdminSidebar
      sidebarOpen={sidebarOpen}
      setSidebarOpen={setSidebarOpen}
      searchTerm={searchTerm}
      setSearchTerm={setSearchTerm}
      searchPlaceholder="Search services or categories..."
    >

      <main className="service-page">


        {/* =================================================
            HEADER
        ================================================= */}

        <section className="service-page-header">

          <div>

            <p className="service-breadcrumb">
              Admin / Services & Categories
            </p>

            <h1>
              Services & Categories
            </h1>

            <p className="service-header-description">
              Manage service categories, pricing,
              availability and individual services.
            </p>

          </div>


          <div className="service-header-actions">

            <button
              type="button"
              className="service-category-add-btn"
            >

              <FiGrid />

              Add Category

            </button>


            <button
              type="button"
              className="service-add-btn"
            >

              <FiPlus />

              Add Service

            </button>

          </div>

        </section>


        {/* =================================================
            STATS
        ================================================= */}

        <section className="service-stats">

          <article className="service-stat-card">

            <div className="service-stat-icon blue">

              <FiGrid />

            </div>

            <div>

              <span>
                Categories
              </span>

              <strong>
                {categoryData.length}
              </strong>

              <small>
                {activeCategories} active categories
              </small>

            </div>

          </article>


          <article className="service-stat-card">

            <div className="service-stat-icon purple">

              <FiTool />

            </div>

            <div>

              <span>
                Total Services
              </span>

              <strong>
                {serviceData.length}
              </strong>

              <small>
                Available in catalogue
              </small>

            </div>

          </article>


          <article className="service-stat-card">

            <div className="service-stat-icon green">

              <FiCheckCircle />

            </div>

            <div>

              <span>
                Active Services
              </span>

              <strong>
                {activeServices}
              </strong>

              <small>
                Available for booking
              </small>

            </div>

          </article>


          <article className="service-stat-card">

            <div className="service-stat-icon red">

              <FiSlash />

            </div>

            <div>

              <span>
                Inactive Services
              </span>

              <strong>
                {inactiveServices}
              </strong>

              <small>
                Hidden from customers
              </small>

            </div>

          </article>

        </section>


        {/* =================================================
            CATEGORY SECTION
        ================================================= */}

        <section className="service-category-section">

          <div className="service-section-heading">

            <div>

              <h2>
                Service Categories
              </h2>

              <p>
                Manage the main service groups shown to customers.
              </p>

            </div>


            <button type="button">

              View All

            </button>

          </div>


          <div className="service-category-grid">

            {categoryData.map((category) => (

              <article
                className="service-category-card"
                key={category.id}
              >

                <div className="service-category-top">

                  <div className="service-category-icon">

                    {category.icon}

                  </div>


                  <button
                    type="button"
                    className="service-category-more"
                  >

                    <FiMoreHorizontal />

                  </button>

                </div>


                <h3>
                  {category.name}
                </h3>


                <span className="service-category-id">

                  {category.id}

                </span>


                <div className="service-category-metrics">

                  <div>

                    <strong>
                      {category.services}
                    </strong>

                    <span>
                      Services
                    </span>

                  </div>


                  <div>

                    <strong>
                      {category.bookings}
                    </strong>

                    <span>
                      Bookings
                    </span>

                  </div>

                </div>


                <div className="service-category-footer">

                  <span
                    className={`service-category-status ${getStatusClass(
                      category.status
                    )}`}
                  >

                    <i />

                    {category.status}

                  </span>


                  <button
                    type="button"
                    className="service-category-edit"
                  >

                    <FiEdit2 />

                    Edit

                  </button>

                </div>

              </article>

            ))}

          </div>

        </section>


        {/* =================================================
            SERVICE CATALOGUE
        ================================================= */}

        <section className="service-catalogue-section">


          <div className="service-catalogue-heading">

            <div>

              <h2>
                Service Catalogue
              </h2>

              <p>
                {filteredServices.length} services found
              </p>

            </div>

          </div>


          {/* FILTERS */}

          <div className="service-filter-bar">


            <div className="service-search">

              <FiSearch />

              <input
                type="text"
                placeholder="Search service name, ID or category..."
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

              {categoryData.map((category) => (

                <option
                  key={category.id}
                  value={category.name}
                >
                  {category.name}
                </option>

              ))}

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
              className="service-reset-button"
              onClick={resetFilters}
            >

              <FiRefreshCw />

              Reset

            </button>

          </div>


          {/* TABLE */}

          <div className="service-table-wrapper">

            <table className="service-table">

              <thead>

                <tr>

                  <th>
                    Service
                  </th>

                  <th>
                    Category
                  </th>

                  <th>
                    Price
                  </th>

                  <th>
                    Duration
                  </th>

                  <th>
                    Providers
                  </th>

                  <th>
                    Bookings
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

                  filteredServices.map((service) => (

                    <tr key={service.id}>


                      <td>

                        <div className="service-name-cell">

                          <div className="service-small-icon">

                            <FiTool />

                          </div>


                          <div>

                            <strong>
                              {service.name}
                            </strong>

                            <span>
                              {service.id}
                            </span>

                          </div>

                        </div>

                      </td>


                      <td>

                        <span className="service-category-pill">

                          <FiTag />

                          {service.category}

                        </span>

                      </td>


                      <td>

                        <div className="service-price">

                          <FiDollarSign />

                          <strong>
                            ₹{service.price}
                          </strong>

                        </div>

                      </td>


                      <td>

                        <div className="service-duration">

                          <FiClock />

                          {service.duration}

                        </div>

                      </td>


                      <td>

                        <strong className="service-provider-count">

                          {service.providers}

                        </strong>

                      </td>


                      <td>

                        <strong className="service-booking-count">

                          {service.bookings}

                        </strong>

                      </td>


                      <td>

                        <span
                          className={`service-table-status ${getStatusClass(
                            service.status
                          )}`}
                        >

                          <i />

                          {service.status}

                        </span>

                      </td>


                      <td>

                        <div className="service-actions">

                          <button
                            type="button"
                            className="service-view-button"
                          >

                            <FiEye />

                          </button>


                          <button
                            type="button"
                            className="service-edit-button"
                          >

                            <FiEdit2 />

                          </button>


                          <button
                            type="button"
                            className="service-more-button"
                          >

                            <FiMoreHorizontal />

                          </button>

                        </div>

                      </td>

                    </tr>

                  ))

                ) : (

                  <tr>

                    <td
                      colSpan="8"
                      className="service-empty-cell"
                    >

                      <div className="service-empty-state">

                        <FiSearch />

                        <h3>
                          No services found
                        </h3>

                        <p>
                          Try changing your search or filters.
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


export default AdminServicesPage;