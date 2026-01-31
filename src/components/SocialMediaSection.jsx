// src/components/SocialMediaSection.jsx
import React from "react";
import { Container, Row, Col, Card } from "react-bootstrap";
import { FaInstagram, FaFacebook, FaTwitter, FaLinkedin } from "react-icons/fa"; // Ikon media sosial

const SocialMediaSection = () => {
  return (
    <section
      id="socialmedia"
      className="socialmedia-section py-5 bg-light"
      style={{ backgroundColor: "#e9ecef" }} // Warna latar belakang terang
    >
      <Container>
        <h2 className="text-center mb-5">Ikuti Kami di Sosial Media</h2>
        <Row className="text-center">
          {/* Instagram */}
          <Col xs={6} md={3} className="mb-4">
            <a
              href="https://www.instagram.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Card className="shadow-sm border-0 rounded d-flex flex-column align-items-center">
                <Card.Body>
                  <FaInstagram size={60} color="#C13584" />
                  <Card.Title>Instagram</Card.Title>
                </Card.Body>
              </Card>
            </a>
          </Col>

          {/* Facebook */}
          <Col xs={6} md={3} className="mb-4">
            <a
              href="https://www.facebook.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Card className="shadow-sm border-0 rounded d-flex flex-column align-items-center">
                <Card.Body>
                  <FaFacebook size={60} color="#1877F2" />
                  <Card.Title>Facebook</Card.Title>
                </Card.Body>
              </Card>
            </a>
          </Col>

          {/* Twitter */}
          <Col xs={6} md={3} className="mb-4">
            <a
              href="https://www.twitter.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Card className="shadow-sm border-0 rounded d-flex flex-column align-items-center">
                <Card.Body>
                  <FaTwitter size={60} color="#1DA1F2" />
                  <Card.Title>Twitter</Card.Title>
                </Card.Body>
              </Card>
            </a>
          </Col>

          {/* LinkedIn */}
          <Col xs={6} md={3} className="mb-4">
            <a
              href="https://www.linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Card className="shadow-sm border-0 rounded d-flex flex-column align-items-center">
                <Card.Body>
                  <FaLinkedin size={60} color="#0077B5" />
                  <Card.Title>LinkedIn</Card.Title>
                </Card.Body>
              </Card>
            </a>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default SocialMediaSection;
