import React, { useMemo, useState } from "react";

import {
  FiAlertCircle,
  FiCheckCircle,
  FiClock,
  FiAlertTriangle,
  FiSearch,
  FiRefreshCw,
  FiUser,
  FiTool,
  FiCalendar,
  FiMapPin,
  FiEye,
  FiMessageSquare,
  FiMoreHorizontal,
  FiFlag,
} from "react-icons/fi";

import AdminSidebar from "../AdminDashboard/AdminSidebar";

import "../Css/AdminComplaintsPage.css";


/* =====================================================
   COMPLAINT DATA
===================================================== */

const complaintData = [
  {
    id: "CMP1001",
    customer: "Ramesh Kumar",
    initials: "RK",
    bookingId: "NK-1025",
    provider: "Karthik M",
    service: "Plumbing",
    category: "Service Quality",
    subject: "Leakage started again",
    description:
      "The tap leakage was fixed yesterday but the issue started again this morning.",
    location: "Tenkasi",
    date: "15 Sep 2026",
    priority: "High",
    status: "Open",
  },

  {
    id: "CMP1002",
    customer: "Priya S",
    initials: "PS",
    bookingId: "NK-1024",
    provider: "Selvam K",
    service: "Home Cleaning",
    category: "Delay",
    subject: "Provider arrived late",
    description:
      "The service provider arrived almost one hour after the scheduled booking time.",
    location: "Courtallam",
    date: "15 Sep 2026",
    priority: "Medium",
    status: "In Review",
  },

  {
    id: "CMP1003",
    customer: "Arun M",
    initials: "AM",
    bookingId: "NK-1023",
    provider: "Manoj R",
    service: "RO Service",
    category: "Payment",
    subject: "Extra amount requested",
    description:
      "The provider requested an additional amount that was not shown in the booking.",
    location: "Tenkasi",
    date: "14 Sep 2026",
    priority: "High",
    status: "Escalated",
  },

  {
    id: "CMP1004",
    customer: "Lakshmi T",
    initials: "LT",
    bookingId: "NK-1022",
    provider: "Suresh P",
    service: "Carpentry",
    category: "Provider Behaviour",
    subject: "Communication issue",
    description:
      "The provider was not responding properly when I asked about the repair timeline.",
    location: "Shencottai",
    date: "14 Sep 2026",
    priority: "Medium",
    status: "Open",
  },

  {
    id: "CMP1005",
    customer: "Senthil P",
    initials: "SP",
    bookingId: "NK-1021",
    provider: "Muthu R",
    service: "Tank Cleaning",
    category: "Service Quality",
    subject: "Cleaning incomplete",
    description:
      "The tank was not cleaned completely and some dirt was still visible.",
    location: "Tenkasi",
    date: "13 Sep 2026",
    priority: "High",
    status: "In Review",
  },

  {
    id: "CMP1006",
    customer: "Divya R",
    initials: "DR",
    bookingId: "NK-1020",
    provider: "Vignesh K",
    service: "Bike Mechanic",
    category: "Delay",
    subject: "Roadside assistance delayed",
    description:
      "The mechanic took longer than expected to reach the location.",
    location: "Tenkasi",
    date: "12 Sep 2026",
    priority: "Low",
    status: "Resolved",
  },

  {
    id: "CMP1007",
    customer: "Meena S",
    initials: "MS",
    bookingId: "NK-1018",
    provider: "Saravanan M",
    service: "Car Mechanic",
    category: "Refund",
    subject: "Refund not received",
    description:
      "The booking was cancelled but I have not received the refund yet.",
    location: "Courtallam",
    date: "11 Sep 2026",
    priority: "High",
    status: "Escalated",
  },
];


const complaintStatuses = [
  "All",
  "Open",
  "In Review",
  "Escalated",
  "Resolved",
];


const categories = [
  "All Categories",
  "Service Quality",
  "Delay",
  "Payment",
  "Provider Behaviour",
  "Refund",
];


const priorities = [
  "All Priorities",
  "High",
  "Medium",
  "Low",
];


const AdminComplaintsPage = () => {

  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [searchTerm, setSearchTerm] = useState("");

  const [statusFilter, setStatusFilter] = useState("All");

  const [categoryFilter, setCategoryFilter] =
    useState("All Categories");

  const [priorityFilter, setPriorityFilter] =
    useState("All Priorities");


  /* =====================================================
     COUNTS
  ===================================================== */

  const openCount = complaintData.filter(
    (complaint) => complaint.status === "Open"
  ).length;


  const reviewCount = complaintData.filter(
    (complaint) => complaint.status === "In Review"
  ).length;


  const escalatedCount = complaintData.filter(
    (complaint) => complaint.status === "Escalated"
  ).length;


  const resolvedCount = complaintData.filter(
    (complaint) => complaint.status === "Resolved"
  ).length;


  /* =====================================================
     FILTER COMPLAINTS
  ===================================================== */

  const filteredComplaints = useMemo(() => {

    const search =
      searchTerm.trim().toLowerCase();


    return complaintData.filter((complaint) => {

      const matchesSearch =
        !search ||
        complaint.id.toLowerCase().includes(search) ||
        complaint.customer.toLowerCase().includes(search) ||
        complaint.bookingId.toLowerCase().includes(search) ||
        complaint.provider.toLowerCase().includes(search) ||
        complaint.service.toLowerCase().includes(search) ||
        complaint.subject.toLowerCase().includes(search);


      const matchesStatus =
        statusFilter === "All" ||
        complaint.status === statusFilter;


      const matchesCategory =
        categoryFilter === "All Categories" ||
        complaint.category === categoryFilter;


      const matchesPriority =
        priorityFilter === "All Priorities" ||
        complaint.priority === priorityFilter;


      return (
        matchesSearch &&
        matchesStatus &&
        matchesCategory &&
        matchesPriority
      );

    });

  }, [
    searchTerm,
    statusFilter,
    categoryFilter,
    priorityFilter,
  ]);


  /* =====================================================
     RESET FILTERS
  ===================================================== */

  const resetFilters = () => {

    setSearchTerm("");

    setStatusFilter("All");

    setCategoryFilter("All Categories");

    setPriorityFilter("All Priorities");

  };


  /* =====================================================
     CLASS HELPERS
  ===================================================== */

  const getClassName = (value) => {

    return value
      .toLowerCase()
      .replace(/\s+/g, "-");

  };


  const getStatusCount = (status) => {

    if (status === "All") {
      return complaintData.length;
    }

    return complaintData.filter(
      (complaint) =>
        complaint.status === status
    ).length;

  };


  return (

    <AdminSidebar
      sidebarOpen={sidebarOpen}
      setSidebarOpen={setSidebarOpen}
      searchTerm={searchTerm}
      setSearchTerm={setSearchTerm}
      searchPlaceholder="Search complaints, customers, bookings..."
    >

      <main className="complaints-page">


        {/* =================================================
            HEADER
        ================================================= */}

        <section className="complaints-page-header">

          <div>

            <p className="complaints-breadcrumb">
              Admin / Complaints
            </p>


            <h1>
              Complaint Management
            </h1>


            <p className="complaints-header-description">
              Track customer issues, investigate cases
              and resolve complaints quickly.
            </p>

          </div>


          <button
            type="button"
            className="complaints-escalated-button"
            onClick={() =>
              setStatusFilter("Escalated")
            }
          >

            <FiFlag />

            View Escalated

          </button>

        </section>


        {/* =================================================
            SUMMARY CARDS
        ================================================= */}

        <section className="complaints-stats">


          <article className="complaints-stat-card">

            <div className="complaints-stat-icon blue">

              <FiAlertCircle />

            </div>

            <div>

              <span>
                Open Complaints
              </span>

              <strong>
                {openCount}
              </strong>

              <small>
                Awaiting action
              </small>

            </div>

          </article>


          <article className="complaints-stat-card">

            <div className="complaints-stat-icon orange">

              <FiClock />

            </div>

            <div>

              <span>
                In Review
              </span>

              <strong>
                {reviewCount}
              </strong>

              <small>
                Being investigated
              </small>

            </div>

          </article>


          <article className="complaints-stat-card">

            <div className="complaints-stat-icon red">

              <FiAlertTriangle />

            </div>

            <div>

              <span>
                Escalated
              </span>

              <strong>
                {escalatedCount}
              </strong>

              <small>
                Need immediate attention
              </small>

            </div>

          </article>


          <article className="complaints-stat-card">

            <div className="complaints-stat-icon green">

              <FiCheckCircle />

            </div>

            <div>

              <span>
                Resolved
              </span>

              <strong>
                {resolvedCount}
              </strong>

              <small>
                Successfully closed
              </small>

            </div>

          </article>

        </section>


        {/* =================================================
            STATUS TABS
        ================================================= */}

        <section className="complaints-tabs">

          {complaintStatuses.map((status) => (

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
                {getStatusCount(status)}
              </span>

            </button>

          ))}

        </section>


        {/* =================================================
            FILTER BAR
        ================================================= */}

        <section className="complaints-filter-bar">


          <div className="complaints-search">

            <FiSearch />

            <input
              type="text"
              placeholder="Search complaint ID, customer, booking..."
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

            {categories.map((category) => (

              <option
                key={category}
                value={category}
              >
                {category}
              </option>

            ))}

          </select>


          <select
            value={priorityFilter}
            onChange={(event) =>
              setPriorityFilter(
                event.target.value
              )
            }
          >

            {priorities.map((priority) => (

              <option
                key={priority}
                value={priority}
              >
                {priority}
              </option>

            ))}

          </select>


          <button
            type="button"
            className="complaints-reset-button"
            onClick={resetFilters}
          >

            <FiRefreshCw />

            Reset

          </button>

        </section>


        {/* =================================================
            LIST HEADING
        ================================================= */}

        <section className="complaints-list-heading">

          <div>

            <h2>
              Complaint Cases
            </h2>

            <p>
              {filteredComplaints.length} complaints found
            </p>

          </div>


          <span>
            Most recent first
          </span>

        </section>


        {/* =================================================
            COMPLAINT LIST
        ================================================= */}

        <section className="complaints-list">

          {filteredComplaints.length > 0 ? (

            filteredComplaints.map((complaint) => (

              <article
                className={`complaint-card priority-${getClassName(
                  complaint.priority
                )}`}
                key={complaint.id}
              >


                {/* =========================================
                    LEFT SIDE
                ========================================= */}

                <div className="complaint-customer">

                  <div className="complaint-avatar">

                    {complaint.initials}

                  </div>


                  <div>

                    <strong>
                      {complaint.customer}
                    </strong>

                    <span>
                      {complaint.id}
                    </span>


                    <small>

                      <FiCalendar />

                      {complaint.date}

                    </small>

                  </div>

                </div>


                {/* =========================================
                    MAIN CASE
                ========================================= */}

                <div className="complaint-content">

                  <div className="complaint-title-row">

                    <div>

                      <h3>
                        {complaint.subject}
                      </h3>

                      <span className="complaint-category">

                        {complaint.category}

                      </span>

                    </div>


                    <span
                      className={`complaint-priority ${getClassName(
                        complaint.priority
                      )}`}
                    >

                      {complaint.priority}

                    </span>

                  </div>


                  <p className="complaint-description">

                    {complaint.description}

                  </p>


                  <div className="complaint-meta">

                    <span>

                      <FiTool />

                      {complaint.service}

                    </span>


                    <span>

                      <FiUser />

                      {complaint.provider}

                    </span>


                    <span>

                      <FiMapPin />

                      {complaint.location}

                    </span>


                    <span className="complaint-booking-id">

                      {complaint.bookingId}

                    </span>

                  </div>

                </div>


                {/* =========================================
                    STATUS
                ========================================= */}

                <div className="complaint-status-area">

                  <span
                    className={`complaint-status ${getClassName(
                      complaint.status
                    )}`}
                  >

                    <i />

                    {complaint.status}

                  </span>

                </div>


                {/* =========================================
                    ACTIONS
                ========================================= */}

                <div className="complaint-actions">

                  <button
                    type="button"
                    className="complaint-view-button"
                    title="View complaint"
                  >

                    <FiEye />

                  </button>


                  <button
                    type="button"
                    className="complaint-message-button"
                    title="Contact customer"
                  >

                    <FiMessageSquare />

                  </button>


                  <button
                    type="button"
                    className="complaint-more-button"
                    title="More actions"
                  >

                    <FiMoreHorizontal />

                  </button>

                </div>

              </article>

            ))

          ) : (

            <div className="complaints-empty-state">

              <FiSearch />

              <h3>
                No complaints found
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

          )}

        </section>

      </main>

    </AdminSidebar>

  );

};


export default AdminComplaintsPage;