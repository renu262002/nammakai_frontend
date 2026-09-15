import React, { useMemo, useState } from "react";

import {
  FiSearch,
  FiCalendar,
  FiMapPin,
  FiPhone,
  FiEye,
  FiMoreHorizontal,
  FiPlus,
  FiUser,
  FiClock,
  FiCheckCircle,
  FiActivity,
  FiAlertCircle,
  FiRefreshCw,
} from "react-icons/fi";

import AdminSidebar from "../AdminDashboard/AdminSidebar";

import "../Css/AdminBookingPage.css";


/* =====================================================
   BOOKING DATA
===================================================== */

const bookings = [
  {
    id: "NK-1025",
    customer: "Ramesh Kumar",
    phone: "+91 98765 43210",
    initials: "RK",
    service: "Plumbing",
    problem: "Tap Leakage",
    date: "15 Sep 2026",
    dateValue: "2026-09-15",
    time: "10:30 AM",
    location: "Tenkasi",
    provider: "Not Assigned",
    status: "New",
    amount: "₹450",
  },

  {
    id: "NK-1024",
    customer: "Priya S",
    phone: "+91 87654 32109",
    initials: "PS",
    service: "Home Cleaning",
    problem: "Full Home Cleaning",
    date: "15 Sep 2026",
    dateValue: "2026-09-15",
    time: "11:00 AM",
    location: "Courtallam",
    provider: "Karthik M",
    status: "Assigned",
    amount: "₹1,200",
  },

  {
    id: "NK-1023",
    customer: "Arun M",
    phone: "+91 76543 21098",
    initials: "AM",
    service: "RO Service",
    problem: "General Service",
    date: "15 Sep 2026",
    dateValue: "2026-09-15",
    time: "12:15 PM",
    location: "Tenkasi",
    provider: "Manoj R",
    status: "In Progress",
    amount: "₹650",
  },

  {
    id: "NK-1022",
    customer: "Lakshmi T",
    phone: "+91 65432 10987",
    initials: "LT",
    service: "Carpentry",
    problem: "Door Repair",
    date: "14 Sep 2026",
    dateValue: "2026-09-14",
    time: "09:20 AM",
    location: "Shencottai",
    provider: "Suresh P",
    status: "Completed",
    amount: "₹850",
  },

  {
    id: "NK-1021",
    customer: "Senthil P",
    phone: "+91 54321 09876",
    initials: "SP",
    service: "Tank Cleaning",
    problem: "Overhead Tank Cleaning",
    date: "14 Sep 2026",
    dateValue: "2026-09-14",
    time: "05:45 PM",
    location: "Tenkasi",
    provider: "Not Assigned",
    status: "Awaiting",
    amount: "₹900",
  },

  {
    id: "NK-1020",
    customer: "Divya R",
    phone: "+91 43210 98765",
    initials: "DR",
    service: "Bike Mechanic",
    problem: "Bike Not Starting",
    date: "14 Sep 2026",
    dateValue: "2026-09-14",
    time: "03:10 PM",
    location: "Tenkasi",
    provider: "Vignesh K",
    status: "On the Way",
    amount: "₹500",
  },

  {
    id: "NK-1019",
    customer: "Karthik V",
    phone: "+91 32109 87654",
    initials: "KV",
    service: "Appliance Repair",
    problem: "Washing Machine",
    date: "13 Sep 2026",
    dateValue: "2026-09-13",
    time: "11:30 AM",
    location: "Pavoorchatram",
    provider: "Ramesh D",
    status: "In Progress",
    amount: "₹750",
  },

  {
    id: "NK-1018",
    customer: "Meena S",
    phone: "+91 21098 76543",
    initials: "MS",
    service: "Home Cleaning",
    problem: "Bathroom Cleaning",
    date: "13 Sep 2026",
    dateValue: "2026-09-13",
    time: "09:00 AM",
    location: "Tenkasi",
    provider: "Not Assigned",
    status: "Cancelled",
    amount: "₹600",
  },
];


const statusTabs = [
  "All",
  "New",
  "Awaiting",
  "Assigned",
  "On the Way",
  "In Progress",
  "Completed",
  "Cancelled",
];


const AdminBookingPage = () => {

  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [searchTerm, setSearchTerm] = useState("");

  const [statusFilter, setStatusFilter] = useState("All");

  const [serviceFilter, setServiceFilter] = useState("All");

  const [dateFilter, setDateFilter] = useState("");


  /* =====================================================
     FILTER BOOKINGS
  ===================================================== */

  const filteredBookings = useMemo(() => {

    const search = searchTerm.trim().toLowerCase();


    return bookings.filter((booking) => {

      const matchesSearch =
        !search ||
        booking.id.toLowerCase().includes(search) ||
        booking.customer.toLowerCase().includes(search) ||
        booking.phone.toLowerCase().includes(search) ||
        booking.service.toLowerCase().includes(search) ||
        booking.location.toLowerCase().includes(search);


      const matchesStatus =
        statusFilter === "All" ||
        booking.status === statusFilter;


      const matchesService =
        serviceFilter === "All" ||
        booking.service === serviceFilter;


      const matchesDate =
        !dateFilter ||
        booking.dateValue === dateFilter;


      return (
        matchesSearch &&
        matchesStatus &&
        matchesService &&
        matchesDate
      );

    });

  }, [
    searchTerm,
    statusFilter,
    serviceFilter,
    dateFilter,
  ]);


  /* =====================================================
     COUNTS
  ===================================================== */

  const countStatus = (status) => {

    if (status === "All") {
      return bookings.length;
    }

    return bookings.filter(
      (booking) => booking.status === status
    ).length;

  };


  /* =====================================================
     STATUS CLASS
  ===================================================== */

  const statusClass = (status) => {

    return status
      .toLowerCase()
      .replace(/\s+/g, "-");

  };


  /* =====================================================
     CLEAR FILTERS
  ===================================================== */

  const clearFilters = () => {

    setSearchTerm("");

    setStatusFilter("All");

    setServiceFilter("All");

    setDateFilter("");

  };


  return (

    <AdminSidebar
      sidebarOpen={sidebarOpen}
      setSidebarOpen={setSidebarOpen}
      searchTerm={searchTerm}
      setSearchTerm={setSearchTerm}
      searchPlaceholder="Search bookings..."
    >

      <main className="booking-v2-page">


        {/* =================================================
            PAGE HEADER
        ================================================= */}

        <section className="booking-v2-header">

          <div>

            <p className="booking-v2-breadcrumb">
              Admin / Bookings
            </p>

            <h1>
              Booking Control Center
            </h1>

            <p>
              Track and manage every service booking
              from one place.
            </p>

          </div>


          <button
            type="button"
            className="booking-v2-create"
          >

            <FiPlus />

            Create Booking

          </button>

        </section>


        {/* =================================================
            SUMMARY CARDS
        ================================================= */}

        <section className="booking-v2-stats">


          <article className="booking-v2-stat">

            <div className="booking-v2-stat-icon blue">

              <FiCalendar />

            </div>

            <div>

              <span>
                Total Bookings
              </span>

              <strong>
                {bookings.length}
              </strong>

            </div>

          </article>


          <article className="booking-v2-stat">

            <div className="booking-v2-stat-icon orange">

              <FiAlertCircle />

            </div>

            <div>

              <span>
                Awaiting
              </span>

              <strong>
                {countStatus("Awaiting")}
              </strong>

            </div>

          </article>


          <article className="booking-v2-stat">

            <div className="booking-v2-stat-icon purple">

              <FiActivity />

            </div>

            <div>

              <span>
                Active Jobs
              </span>

              <strong>
                {
                  countStatus("Assigned") +
                  countStatus("On the Way") +
                  countStatus("In Progress")
                }
              </strong>

            </div>

          </article>


          <article className="booking-v2-stat">

            <div className="booking-v2-stat-icon green">

              <FiCheckCircle />

            </div>

            <div>

              <span>
                Completed
              </span>

              <strong>
                {countStatus("Completed")}
              </strong>

            </div>

          </article>

        </section>


        {/* =================================================
            STATUS BAR
        ================================================= */}

        <section className="booking-v2-tabs">

          {statusTabs.map((status) => (

            <button
              type="button"
              key={status}
              className={
                statusFilter === status
                  ? "active"
                  : ""
              }
              onClick={() =>
                setStatusFilter(status)
              }
            >

              {status}

              <span>
                {countStatus(status)}
              </span>

            </button>

          ))}

        </section>


        {/* =================================================
            FILTER TOOLBAR
        ================================================= */}

        <section className="booking-v2-filterbar">


          <div className="booking-v2-search">

            <FiSearch />

            <input
              type="text"
              placeholder="Search booking ID, customer, service..."
              value={searchTerm}
              onChange={(event) =>
                setSearchTerm(event.target.value)
              }
            />

          </div>


          <select
            value={serviceFilter}
            onChange={(event) =>
              setServiceFilter(event.target.value)
            }
          >

            <option value="All">
              All Services
            </option>

            <option value="Plumbing">
              Plumbing
            </option>

            <option value="Home Cleaning">
              Home Cleaning
            </option>

            <option value="RO Service">
              RO Service
            </option>

            <option value="Carpentry">
              Carpentry
            </option>

            <option value="Tank Cleaning">
              Tank Cleaning
            </option>

            <option value="Bike Mechanic">
              Bike Mechanic
            </option>

            <option value="Appliance Repair">
              Appliance Repair
            </option>

          </select>


          <div className="booking-v2-date">

            <FiCalendar />

            <input
              type="date"
              value={dateFilter}
              onChange={(event) =>
                setDateFilter(event.target.value)
              }
            />

          </div>


          <button
            type="button"
            className="booking-v2-reset"
            onClick={clearFilters}
          >

            <FiRefreshCw />

            Reset

          </button>

        </section>


        {/* =================================================
            BOOKING LIST HEADER
        ================================================= */}

        <section className="booking-v2-list-header">

          <div>

            <h3>
              Booking Queue
            </h3>

            <p>
              {filteredBookings.length} bookings found
            </p>

          </div>


          <span>
            Latest first
          </span>

        </section>


        {/* =================================================
            COLUMN HEADER
        ================================================= */}

        <div className="booking-v2-column-head">

          <span>Customer</span>

          <span>Service</span>

          <span>Schedule</span>

          <span>Provider</span>

          <span>Status</span>

          <span>Amount</span>

          <span>Action</span>

        </div>


        {/* =================================================
            BOOKING ROWS
        ================================================= */}

        <section className="booking-v2-list">

          {filteredBookings.length > 0 ? (

            filteredBookings.map((booking) => (

              <article
                className="booking-v2-row"
                key={booking.id}
              >


                {/* CUSTOMER */}

                <div className="booking-v2-customer">

                  <div className="booking-v2-avatar">

                    {booking.initials}

                  </div>


                  <div>

                    <strong>
                      {booking.customer}
                    </strong>

                    <span className="booking-v2-id">
                      {booking.id}
                    </span>

                    <small>

                      <FiPhone />

                      {booking.phone}

                    </small>

                  </div>

                </div>


                {/* SERVICE */}

                <div className="booking-v2-service">

                  <strong>
                    {booking.service}
                  </strong>

                  <span>
                    {booking.problem}
                  </span>

                </div>


                {/* SCHEDULE */}

                <div className="booking-v2-schedule">

                  <strong>

                    <FiCalendar />

                    {booking.date}

                  </strong>

                  <span>

                    <FiClock />

                    {booking.time}

                  </span>

                  <small>

                    <FiMapPin />

                    {booking.location}

                  </small>

                </div>


                {/* PROVIDER */}

                <div className="booking-v2-provider">

                  <FiUser />

                  <span
                    className={
                      booking.provider === "Not Assigned"
                        ? "not-assigned"
                        : ""
                    }
                  >

                    {booking.provider}

                  </span>

                </div>


                {/* STATUS */}

                <div>

                  <span
                    className={`booking-v2-status ${statusClass(
                      booking.status
                    )}`}
                  >

                    {booking.status}

                  </span>

                </div>


                {/* AMOUNT */}

                <div className="booking-v2-amount">

                  {booking.amount}

                </div>


                {/* ACTION */}

                <div className="booking-v2-actions">

                  <button
                    type="button"
                    className="booking-v2-view"
                  >

                    <FiEye />

                  </button>


                  <button
                    type="button"
                    className="booking-v2-more"
                  >

                    <FiMoreHorizontal />

                  </button>

                </div>

              </article>

            ))

          ) : (

            <div className="booking-v2-empty">

              <FiSearch />

              <h3>
                No bookings found
              </h3>

              <p>
                Try changing your search or filters.
              </p>

              <button
                type="button"
                onClick={clearFilters}
              >
                Clear Filters
              </button>

            </div>

          )}

        </section>

      </main>

    </AdminSidebar>

  );

};


export default AdminBookingPage;