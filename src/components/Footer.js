import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import {
  AiFillGithub,
  AiFillFacebook,
} from "react-icons/ai";
import { FaLinkedinIn } from "react-icons/fa";

function Footer() {
  let date = new Date();
  let year = date.getFullYear();
  return (
    <Container fluid className="footer">
      <Row className="align-items-center">
        {/* Sección 1: Créditos */}
        <Col md="4" className="footer-copywright">
          <h3>
            Rediseñado y Desarrollado por <br className="d-md-none" /> Jhordan 
          </h3>
        </Col>

        {/* Sección 2: Copyright */}
        <Col md="4" className="footer-copywright">
          <h3>Copyright © {year} JH</h3>
        </Col>

        {/* Sección 3: Redes Sociales */}
        <Col md="4" className="footer-body">
          <ul className="footer-icons">
            
            {/* GitHub */}
            <li className="social-icons">
              <a
                href="https://github.com/Jhordan21-H"
                style={{ color: "white" }}
                target="_blank" 
                rel="noopener noreferrer"
                aria-label="GitHub de Jhordan"
              >
                <AiFillGithub />
              </a>
            </li>
            
            {/* LinkedIn */}
            <li className="social-icons">
              <a
                href="https://www.linkedin.com/in/jhordan-huaman-7393451b0/" 
                style={{ color: "white" }}
                target="_blank" 
                rel="noopener noreferrer"
                aria-label="LinkedIn de Jhordan"
              >
                <FaLinkedinIn />
              </a>
            </li>

            {/* Facebook (Ideal para tu servicio de tutoría) */}
            <li className="social-icons">
              <a
                href="https://www.facebook.com/jhordan.hr.2025" 
                style={{ color: "white" }}
                target="_blank" 
                rel="noopener noreferrer"
                aria-label="Página de Facebook de Tutorías"
              >
                <AiFillFacebook />
              </a>
            </li>

          </ul>
        </Col>
      </Row>
    </Container>
  );
}

export default Footer;