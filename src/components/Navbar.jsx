// src/components/Navbar.jsx
import React from "react";
import { Navbar, Nav, Container } from "react-bootstrap";
import { HouseDoor, Shop, Instagram, Facebook } from "react-bootstrap-icons"; // Mengimpor ikon dari Bootstrap Icons

const NavigationBar = () => {
  return (
    <Navbar bg="light" expand="lg" fixed="top">
      <Container>
        <Navbar.Brand href="#home">
          <HouseDoor className="me-2" /> Landing Page
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto">
            <Nav.Link href="#product">
              <Shop className="me-2" />
              Produk
            </Nav.Link>
            <Nav.Link href="#marketplace">
              <Shop className="me-2" />
              Marketplace
            </Nav.Link>
            <Nav.Link href="#socialmedia">
              <Instagram className="me-2" />
              Sosial Media
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default NavigationBar;
