"use client";
import { Container, Row, Col} from 'react-bootstrap';

function CenterMenu() {
  return (
    <Container id="center-section" className="d-flex align-items-center justify-content-center">
      <Row className="justify-content-center">
        <Col className="text-center" id="center-text-box">
          <h1>Brewery-to-Table Dining</h1>
          <h2>in the heart of Kailua</h2>
        </Col>
      </Row>
    </Container>
  );
}

export default CenterMenu;