"use client";

import { Container, Image, Navbar, Nav} from 'react-bootstrap';


function TopMenu() {
  return (
    <Navbar bg="dark" variant="dark" expand="lg">
      <Container className="d-flex align-items-center justify-content-between">

        <Navbar.Brand>
          <Image
            width="250"
            src="https://courses.ics.hawaii.edu/ics314s26/morea/ui-frameworks/wod-maui-brewing-logo.png"
            alt="Logo"
          />
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="topmenu-nav" />

        <Navbar.Collapse id="topmenu-nav" className="justify-content-end">
          <Nav className="d-flex align-items-center gap-4">

            <Nav.Link className="d-flex align-items-center gap-2">
              <Image
                width="40"
                src="https://courses.ics.hawaii.edu/ics314s26/morea/ui-frameworks/wod-maui-brewing-maui-island.png"
                alt="Maui"
              />
              <div className="text-white">
                <div>SOUTH MAUI</div>
                <strong>KIHEI</strong>
              </div>
            </Nav.Link>

            <Nav.Link className="d-flex align-items-center gap-2">
              <Image
                width="40"
                src="https://courses.ics.hawaii.edu/ics314s26/morea/ui-frameworks/wod-maui-brewing-maui-island.png"
                alt="Maui"
              />
              <div className="text-white">
                <div>WEST MAUI</div>
                <strong>KA`ANAPALI</strong>
              </div>
            </Nav.Link>

            <Nav.Link className="d-flex align-items-center gap-2">
              <Image
                width="40"
                src="https://courses.ics.hawaii.edu/ics314s26/morea/ui-frameworks/wod-maui-brewing-oahu-island.png"
                alt="Oahu"
              />
              <div className="text-white">
                <div>OAHU</div>
                <strong>KAILUA</strong>
              </div>
            </Nav.Link>

            <Nav.Link className="d-flex align-items-center gap-2">
              <Image
                width="40"
                src="https://courses.ics.hawaii.edu/ics314s26/morea/ui-frameworks/wod-maui-brewing-oahu-island.png"
                alt="Oahu"
              />
              <div className="text-white">
                <div>OAHU</div>
                <strong>WAIKIKI</strong>
              </div>
            </Nav.Link>

            <Nav.Link>
              <Image
                width="25"
                src="https://courses.ics.hawaii.edu/ics314s26/morea/ui-frameworks/wod-maui-brewing-hamburger.png"
                alt="Menu"
              />
            </Nav.Link>

          </Nav>
        </Navbar.Collapse>

      </Container>
    </Navbar>
  );
}

export default TopMenu;