import React, { useMemo, useState } from "react";

import {
  FiCreditCard,
  FiDollarSign,
  FiTrendingUp,
  FiClock,
  FiCheckCircle,
  FiAlertCircle,
  FiSearch,
  FiRefreshCw,
  FiDownload,
  FiEye,
  FiMoreHorizontal,
  FiUsers,
  FiArrowUpRight,
  FiArrowDownLeft,
} from "react-icons/fi";

import AdminSidebar from "../AdminDashboard/AdminSidebar";
import "../Css/AdminPaymentsPage.css";


/* =====================================================
   TRANSACTION DATA
===================================================== */

const transactionData = [
  {
    id: "TXN1001",
    bookingId: "NK-1025",
    customer: "Ramesh Kumar",
    provider: "Karthik M",
    service: "Plumbing",
    amount: 450,
    commission: 68,
    providerAmount: 382,
    method: "UPI",
    date: "15 Sep 2026",
    time: "10:40 AM",
    status: "Paid",
  },
  {
    id: "TXN1002",
    bookingId: "NK-1024",
    customer: "Priya S",
    provider: "Selvam K",
    service: "Home Cleaning",
    amount: 1200,
    commission: 216,
    providerAmount: 984,
    method: "Cash",
    date: "15 Sep 2026",
    time: "11:15 AM",
    status: "Pending",
  },
  {
    id: "TXN1003",
    bookingId: "NK-1023",
    customer: "Arun M",
    provider: "Manoj R",
    service: "RO Service",
    amount: 650,
    commission: 78,
    providerAmount: 572,
    method: "UPI",
    date: "15 Sep 2026",
    time: "12:30 PM",
    status: "Paid",
  },
  {
    id: "TXN1004",
    bookingId: "NK-1022",
    customer: "Lakshmi T",
    provider: "Suresh P",
    service: "Carpentry",
    amount: 850,
    commission: 128,
    providerAmount: 722,
    method: "Card",
    date: "14 Sep 2026",
    time: "09:45 AM",
    status: "Paid",
  },
  {
    id: "TXN1005",
    bookingId: "NK-1021",
    customer: "Senthil P",
    provider: "Muthu R",
    service: "Tank Cleaning",
    amount: 900,
    commission: 126,
    providerAmount: 774,
    method: "Cash",
    date: "14 Sep 2026",
    time: "06:00 PM",
    status: "Pending",
  },
  {
    id: "TXN1006",
    bookingId: "NK-1020",
    customer: "Divya R",
    provider: "Vignesh K",
    service: "Bike Mechanic",
    amount: 500,
    commission: 75,
    providerAmount: 425,
    method: "UPI",
    date: "14 Sep 2026",
    time: "03:25 PM",
    status: "Paid",
  },
  {
    id: "TXN1007",
    bookingId: "NK-1019",
    customer: "Karthik V",
    provider: "Ramesh D",
    service: "Appliance Repair",
    amount: 750,
    commission: 120,
    providerAmount: 630,
    method: "Card",
    date: "13 Sep 2026",
    time: "12:00 PM",
    status: "Refunded",
  },
  {
    id: "TXN1008",
    bookingId: "NK-1018",
    customer: "Meena S",
    provider: "Selvam K",
    service: "Home Cleaning",
    amount: 600,
    commission: 108,
    providerAmount: 492,
    method: "UPI",
    date: "13 Sep 2026",
    time: "09:15 AM",
    status: "Failed",
  },
];


/* =====================================================
   PROVIDER PAYOUT DATA
===================================================== */

const payoutData = [
  {
    provider: "Karthik M",
    initials: "KM",
    jobs: 12,
    amount: 6840,
    dueDate: "18 Sep",
    status: "Due",
  },
  {
    provider: "Manoj R",
    initials: "MR",
    jobs: 9,
    amount: 4950,
    dueDate: "18 Sep",
    status: "Due",
  },
  {
    provider: "Suresh P",
    initials: "SP",
    jobs: 15,
    amount: 8250,
    dueDate: "19 Sep",
    status: "Scheduled",
  },
  {
    provider: "Vignesh K",
    initials: "VK",
    jobs: 7,
    amount: 3850,
    dueDate: "19 Sep",
    status: "Scheduled",
  },
];


const AdminPaymentsPage = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All Status");
  const [methodFilter, setMethodFilter] = useState("All Methods");


  /* =====================================================
     STATS
  ===================================================== */

  const totalRevenue = transactionData
    .filter((item) => item.status === "Paid")
    .reduce((total, item) => total + item.amount, 0);

  const totalCommission = transactionData
    .filter((item) => item.status === "Paid")
    .reduce((total, item) => total + item.commission, 0);

  const pendingPayments = transactionData
    .filter((item) => item.status === "Pending")
    .reduce((total, item) => total + item.amount, 0);

  const pendingPayouts = payoutData.reduce(
    (total, item) => total + item.amount,
    0
  );


  /* =====================================================
     FILTER TRANSACTIONS
  ===================================================== */

  const filteredTransactions = useMemo(() => {
    const search = searchTerm.trim().toLowerCase();

    return transactionData.filter((transaction) => {
      const matchesSearch =
        !search ||
        transaction.id.toLowerCase().includes(search) ||
        transaction.bookingId.toLowerCase().includes(search) ||
        transaction.customer.toLowerCase().includes(search) ||
        transaction.provider.toLowerCase().includes(search) ||
        transaction.service.toLowerCase().includes(search);

      const matchesStatus =
        statusFilter === "All Status" ||
        transaction.status === statusFilter;

      const matchesMethod =
        methodFilter === "All Methods" ||
        transaction.method === methodFilter;

      return matchesSearch && matchesStatus && matchesMethod;
    });
  }, [searchTerm, statusFilter, methodFilter]);


  /* =====================================================
     HELPERS
  ===================================================== */

  const formatCurrency = (amount) => {
    return `₹${amount.toLocaleString("en-IN")}`;
  };

  const getClassName = (value) => {
    return value.toLowerCase().replace(/\s+/g, "-");
  };

  const resetFilters = () => {
    setSearchTerm("");
    setStatusFilter("All Status");
    setMethodFilter("All Methods");
  };


  return (
    <AdminSidebar
      sidebarOpen={sidebarOpen}
      setSidebarOpen={setSidebarOpen}
      searchTerm={searchTerm}
      setSearchTerm={setSearchTerm}
      searchPlaceholder="Search transactions, bookings..."
    >
      <main className="finance-page">

        {/* =================================================
            PAGE HEADER
        ================================================= */}

        <section className="finance-header">

          <div>
            <p className="finance-breadcrumb">
              Admin / Payments & Finance
            </p>

            <h1>Payments & Finance</h1>

            <p className="finance-header-description">
              Monitor customer payments, NammaKai revenue
              and provider payouts.
            </p>
          </div>


          <button
            type="button"
            className="finance-export-button"
          >
            <FiDownload />
            Export Report
          </button>

        </section>


        {/* =================================================
            SUMMARY CARDS
        ================================================= */}

        <section className="finance-stats">

          <article className="finance-stat-card">

            <div className="finance-stat-icon green">
              <FiDollarSign />
            </div>

            <div className="finance-stat-info">

              <span>Total Revenue</span>

              <strong>
                {formatCurrency(totalRevenue)}
              </strong>

              <small className="finance-positive">
                <FiTrendingUp />
                18% this month
              </small>

            </div>

          </article>


          <article className="finance-stat-card">

            <div className="finance-stat-icon blue">
              <FiCreditCard />
            </div>

            <div className="finance-stat-info">

              <span>Platform Commission</span>

              <strong>
                {formatCurrency(totalCommission)}
              </strong>

              <small>
                NammaKai earnings
              </small>

            </div>

          </article>


          <article className="finance-stat-card">

            <div className="finance-stat-icon orange">
              <FiClock />
            </div>

            <div className="finance-stat-info">

              <span>Pending Payments</span>

              <strong>
                {formatCurrency(pendingPayments)}
              </strong>

              <small>
                Customer payments due
              </small>

            </div>

          </article>


          <article className="finance-stat-card">

            <div className="finance-stat-icon purple">
              <FiUsers />
            </div>

            <div className="finance-stat-info">

              <span>Provider Payouts</span>

              <strong>
                {formatCurrency(pendingPayouts)}
              </strong>

              <small>
                Upcoming settlements
              </small>

            </div>

          </article>

        </section>


        {/* =================================================
            FINANCE OVERVIEW
        ================================================= */}

        <section className="finance-overview-grid">

          {/* REVENUE OVERVIEW */}

          <article className="finance-overview-card">

            <div className="finance-section-heading">

              <div>
                <h2>Revenue Overview</h2>

                <p>
                  Payment performance for this month.
                </p>
              </div>

              <select defaultValue="month">
                <option value="week">
                  This Week
                </option>

                <option value="month">
                  This Month
                </option>

                <option value="year">
                  This Year
                </option>
              </select>

            </div>


            <div className="finance-revenue-summary">

              <div>
                <span>Gross Revenue</span>

                <strong>₹1,72,450</strong>

                <small className="positive">
                  <FiArrowUpRight />
                  18.4%
                </small>
              </div>


              <div>
                <span>NammaKai Revenue</span>

                <strong>₹28,450</strong>

                <small className="positive">
                  <FiArrowUpRight />
                  12.8%
                </small>
              </div>


              <div>
                <span>Provider Earnings</span>

                <strong>₹1,44,000</strong>

                <small className="positive">
                  <FiArrowUpRight />
                  19.2%
                </small>
              </div>

            </div>


            {/* SIMPLE REVENUE CHART */}

            <div className="finance-chart">

              <div className="finance-chart-y-axis">
                <span>₹40K</span>
                <span>₹30K</span>
                <span>₹20K</span>
                <span>₹10K</span>
                <span>₹0</span>
              </div>


              <div className="finance-chart-area">

                <div className="finance-chart-lines">
                  <span />
                  <span />
                  <span />
                  <span />
                  <span />
                </div>


                <div className="finance-bars">

                  <div className="finance-bar-column">
                    <div
                      className="finance-bar"
                      style={{ height: "52%" }}
                    />
                    <span>Week 1</span>
                  </div>

                  <div className="finance-bar-column">
                    <div
                      className="finance-bar"
                      style={{ height: "68%" }}
                    />
                    <span>Week 2</span>
                  </div>

                  <div className="finance-bar-column">
                    <div
                      className="finance-bar"
                      style={{ height: "58%" }}
                    />
                    <span>Week 3</span>
                  </div>

                  <div className="finance-bar-column">
                    <div
                      className="finance-bar active"
                      style={{ height: "86%" }}
                    />
                    <span>Week 4</span>
                  </div>

                </div>

              </div>

            </div>

          </article>


          {/* PAYMENT STATUS */}

          <article className="finance-payment-status-card">

            <div className="finance-section-heading">

              <div>
                <h2>Payment Status</h2>

                <p>
                  Current transaction health.
                </p>
              </div>

            </div>


            <div className="finance-status-circle">

              <div className="finance-status-circle-inner">

                <strong>92%</strong>

                <span>Success</span>

              </div>

            </div>


            <div className="finance-status-list">

              <div>

                <span>
                  <i className="paid" />
                  Paid
                </span>

                <strong>72%</strong>

              </div>


              <div>

                <span>
                  <i className="pending" />
                  Pending
                </span>

                <strong>15%</strong>

              </div>


              <div>

                <span>
                  <i className="refunded" />
                  Refunded
                </span>

                <strong>8%</strong>

              </div>


              <div>

                <span>
                  <i className="failed" />
                  Failed
                </span>

                <strong>5%</strong>

              </div>

            </div>

          </article>

        </section>


        {/* =================================================
            PAYOUTS
        ================================================= */}

        <section className="finance-payout-section">

          <div className="finance-section-heading">

            <div>
              <h2>Provider Payouts</h2>

              <p>
                Upcoming provider settlement requests.
              </p>
            </div>


            <button type="button">
              View All
            </button>

          </div>


          <div className="finance-payout-grid">

            {payoutData.map((payout) => (

              <article
                className="finance-payout-card"
                key={payout.provider}
              >

                <div className="finance-payout-top">

                  <div className="finance-payout-avatar">
                    {payout.initials}
                  </div>


                  <div className="finance-payout-provider">

                    <strong>
                      {payout.provider}
                    </strong>

                    <span>
                      {payout.jobs} completed jobs
                    </span>

                  </div>


                  <span
                    className={`finance-payout-status ${getClassName(
                      payout.status
                    )}`}
                  >
                    {payout.status}
                  </span>

                </div>


                <div className="finance-payout-bottom">

                  <div>

                    <span>Payable</span>

                    <strong>
                      {formatCurrency(payout.amount)}
                    </strong>

                  </div>


                  <div>

                    <span>Due Date</span>

                    <strong>
                      {payout.dueDate}
                    </strong>

                  </div>


                  <button type="button">
                    Pay Now
                  </button>

                </div>

              </article>

            ))}

          </div>

        </section>


        {/* =================================================
            TRANSACTION TABLE
        ================================================= */}

        <section className="finance-table-card">


          <div className="finance-table-heading">

            <div>
              <h2>Transaction History</h2>

              <p>
                {filteredTransactions.length} transactions found
              </p>
            </div>


            <button
              type="button"
              className="finance-download-small"
            >
              <FiDownload />
              Download
            </button>

          </div>


          {/* FILTERS */}

          <div className="finance-filter-bar">

            <div className="finance-search">

              <FiSearch />

              <input
                type="text"
                placeholder="Search transaction, booking, customer..."
                value={searchTerm}
                onChange={(event) =>
                  setSearchTerm(event.target.value)
                }
              />

            </div>


            <select
              value={statusFilter}
              onChange={(event) =>
                setStatusFilter(event.target.value)
              }
            >
              <option>All Status</option>
              <option>Paid</option>
              <option>Pending</option>
              <option>Refunded</option>
              <option>Failed</option>
            </select>


            <select
              value={methodFilter}
              onChange={(event) =>
                setMethodFilter(event.target.value)
              }
            >
              <option>All Methods</option>
              <option>UPI</option>
              <option>Cash</option>
              <option>Card</option>
            </select>


            <button
              type="button"
              className="finance-reset-button"
              onClick={resetFilters}
            >
              <FiRefreshCw />
              Reset
            </button>

          </div>


          {/* TABLE */}

          <div className="finance-table-wrapper">

            <table className="finance-table">

              <thead>

                <tr>
                  <th>Transaction</th>
                  <th>Customer</th>
                  <th>Service</th>
                  <th>Payment</th>
                  <th>Amount</th>
                  <th>Commission</th>
                  <th>Provider</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>

              </thead>


              <tbody>

                {filteredTransactions.length > 0 ? (

                  filteredTransactions.map((transaction) => (

                    <tr key={transaction.id}>


                      {/* TRANSACTION */}

                      <td>

                        <div className="finance-transaction-id">

                          <strong>
                            {transaction.id}
                          </strong>

                          <span>
                            {transaction.bookingId}
                          </span>

                          <small>
                            {transaction.date}, {transaction.time}
                          </small>

                        </div>

                      </td>


                      {/* CUSTOMER */}

                      <td>

                        <strong className="finance-customer-name">
                          {transaction.customer}
                        </strong>

                      </td>


                      {/* SERVICE */}

                      <td>

                        <div className="finance-service-cell">

                          <strong>
                            {transaction.service}
                          </strong>

                          <span>
                            {transaction.provider}
                          </span>

                        </div>

                      </td>


                      {/* METHOD */}

                      <td>

                        <span
                          className={`finance-method ${getClassName(
                            transaction.method
                          )}`}
                        >
                          <FiCreditCard />

                          {transaction.method}
                        </span>

                      </td>


                      {/* AMOUNT */}

                      <td>

                        <strong className="finance-amount">
                          {formatCurrency(
                            transaction.amount
                          )}
                        </strong>

                      </td>


                      {/* COMMISSION */}

                      <td>

                        <span className="finance-commission">
                          +
                          {formatCurrency(
                            transaction.commission
                          )}
                        </span>

                      </td>


                      {/* PROVIDER EARNING */}

                      <td>

                        <span className="finance-provider-earning">
                          {formatCurrency(
                            transaction.providerAmount
                          )}
                        </span>

                      </td>


                      {/* STATUS */}

                      <td>

                        <span
                          className={`finance-transaction-status ${getClassName(
                            transaction.status
                          )}`}
                        >

                          {transaction.status === "Paid" && (
                            <FiCheckCircle />
                          )}

                          {transaction.status === "Pending" && (
                            <FiClock />
                          )}

                          {transaction.status === "Failed" && (
                            <FiAlertCircle />
                          )}

                          {transaction.status === "Refunded" && (
                            <FiArrowDownLeft />
                          )}

                          {transaction.status}

                        </span>

                      </td>


                      {/* ACTION */}

                      <td>

                        <div className="finance-actions">

                          <button
                            type="button"
                            className="finance-view-button"
                          >
                            <FiEye />
                          </button>


                          <button
                            type="button"
                            className="finance-more-button"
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
                      colSpan="9"
                      className="finance-empty-cell"
                    >

                      <div className="finance-empty-state">

                        <FiSearch />

                        <h3>
                          No transactions found
                        </h3>

                        <p>
                          Try changing your filters or search.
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


export default AdminPaymentsPage;