import React from "react";
import {
  useLocation,
  useNavigate,
} from "react-router-dom";

import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import NavDropdown from "react-bootstrap/NavDropdown";

import "../Css/Header.css";


/* ==========================================
   SERVICES
========================================== */

const services = [
  {
    icon: "🚰",
    title: "Plumbing",
    id: "plumbing",
  },
  {
    icon: "🧹",
    title: "Home Cleaning",
    id: "home-cleaning",
  },
  {
    icon: "🚿",
    title: "Water Tank Cleaning",
    id: "tank-cleaning",
  },
  {
    icon: "🪚",
    title: "Carpentry",
    id: "carpentry",
  },
  {
    icon: "💧",
    title: "RO Service",
    id: "ro-service",
  },
  {
    icon: "🧺",
    title: "Appliance Repair",
    id: "appliance-repair",
  },
  {
    icon: "🏍️",
    title: "Bike Mechanic",
    id: "bike-mechanic",
  },
  {
    icon: "🚗",
    title: "Car Mechanic",
    id: "car-mechanic",
  },
  {
    icon: "🚚",
    title: "Packers & Movers",
    id: "packers-movers",
  },
];


const Header = () => {
  const navigate = useNavigate();
  const location = useLocation();


  /* ==========================================
     SERVICE NAVIGATION

     Bike / Car
     -> Emergency Booking

     Other Services
     -> Normal Service Page
  ========================================== */

  const handleServiceSelect = (
    service
  ) => {
    const isEmergencyVehicle =
      service.id === "bike-mechanic" ||
      service.id === "car-mechanic";


    if (isEmergencyVehicle) {
      navigate(
        "/emergencybooking",
        {
          state: {
            serviceId:
              service.id,

            serviceName:
              service.title,
          },
        }
      );

      return;
    }


    navigate(
      "/service",
      {
        state: {
          serviceId:
            service.id,
        },
      }
    );
  };


  const isActive = (
    path
  ) => {
    return (
      location.pathname === path
    );
  };


  const isServicesActive =
    location.pathname === "/service" ||
    location.pathname === "/booking" ||
    location.pathname ===
      "/emergencybooking";


  return (
    <Navbar
      expand="lg"
      className="nk-navbar"
      sticky="top"
    >

      <Container>


        {/* =====================================
            BRAND
        ===================================== */}

        <Navbar.Brand
          className="nk-brand"
          onClick={() =>
            navigate("/")
          }
        >

          <span className="nk-brand-blue">
            Namma
          </span>

          <span className="nk-brand-green">
            Kai
          </span>

        </Navbar.Brand>


        {/* =====================================
            LOCATION
        ===================================== */}

        <div className="nk-location d-none d-lg-flex">

          <span>
            📍
          </span>

          <span>
            Tenkasi
          </span>

          <span className="nk-location-arrow">
            ⌄
          </span>

        </div>


        <Navbar.Toggle
          aria-controls="nk-navbar-nav"
        />


        <Navbar.Collapse id="nk-navbar-nav">

          <Nav className="ms-auto align-items-lg-center">


            {/* HOME */}

            <Nav.Link
              className={
                isActive("/")
                  ? "nk-nav-link nk-nav-active"
                  : "nk-nav-link"
              }
              onClick={() =>
                navigate("/")
              }
            >
              Home
            </Nav.Link>


            {/* SERVICES */}

            <NavDropdown
              title="Services"
              id="nk-services-dropdown"
              className={
                isServicesActive
                  ? "nk-services-dropdown nk-nav-active"
                  : "nk-services-dropdown"
              }
            >

              {services.map(
                (service) => (

                  <NavDropdown.Item
                    key={
                      service.id
                    }
                    onClick={() =>
                      handleServiceSelect(
                        service
                      )
                    }
                  >

                    <span className="nk-dropdown-icon">
                      {
                        service.icon
                      }
                    </span>

                    {
                      service.title
                    }

                  </NavDropdown.Item>

                )
              )}

            </NavDropdown>


            {/* MY BOOKINGS */}

            <Nav.Link
              className={
                isActive(
                  "/mybooking"
                )
                  ? "nk-nav-link nk-nav-active"
                  : "nk-nav-link"
              }
              onClick={() =>
                navigate(
                  "/mybooking"
                )
              }
            >
              My Bookings
            </Nav.Link>


            {/* SUPPORT */}

            <Nav.Link
              className={
                isActive(
                  "/support"
                )
                  ? "nk-nav-link nk-nav-active"
                  : "nk-nav-link"
              }
              onClick={() =>
                navigate(
                  "/support"
                )
              }
            >
              Support
            </Nav.Link>


            {/* PROFILE */}

            <Nav.Link
              className={
                isActive(
                  "/profile"
                )
                  ? "nk-nav-link nk-nav-active"
                  : "nk-nav-link"
              }
              onClick={() =>
                navigate(
                  "/profile"
                )
              }
            >
              Profile
            </Nav.Link>


            <Nav.Link
              className="nk-profile-icon"
              onClick={() =>
                navigate(
                  "/profile"
                )
              }
            >
              👤
            </Nav.Link>

          </Nav>

        </Navbar.Collapse>

      </Container>

    </Navbar>
  );
};


export default Header;