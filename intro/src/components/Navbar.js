import React, { useState } from "react";
import {
  Navbar,
  NavbarBrand,
  Button,
  Offcanvas,
  OffcanvasBody,
  OffcanvasHeader,
  Nav,
  NavItem,
  NavLink
} from "reactstrap";

function NavbarComponent({ setActivePage }) {
  const [isOpen, setIsOpen] = useState(false);

  const toggle = () => setIsOpen(!isOpen);

  return (
    <>
      <Navbar className="main-navbar">
        
        {/* ☰ HAMBURGER */}
        <span className="hamburger-menu" onClick={toggle}>
        &#9776;
        </span>

        {/* LOGO + YAZI (ORTADA) */}
        <NavbarBrand
          className="navbar-brand"
           style={{ cursor: "pointer" }}
          onClick={() => setActivePage("home")}
        >
         <img
    src="/bee.png"
    alt="Lullabee logo"
    className="navbar-logo"
  />
          LULLABEE
        </NavbarBrand>

        {/* SAĞ BUTON */}
        <Button
          outline
          color="dark"
          className="ms-auto"
          onClick={() => setActivePage("ask")}
        >
          Soru Sor
        </Button>
      </Navbar>

      {/* OFFCANVAS */}
<Offcanvas isOpen={isOpen} toggle={toggle}>
    <OffcanvasHeader toggle={toggle}>
    Menü
  </OffcanvasHeader>
  <OffcanvasBody>
    <Nav vertical>

      <NavItem>
        <NavLink href="#" onClick={() => { setActivePage("about"); toggle(); }}>
          Hakkında
        </NavLink>
      </NavItem>

      <NavItem>
        <NavLink href="#" onClick={() => { setActivePage("baby"); toggle(); }}>
          Bebek
        </NavLink>
      </NavItem>

      <NavItem>
        <NavLink href="#" onClick={() => { setActivePage("child"); toggle(); }}>
          Çocuk
        </NavLink>
      </NavItem>

      <NavItem>
        <NavLink href="#" onClick={() => { setActivePage("mother"); toggle(); }}>
          Anne
        </NavLink>
      </NavItem>

      <NavItem>
        <NavLink href="#" onClick={() => { setActivePage("father"); toggle(); }}>
          Baba
        </NavLink>
      </NavItem>

      <NavItem>
        <NavLink href="#" onClick={() => { setActivePage("faq"); toggle(); }}>
          Sık Sorulanlar
        </NavLink>
      </NavItem>

    </Nav>
  </OffcanvasBody>
</Offcanvas>

    </>
  );
}

export default NavbarComponent;