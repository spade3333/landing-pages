// src/components/TestimonialSection.jsx
import React from "react";
import { Container, Carousel, Card, Row, Col } from "react-bootstrap";
import { PersonCircle } from "react-bootstrap-icons"; // Ikon untuk avatar pengguna

const TestimonialSection = () => {
  return (
    <section
      id="testimoni"
      className="testimonial-section py-5"
      style={{ backgroundColor: "#f8f9fa" }} // Background abu-abu muda untuk kesan elegan
    >
      <Container>
        <h2 className="text-center mb-5">Apa Kata Pelanggan</h2>
        <Carousel interval={5000} indicators={false} controls={false}>
          {/* Testimonial 1 */}
          <Carousel.Item>
            <Row className="justify-content-center">
              <Col md={8} lg={6}>
                <Card className="shadow-lg border-0 rounded p-4">
                  <div className="text-center">
                    <PersonCircle size={60} className="mb-3 text-primary" />
                    <p className="lead">
                      "Produk yang luar biasa, kualitasnya sangat bagus! Sangat
                      puas dengan pembelian ini."
                    </p>
                    <footer>- Pelanggan 1</footer>
                  </div>
                </Card>
              </Col>
            </Row>
          </Carousel.Item>
          {/* Testimonial 2 */}
          <Carousel.Item>
            <Row className="justify-content-center">
              <Col md={8} lg={6}>
                <Card className="shadow-lg border-0 rounded p-4">
                  <div className="text-center">
                    <PersonCircle size={60} className="mb-3 text-primary" />
                    <p className="lead">
                      "Saya sangat puas dengan pelayanan dan produk yang saya
                      beli! Akan membeli lagi."
                    </p>
                    <footer>- Pelanggan 2</footer>
                  </div>
                </Card>
              </Col>
            </Row>
          </Carousel.Item>
        </Carousel>
      </Container>
    </section>
  );
};

export default TestimonialSection;
