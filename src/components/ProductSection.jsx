// src/components/ProductSection.jsx
import React from "react";
import { Container, Row, Col, Card, Button, Carousel } from "react-bootstrap";
import laptopImage from "../assets/images/laptop-1.jpg"; // Pastikan path gambar sesuai

const ProductSection = () => {
  return (
    <section
      id="product"
      className="product-section py-5"
      style={{ backgroundColor: "#f8f9fa" }} // Background terang
    >
      <Container>
        <h2 className="text-center mb-5">Pilihan Produk Terbaru</h2>

        {/* Carousel untuk menampilkan produk */}
        <Carousel
          interval={3000} // Waktu delay antar slide (3 detik)
          indicators={false} // Menghilangkan indikator slide
          controls={true} // Menambahkan kontrol navigasi untuk carousel
        >
          {/* Carousel Item 1 */}
          <Carousel.Item>
            <Row className="justify-content-center">
              {[...Array(4)].map((_, index) => (
                <Col
                  xs={6} // 2 kolom di mobile
                  sm={6} // 2 kolom di tablet
                  md={3} // 4 kolom di desktop
                  lg={3} // 4 kolom di layar besar
                  key={index}
                  className="mb-4" // Menambahkan jarak bawah antar card
                >
                  <Card
                    className="product-card border-0 rounded-4 overflow-hidden"
                    style={{
                      transition:
                        "transform 0.3s ease-in-out, box-shadow 0.3s ease", // Efek hover pada card
                      boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)", // Bayangan lebih ringan
                      backgroundColor: "#ffffff", // Background lebih terang
                    }}
                  >
                    <Card.Img
                      variant="top"
                      src={laptopImage}
                      className="product-image rounded-4"
                      style={{
                        objectFit: "contain", // Gambar akan disesuaikan tanpa terpotong
                        height: "250px", // Menyesuaikan tinggi gambar di semua perangkat
                      }}
                    />
                    <div className="card-body text-center">
                      <h5 className="card-title mb-3">Produk {index + 1}</h5>
                      <Button
                        variant="primary"
                        className="w-100 btn-lg shadow-sm"
                        style={{
                          transition:
                            "background-color 0.3s ease, box-shadow 0.3s ease", // Transisi tombol
                        }}
                      >
                        Beli Sekarang
                      </Button>
                    </div>
                  </Card>
                </Col>
              ))}
            </Row>
          </Carousel.Item>

          {/* Carousel Item 2 */}
          <Carousel.Item>
            <Row className="justify-content-center">
              {[...Array(4)].map((_, index) => (
                <Col
                  xs={6} // 2 kolom di mobile
                  sm={6} // 2 kolom di tablet
                  md={3} // 4 kolom di desktop
                  lg={3} // 4 kolom di layar besar
                  key={index}
                  className="mb-4" // Menambahkan jarak bawah antar card
                >
                  <Card
                    className="product-card border-0 rounded-4 overflow-hidden"
                    style={{
                      transition:
                        "transform 0.3s ease-in-out, box-shadow 0.3s ease", // Efek hover pada card
                      boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)", // Bayangan lebih ringan
                      backgroundColor: "#ffffff", // Background lebih terang
                    }}
                  >
                    <Card.Img
                      variant="top"
                      src={laptopImage}
                      className="product-image rounded-4"
                      style={{
                        objectFit: "contain", // Gambar akan disesuaikan tanpa terpotong
                        height: "250px", // Menyesuaikan tinggi gambar di semua perangkat
                      }}
                    />
                    <div className="card-body text-center">
                      <h5 className="card-title mb-3">Produk {index + 5}</h5>
                      <Button
                        variant="primary"
                        className="w-100 btn-lg shadow-sm"
                      >
                        Beli Sekarang
                      </Button>
                    </div>
                  </Card>
                </Col>
              ))}
            </Row>
          </Carousel.Item>
        </Carousel>
      </Container>
    </section>
  );
};

export default ProductSection;
