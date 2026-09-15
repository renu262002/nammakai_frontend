import React, { useMemo, useState } from "react";

import {
  FiUsers,
  FiUserCheck,
  FiClock,
  FiAlertCircle,
  FiSearch,
  FiMapPin,
  FiPhone,
  FiStar,
  FiBriefcase,
  FiDollarSign,
  FiEye,
  FiMoreHorizontal,
  FiRefreshCw,
  FiPlus,
  FiCheckCircle,
} from "react-icons/fi";

import AdminSidebar from "../AdminDashboard/AdminSidebar";

import "../Css/AdminServiceProviderPage.css";


/* =====================================================
   PROVIDER DATA
===================================================== */

const providerData = [
  {
    id: "PRO1001",
    name: "Karthik M",
    initials: "KM",
    phone: "+91 98765 43210",
    service: "Plumbing",
    location: "Tenkasi",
    experience: "6 Years",
    rating: 4.8,
    reviews: 126,
    jobs: 182,
    earnings: 68450,
    status: "Available",
    verified: true,
    joined: "12 Jan 2026",
  },

  {
    id: "PRO1002",
    name: "Manoj R",
    initials: "MR",
    phone: "+91 87654 32109",
    service: "RO Service",
    location: "Tenkasi",
    experience: "4 Years",
    rating: 4.6,
    reviews: 87,
    jobs: 121,
    earnings: 47200,
    status: "Busy",
    verified: true,
    joined: "18 Feb 2026",
  },

  {
    id: "PRO1003",
    name: "Suresh P",
    initials: "SP",
    phone: "+91 76543 21098",
    service: "Carpentry",
    location: "Shencottai",
    experience: "8 Years",
    rating: 4.9,
    reviews: 164,
    jobs: 215,
    earnings: 89500,
    status: "Available",
    verified: true,
    joined: "05 Dec 2025",
  },

  {
    id: "PRO1004",
    name: "Vignesh K",
    initials: "VK",
    phone: "+91 65432 10987",
    service: "Bike Mechanic",
    location: "Courtallam",
    experience: "5 Years",
    rating: 4.5,
    reviews: 65,
    jobs: 98,
    earnings: 39200,
    status: "Busy",
    verified: true,
    joined: "22 Mar 2026",
  },

  {
    id: "PRO1005",
    name: "Ramesh D",
    initials: "RD",
    phone: "+91 54321 09876",
    service: "Appliance Repair",
    location: "Pavoorchatram",
    experience: "3 Years",
    rating: 4.4,
    reviews: 53,
    jobs: 74,
    earnings: 28600,
    status: "Offline",
    verified: true,
    joined: "14 Apr 2026",
  },

  {
    id: "PRO1006",
    name: "Saravanan M",
    initials: "SM",
    phone: "+91 43210 98765",
    service: "Car Mechanic",
    location: "Tenkasi",
    experience: "7 Years",
    rating: 4.7,
    reviews: 110,
    jobs: 156,
    earnings: 62100,
    status: "Available",
    verified: true,
    joined: "25 Jan 2026",
  },

  {
    id: "PRO1007",
    name: "Muthu R",
    initials: "MR",
    phone: "+91 32109 87654",
    service: "Plumbing",
    location: "Shencottai",
    experience: "2 Years",
    rating: 0,
    reviews: 0,
    jobs: 0,
    earnings: 0,
    status: "Pending",
    verified: false,
    joined: "14 Sep 2026",
  },

  {
    id: "PRO1008",
    name: "Selvam K",
    initials: "SK",
    phone: "+91 21098 76543",
    service: "Home Cleaning",
    location: "Tenkasi",
    experience: "3 Years",
    rating: 0,
    reviews: 0,
    jobs: 0,
    earnings: 0,
    status: "Pending",
    verified: false,
    joined: "15 Sep 2026",
  },
];


const services = [
  "All Services",
  "Plumbing",
  "RO Service",
  "Carpentry",
  "Bike Mechanic",
  "Car Mechanic",
  "Appliance Repair",
  "Home Cleaning",
];


const locations = [
  "All Locations",
  "Tenkasi",
  "Courtallam",
  "Shencottai",
  "Pavoorchatram",
];


const AdminServiceProviderPage = () => {

  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [searchTerm, setSearchTerm] = useState("");

  const [statusFilter, setStatusFilter] = useState("All");

  const [serviceFilter, setServiceFilter] =
    useState("All Services");

  const [locationFilter, setLocationFilter] =
    useState("All Locations");


  /* =====================================================
     COUNTS
  ===================================================== */

  const availableCount =
    providerData.filter(
      (provider) =>
        provider.status === "Available"
    ).length;


  const busyCount =
    providerData.filter(
      (provider) =>
        provider.status === "Busy"
    ).length;


  const pendingCount =
    providerData.filter(
      (provider) =>
        provider.status === "Pending"
    ).length;


  /* =====================================================
     FILTER PROVIDERS
  ===================================================== */

  const filteredProviders = useMemo(() => {

    const search =
      searchTerm.trim().toLowerCase();


    return providerData.filter((provider) => {

      const matchesSearch =
        !search ||
        provider.id.toLowerCase().includes(search) ||
        provider.name.toLowerCase().includes(search) ||
        provider.phone.toLowerCase().includes(search) ||
        provider.service.toLowerCase().includes(search) ||
        provider.location.toLowerCase().includes(search);


      const matchesStatus =
        statusFilter === "All" ||
        provider.status === statusFilter;


      const matchesService =
        serviceFilter === "All Services" ||
        provider.service === serviceFilter;


      const matchesLocation =
        locationFilter === "All Locations" ||
        provider.location === locationFilter;


      return (
        matchesSearch &&
        matchesStatus &&
        matchesService &&
        matchesLocation
      );

    });

  }, [
    searchTerm,
    statusFilter,
    serviceFilter,
    locationFilter,
  ]);


  /* =====================================================
     RESET FILTERS
  ===================================================== */

  const resetFilters = () => {

    setSearchTerm("");

    setStatusFilter("All");

    setServiceFilter("All Services");

    setLocationFilter("All Locations");

  };


  /* =====================================================
     STATUS CLASS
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
      searchPlaceholder="Search service providers..."
    >

      <main className="provider-page">


        {/* =================================================
            HEADER
        ================================================= */}

        <section className="provider-page-header">

          <div>

            <p className="provider-breadcrumb">
              Admin / Service Providers
            </p>


            <h1>
              Service Providers
            </h1>


            <p className="provider-header-description">
              Manage providers, availability,
              verification and service performance.
            </p>

          </div>


          <button
            type="button"
            className="provider-add-button"
          >

            <FiPlus />

            Add Provider

          </button>

        </section>


        {/* =================================================
            STAT CARDS
        ================================================= */}

        <section className="provider-stats">


          {/* TOTAL */}

          <article className="provider-stat-card">

            <div className="provider-stat-icon blue">

              <FiUsers />

            </div>


            <div>

              <span>
                Total Providers
              </span>

              <strong>
                {providerData.length}
              </strong>

              <small>
                Registered providers
              </small>

            </div>

          </article>


          {/* AVAILABLE */}

          <article className="provider-stat-card">

            <div className="provider-stat-icon green">

              <FiUserCheck />

            </div>


            <div>

              <span>
                Available Now
              </span>

              <strong>
                {availableCount}
              </strong>

              <small>
                Ready for booking
              </small>

            </div>

          </article>


          {/* BUSY */}

          <article className="provider-stat-card">

            <div className="provider-stat-icon orange">

              <FiClock />

            </div>


            <div>

              <span>
                Busy
              </span>

              <strong>
                {busyCount}
              </strong>

              <small>
                Currently working
              </small>

            </div>

          </article>


          {/* PENDING */}

          <article className="provider-stat-card">

            <div className="provider-stat-icon purple">

              <FiAlertCircle />

            </div>


            <div>

              <span>
                Pending Approval
              </span>

              <strong>
                {pendingCount}
              </strong>

              <small>
                Waiting for verification
              </small>

            </div>

          </article>

        </section>


        {/* =================================================
            FILTERS
        ================================================= */}

        <section className="provider-filter-bar">


          {/* SEARCH */}

          <div className="provider-search">

            <FiSearch />


            <input
              type="text"
              placeholder="Search name, phone, provider ID..."
              value={searchTerm}
              onChange={(event) =>
                setSearchTerm(
                  event.target.value
                )
              }
            />

          </div>


          {/* STATUS */}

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

            <option value="Available">
              Available
            </option>

            <option value="Busy">
              Busy
            </option>

            <option value="Offline">
              Offline
            </option>

            <option value="Pending">
              Pending Approval
            </option>

          </select>


          {/* SERVICE */}

          <select
            value={serviceFilter}
            onChange={(event) =>
              setServiceFilter(
                event.target.value
              )
            }
          >

            {services.map((service) => (

              <option
                key={service}
                value={service}
              >
                {service}
              </option>

            ))}

          </select>


          {/* LOCATION */}

          <select
            value={locationFilter}
            onChange={(event) =>
              setLocationFilter(
                event.target.value
              )
            }
          >

            {locations.map((location) => (

              <option
                key={location}
                value={location}
              >
                {location}
              </option>

            ))}

          </select>


          <button
            type="button"
            className="provider-reset-button"
            onClick={resetFilters}
          >

            <FiRefreshCw />

            Reset

          </button>

        </section>


        {/* =================================================
            LIST HEADING
        ================================================= */}

        <section className="provider-list-heading">

          <div>

            <h3>
              Provider Directory
            </h3>

            <p>
              {filteredProviders.length} providers found
            </p>

          </div>


          <span>
            Manage your service team
          </span>

        </section>


        {/* =================================================
            PROVIDER CARDS
        ================================================= */}

        <section className="provider-card-grid">

          {filteredProviders.length > 0 ? (

            filteredProviders.map((provider) => (

              <article
                className="provider-card"
                key={provider.id}
              >


                {/* =========================================
                    CARD TOP
                ========================================= */}

                <div className="provider-card-top">


                  {/* AVATAR */}

                  <div className="provider-avatar">

                    {provider.initials}

                  </div>


                  {/* NAME */}

                  <div className="provider-main-info">

                    <div className="provider-name-row">

                      <h3>
                        {provider.name}
                      </h3>


                      {provider.verified && (

                        <FiCheckCircle
                          className="provider-verified-icon"
                          title="Verified"
                        />

                      )}

                    </div>


                    <span>
                      {provider.id}
                    </span>


                    <p>
                      {provider.service}
                    </p>

                  </div>


                  {/* MORE */}

                  <button
                    type="button"
                    className="provider-more-button"
                    aria-label={`More options for ${provider.name}`}
                  >

                    <FiMoreHorizontal />

                  </button>

                </div>


                {/* =========================================
                    STATUS
                ========================================= */}

                <div className="provider-status-row">

                  <span
                    className={`provider-status ${getStatusClass(
                      provider.status
                    )}`}
                  >

                    <i />

                    {provider.status}

                  </span>


                  <span
                    className={
                      provider.verified
                        ? "provider-verification verified"
                        : "provider-verification pending"
                    }
                  >

                    {provider.verified
                      ? "Verified"
                      : "Verification Pending"}

                  </span>

                </div>


                {/* =========================================
                    CONTACT
                ========================================= */}

                <div className="provider-contact-info">

                  <div>

                    <FiPhone />

                    <span>
                      {provider.phone}
                    </span>

                  </div>


                  <div>

                    <FiMapPin />

                    <span>
                      {provider.location}
                    </span>

                  </div>


                  <div>

                    <FiBriefcase />

                    <span>
                      {provider.experience}
                    </span>

                  </div>

                </div>


                {/* =========================================
                    PERFORMANCE
                ========================================= */}

                <div className="provider-performance">


                  {/* RATING */}

                  <div>

                    <span className="provider-performance-icon rating">

                      <FiStar />

                    </span>


                    <div>

                      <strong>
                        {provider.rating > 0
                          ? provider.rating
                          : "-"}
                      </strong>

                      <small>
                        {provider.reviews} Reviews
                      </small>

                    </div>

                  </div>


                  {/* JOBS */}

                  <div>

                    <span className="provider-performance-icon jobs">

                      <FiBriefcase />

                    </span>


                    <div>

                      <strong>
                        {provider.jobs}
                      </strong>

                      <small>
                        Jobs Done
                      </small>

                    </div>

                  </div>


                  {/* EARNINGS */}

                  <div>

                    <span className="provider-performance-icon earnings">

                      <FiDollarSign />

                    </span>


                    <div>

                      <strong>
                        ₹
                        {provider.earnings.toLocaleString(
                          "en-IN"
                        )}
                      </strong>

                      <small>
                        Earnings
                      </small>

                    </div>

                  </div>

                </div>


                {/* =========================================
                    CARD FOOTER
                ========================================= */}

                <div className="provider-card-footer">

                  <div>

                    <small>
                      Joined
                    </small>

                    <strong>
                      {provider.joined}
                    </strong>

                  </div>


                  {provider.status === "Pending" ? (

                    <div className="provider-approval-actions">

                      <button
                        type="button"
                        className="provider-review-button"
                      >

                        Review Application

                      </button>

                    </div>

                  ) : (

                    <button
                      type="button"
                      className="provider-view-button"
                    >

                      <FiEye />

                      View Profile

                    </button>

                  )}

                </div>

              </article>

            ))

          ) : (

            <div className="provider-empty-state">

              <FiSearch />

              <h3>
                No providers found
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


export default AdminServiceProviderPage;