"use client";

import { Nav, Navbar, Form, Container, Image, Row, Col, Button,} from 'react-bootstrap';
import { Facebook, Instagram, Linkedin, Twitter } from 'react-bootstrap-icons';

function BottomMenu() {
  return (
    <footer className="footer mt-auto py-2 bg-dark text-white">
      <Container>
        <Row>

          <Col>
            <Navbar.Brand>
              <Image
                width="200"
                src="https://courses.ics.hawaii.edu/ics314s26/morea/ui-frameworks/wod-maui-brewing-logo.png"
                alt="Logo"
              />
            </Navbar.Brand>
          </Col>

          <Col>
            <Nav className="flex-column">
              <Nav.Link className="text-brand-orange fw-bold fs-4 p-0">Maui</Nav.Link>
              <Nav.Link className="text-white">Kihei</Nav.Link>
              <Nav.Link className="text-white">Ka`anapali</Nav.Link>
            </Nav>
          </Col>

          <Col>
            <Nav className="flex-column">
              <Nav.Link className="text-brand-orange fw-bold fs-4 p-0">Oahu</Nav.Link>
              <Nav.Link className="text-white">Kailua</Nav.Link>
              <Nav.Link className="text-white">Waikiki</Nav.Link>
            </Nav>
          </Col>

          <Col>
            <Nav className="flex-column">
              <Nav.Link className="text-white">BREWERY</Nav.Link>
              <Nav.Link className="text-white">CONTACT US</Nav.Link>
              <Nav.Link className="text-white">GIFT CARDS</Nav.Link>
            </Nav>
          </Col>

          <Col>
            <Nav className="flex-column gap-2">
              <Nav.Link className="text-white fw-bold">NEWSLETTER</Nav.Link>

              <Form.Control
                type="text"
                placeholder="Enter Email"
              />

              <Button style={{ backgroundColor: "#FF6600", borderColor: "#FF6600" }}>
                Submit
              </Button>

              <Nav className="mt-2">
                <Nav.Link className="text-white"><Facebook /></Nav.Link>
                <Nav.Link className="text-white"><Twitter /></Nav.Link>
                <Nav.Link className="text-white"><Instagram /></Nav.Link>
                <Nav.Link className="text-white"><Linkedin /></Nav.Link>
              </Nav>

            </Nav>
          </Col>

        </Row>
      </Container>
    </footer>
  );
}
export default BottomMenu;