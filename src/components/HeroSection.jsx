// src/components/HeroSection.jsx
import React from "react";
import { Container, Row, Col, Button } from "react-bootstrap";

const HeroSection = () => {
  return (
    <section
      id="hero"
      className="hero-section text-center d-flex align-items-center"
      style={{
        background: "linear-gradient(135deg, #00c6ff 0%, #ffffff 100%)", // Gradasi biru muda ke putih tajam
        height: "80vh", // Tinggi hero section
      }}
    >
      <Container>
        <Row className="justify-content-center text-center">
          <Col md={8} lg={6}>
            <h1
              className="display-4 text-white mb-4 fw-bold"
              style={{
                textShadow: "2px 2px 4px rgba(0, 0, 0, 0.6)", // Menambahkan text shadow pada judul
              }}
            >
              Selamat Datang di Landing Page Kami!
            </h1>
            <p
              className="lead text-white mb-4"
              style={{
                textShadow: "1px 1px 3px rgba(0, 0, 0, 0.5)", // Menambahkan text shadow pada deskripsi
              }}
            >
              Temukan produk terbaik kami dan nikmati penawaran menarik setiap
              harinya!
            </p>
            <Button
              variant="primary"
              size="lg"
              href="#product"
              className="px-4 py-2"
            >
              Lihat Produk Kami
            </Button>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default HeroSection;
