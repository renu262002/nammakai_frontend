import React, { useMemo, useState } from "react";

import {
  FiUsers,
  FiUserPlus,
  FiCheckCircle,
  FiSlash,
  FiSearch,
  FiMapPin,
  FiPhone,
  FiMail,
  FiEye,
  FiMoreHorizontal,
  FiRefreshCw,
} from "react-icons/fi";

import AdminSidebar from "../AdminDashboard/AdminSidebar";

import "../Css/AdminCustomerPage.css";


/* =====================================================
   CUSTOMER DATA
===================================================== */

const customerData = [
  {
    id: "CUS1001",
    name: "Ramesh Kumar",
    initials: "RK",
    phone: "+91 98765 43210",
    email: "ramesh@gmail.com",
    location: "Tenkasi",
    bookings: 8,
    spent: 4250,
    lastBooking: "15 Sep 2026",
    joined: "10 Jan 2026",
    status: "Active",
  },

  {
    id: "CUS1002",
    name: "Priya S",
    initials: "PS",
    phone: "+91 87654 32109",
    email: "priya@gmail.com",
    location: "Courtallam",
    bookings: 5,
    spent: 3100,
    lastBooking: "15 Sep 2026",
    joined: "22 Feb 2026",
    status: "Active",
  },

  {
    id: "CUS1003",
    name: "Arun M",
    initials: "AM",
    phone: "+91 76543 21098",
    email: "arun@gmail.com",
    location: "Tenkasi",
    bookings: 3,
    spent: 1850,
    lastBooking: "14 Sep 2026",
    joined: "11 Mar 2026",
    status: "Active",
  },

  {
    id: "CUS1004",
    name: "Lakshmi T",
    initials: "LT",
    phone: "+91 65432 10987",
    email: "lakshmi@gmail.com",
    location: "Shencottai",
    bookings: 11,
    spent: 7800,
    lastBooking: "14 Sep 2026",
    joined: "05 Dec 2025",
    status: "Active",
  },

  {
    id: "CUS1005",
    name: "Senthil P",
    initials: "SP",
    phone: "+91 54321 09876",
    email: "senthil@gmail.com",
    location: "Tenkasi",
    bookings: 2,
    spent: 1200,
    lastBooking: "10 Sep 2026",
    joined: "01 Sep 2026",
    status: "New",
  },

  {
    id: "CUS1006",
    name: "Divya R",
    initials: "DR",
    phone: "+91 43210 98765",
    email: "divya@gmail.com",
    location: "Pavoorchatram",
    bookings: 4,
    spent: 2600,
    lastBooking: "08 Sep 2026",
    joined: "18 May 2026",
    status: "Active",
  },

  {
    id: "CUS1007",
    name: "Karthik V",
    initials: "KV",
    phone: "+91 32109 87654",
    email: "karthik@gmail.com",
    location: "Tenkasi",
    bookings: 1,
    spent: 650,
    lastBooking: "02 Sep 2026",
    joined: "29 Aug 2026",
    status: "New",
  },

  {
    id: "CUS1008",
    name: "Meena S",
    initials: "MS",
    phone: "+91 21098 76543",
    email: "meena@gmail.com",
    location: "Courtallam",
    bookings: 6,
    spent: 3900,
    lastBooking: "21 Aug 2026",
    joined: "15 Feb 2026",
    status: "Blocked",
  },
];


const AdminCustomerPage = () => {

  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [searchTerm, setSearchTerm] = useState("");

  const [statusFilter, setStatusFilter] = useState("All");

  const [locationFilter, setLocationFilter] = useState("All");


  /* =====================================================
     CUSTOMER COUNTS
  ===================================================== */

  const activeCustomers =
    customerData.filter(
      (customer) =>
        customer.status === "Active"
    ).length;


  const newCustomers =
    customerData.filter(
      (customer) =>
        customer.status === "New"
    ).length;


  const blockedCustomers =
    customerData.filter(
      (customer) =>
        customer.status === "Blocked"
    ).length;


  /* =====================================================
     FILTER CUSTOMERS
  ===================================================== */

  const filteredCustomers = useMemo(() => {

    const search =
      searchTerm.trim().toLowerCase();


    return customerData.filter((customer) => {

      const matchesSearch =
        !search ||
        customer.id.toLowerCase().includes(search) ||
        customer.name.toLowerCase().includes(search) ||
        customer.phone.toLowerCase().includes(search) ||
        customer.email.toLowerCase().includes(search) ||
        customer.location.toLowerCase().includes(search);


      const matchesStatus =
        statusFilter === "All" ||
        customer.status === statusFilter;


      const matchesLocation =
        locationFilter === "All" ||
        customer.location === locationFilter;


      return (
        matchesSearch &&
        matchesStatus &&
        matchesLocation
      );

    });

  }, [
    searchTerm,
    statusFilter,
    locationFilter,
  ]);


  /* =====================================================
     RESET FILTERS
  ===================================================== */

  const resetFilters = () => {

    setSearchTerm("");

    setStatusFilter("All");

    setLocationFilter("All");

  };


  /* =====================================================
     STATUS CSS
  ===================================================== */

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
      searchPlaceholder="Search customers..."
    >

      <main className="customer-page">


        {/* =================================================
            PAGE HEADER
        ================================================= */}

        <section className="customer-page-header">

          <div>

            <p className="customer-breadcrumb">
              Admin / Customers
            </p>

            <h1>
              Customers
            </h1>

            <p className="customer-header-description">
              Manage customer accounts, activity and booking history.
            </p>

          </div>


          <button
            type="button"
            className="customer-add-button"
          >

            <FiUserPlus />

            Add Customer

          </button>

        </section>


        {/* =================================================
            STAT CARDS
        ================================================= */}

        <section className="customer-stats">

          <article className="customer-stat-card">

            <div className="customer-stat-icon blue">

              <FiUsers />

            </div>

            <div>

              <span>
                Total Customers
              </span>

              <strong>
                {customerData.length}
              </strong>

              <small>
                Registered users
              </small>

            </div>

          </article>


          <article className="customer-stat-card">

            <div className="customer-stat-icon green">

              <FiCheckCircle />

            </div>

            <div>

              <span>
                Active Customers
              </span>

              <strong>
                {activeCustomers}
              </strong>

              <small>
                Currently active
              </small>

            </div>

          </article>


          <article className="customer-stat-card">

            <div className="customer-stat-icon purple">

              <FiUserPlus />

            </div>

            <div>

              <span>
                New Customers
              </span>

              <strong>
                {newCustomers}
              </strong>

              <small>
                Recently joined
              </small>

            </div>

          </article>


          <article className="customer-stat-card">

            <div className="customer-stat-icon red">

              <FiSlash />

            </div>

            <div>

              <span>
                Blocked
              </span>

              <strong>
                {blockedCustomers}
              </strong>

              <small>
                Restricted accounts
              </small>

            </div>

          </article>

        </section>


        {/* =================================================
            FILTER TOOLBAR
        ================================================= */}

        <section className="customer-filter-card">


          <div className="customer-search">

            <FiSearch />

            <input
              type="text"
              placeholder="Search name, phone, email or customer ID..."
              value={searchTerm}
              onChange={(event) =>
                setSearchTerm(
                  event.target.value
                )
              }
            />

          </div>


          <select
            value={statusFilter}
            onChange={(event) =>
              setStatusFilter(
                event.target.value
              )
            }
          >

            <option value="All">
              All Status
            </option>

            <option value="Active">
              Active
            </option>

            <option value="New">
              New
            </option>

            <option value="Blocked">
              Blocked
            </option>

          </select>


          <select
            value={locationFilter}
            onChange={(event) =>
              setLocationFilter(
                event.target.value
              )
            }
          >

            <option value="All">
              All Locations
            </option>

            <option value="Tenkasi">
              Tenkasi
            </option>

            <option value="Courtallam">
              Courtallam
            </option>

            <option value="Shencottai">
              Shencottai
            </option>

            <option value="Pavoorchatram">
              Pavoorchatram
            </option>

          </select>


          <button
            type="button"
            className="customer-reset-button"
            onClick={resetFilters}
          >

            <FiRefreshCw />

            Reset

          </button>

        </section>


        {/* =================================================
            CUSTOMER TABLE CARD
        ================================================= */}

        <section className="customer-table-card">


          {/* TABLE HEADER */}

          <div className="customer-table-heading">

            <div>

              <h3>
                Customer Directory
              </h3>

              <p>
                {filteredCustomers.length} customers found
              </p>

            </div>


            <span>
              Latest customers
            </span>

          </div>


          {/* TABLE */}

          <div className="customer-table-wrapper">

            <table className="customer-table">

              <thead>

                <tr>

                  <th>
                    Customer
                  </th>

                  <th>
                    Contact
                  </th>

                  <th>
                    Location
                  </th>

                  <th>
                    Bookings
                  </th>

                  <th>
                    Total Spent
                  </th>

                  <th>
                    Last Booking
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

                {filteredCustomers.length > 0 ? (

                  filteredCustomers.map(
                    (customer) => (

                      <tr key={customer.id}>


                        {/* CUSTOMER */}

                        <td>

                          <div className="customer-profile">

                            <div className="customer-avatar">

                              {customer.initials}

                            </div>


                            <div>

                              <strong>
                                {customer.name}
                              </strong>

                              <span>
                                {customer.id}
                              </span>

                              <small>
                                Joined {customer.joined}
                              </small>

                            </div>

                          </div>

                        </td>


                        {/* CONTACT */}

                        <td>

                          <div className="customer-contact">

                            <span>

                              <FiPhone />

                              {customer.phone}

                            </span>

                            <span>

                              <FiMail />

                              {customer.email}

                            </span>

                          </div>

                        </td>


                        {/* LOCATION */}

                        <td>

                          <div className="customer-location">

                            <FiMapPin />

                            {customer.location}

                          </div>

                        </td>


                        {/* BOOKINGS */}

                        <td>

                          <div className="customer-booking-count">

                            <strong>
                              {customer.bookings}
                            </strong>

                            <span>
                              bookings
                            </span>

                          </div>

                        </td>


                        {/* TOTAL SPENT */}

                        <td>

                          <strong className="customer-spent">

                            ₹
                            {customer.spent.toLocaleString(
                              "en-IN"
                            )}

                          </strong>

                        </td>


                        {/* LAST BOOKING */}

                        <td>

                          <span className="customer-last-booking">

                            {customer.lastBooking}

                          </span>

                        </td>


                        {/* STATUS */}

                        <td>

                          <span
                            className={`customer-status ${getStatusClass(
                              customer.status
                            )}`}
                          >

                            {customer.status}

                          </span>

                        </td>


                        {/* ACTIONS */}

                        <td>

                          <div className="customer-actions">

                            <button
                              type="button"
                              className="customer-view-button"
                              aria-label={`View ${customer.name}`}
                            >

                              <FiEye />

                            </button>


                            <button
                              type="button"
                              className="customer-more-button"
                              aria-label={`More options for ${customer.name}`}
                            >

                              <FiMoreHorizontal />

                            </button>

                          </div>

                        </td>

                      </tr>

                    )
                  )

                ) : (

                  <tr>

                    <td
                      colSpan="8"
                      className="customer-empty-cell"
                    >

                      <div className="customer-empty-state">

                        <FiSearch />

                        <h3>
                          No customers found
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


export default AdminCustomerPage;