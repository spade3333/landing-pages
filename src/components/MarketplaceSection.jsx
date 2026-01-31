// src/components/MarketplaceSection.jsx
import React from "react";
import { Container, Row, Col, Card } from "react-bootstrap";
import { FaStore, FaAmazon, FaEbay } from "react-icons/fa"; // Ikon marketplace
import tokopediaLogo from "../assets/images/tokopedia-logo.png"; // Gambar logo Tokopedia

const MarketplaceSection = () => {
  return (
    <section
      id="marketplace"
      className="marketplace-section py-5"
      style={{ backgroundColor: "#ffffff" }} // Latar belakang terang untuk kontras
    >
      <Container>
        <h2 className="text-center mb-5">Temukan Kami di Marketplace</h2>
        <Row className="text-center">
          {/* Shopee */}
          <Col xs={6} md={3} className="mb-4">
            <a
              href="https://shopee.co.id"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Card className="shadow-sm border-0 rounded">
                <Card.Body>
                  <FaStore size={60} color="#FF6600" />
                  <Card.Title>Shopee</Card.Title>
                </Card.Body>
              </Card>
            </a>
          </Col>

          {/* Amazon */}
          <Col xs={6} md={3} className="mb-4">
            <a
              href="https://www.amazon.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Card className="shadow-sm border-0 rounded">
                <Card.Body>
                  <FaAmazon size={60} color="#FF9900" />
                  <Card.Title>Amazon</Card.Title>
                </Card.Body>
              </Card>
            </a>
          </Col>

          {/* eBay */}
          <Col xs={6} md={3} className="mb-4">
            <a
              href="https://www.ebay.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Card className="shadow-sm border-0 rounded">
                <Card.Body>
                  <FaEbay size={60} color="#006F94" />
                  <Card.Title>eBay</Card.Title>
                </Card.Body>
              </Card>
            </a>
          </Col>

          {/* Tokopedia */}
          <Col xs={6} md={3} className="mb-4">
            <a
              href="https://www.tokopedia.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Card className="shadow-sm border-0 rounded">
                <Card.Body>
                  <img
                    src={tokopediaLogo}
                    alt="Tokopedia"
                    style={{ width: "60px", height: "60px" }}
                  />
                  <Card.Title>Tokopedia</Card.Title>
                </Card.Body>
              </Card>
            </a>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default MarketplaceSection;
