// src/components/FooterSection.jsx
import React from "react";
import { Container, Row, Col, Button } from "react-bootstrap";
import { Instagram, Facebook, Twitter, Github } from "react-bootstrap-icons"; // Ikon sosial media

const FooterSection = () => {
  return (
    <footer className="bg-dark text-white py-5">
      <Container>
        <Row className="justify-content-center">
          <Col md={6} lg={4} className="text-center mb-4 mb-lg-0">
            <h5 className="fw-bold mb-3">Tentang Kami</h5>
            <p>
              Kami menyediakan produk berkualitas dengan pelayanan terbaik.
              Temukan produk terbaik kami dan nikmati pengalaman belanja yang
              menyenangkan!
            </p>
          </Col>

          <Col md={6} lg={4} className="text-center mb-4 mb-lg-0">
            <h5 className="fw-bold mb-3">Ikuti Kami</h5>
            <div>
              <Button
                variant="link"
                className="text-white"
                href="https://www.instagram.com"
                target="_blank"
              >
                <Instagram size={30} />
              </Button>
              <Button
                variant="link"
                className="text-white"
                href="https://www.facebook.com"
                target="_blank"
              >
                <Facebook size={30} />
              </Button>
              <Button
                variant="link"
                className="text-white"
                href="https://twitter.com"
                target="_blank"
              >
                <Twitter size={30} />
              </Button>
              <Button
                variant="link"
                className="text-white"
                href="https://github.com"
                target="_blank"
              >
                <Github size={30} />
              </Button>
            </div>
          </Col>
        </Row>

        {/* Bagian Google Maps */}
        <Row className="mt-5">
          <Col>
            <h5 className="text-center mb-3">Lokasi Kami</h5>
            <div
              className="map-container"
              style={{ position: "relative", height: "300px" }}
            >
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3153.552929149832!2d144.9630583153182!3d-37.81421797975105!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6ad65d5c6e282de3%3A0x5045675218ce6e0!2zQ2FtcGJlbGwgQ2l0eSBXb3JrLCBBdXN0cmFsaWE!5e0!3m2!1sen!2sau!4v1676713453588!5m2!1sen!2sau"
                width="100%"
                height="100%"
                style={{ border: 0, borderRadius: "8px" }}
                allowFullScreen=""
                loading="lazy"
              ></iframe>
            </div>
          </Col>
        </Row>

        <Row className="mt-4">
          <Col className="text-center">
            <p className="mb-0">
              &copy; {new Date().getFullYear()} Landing Page. All Rights
              Reserved.
            </p>
          </Col>
        </Row>
      </Container>
    </footer>
  );
};

export default FooterSection;
