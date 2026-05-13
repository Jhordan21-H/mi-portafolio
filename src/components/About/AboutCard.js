import React from "react";
import Card from "react-bootstrap/Card";
import { ImPointRight } from "react-icons/im";

function AboutCard() {
  return (
    <Card className="quote-card-view">
      <Card.Body>
        <blockquote className="blockquote mb-0">
          <p style={{ textAlign: "justify" }}>
            ¡Hola a todos! Soy <span className="purple">Jhordan Huaman</span>{" "}
            de <span className="purple">Huancayo, Perú</span>.
            <br />
            Actualmente soy estudiante de{" "}
            <span className="purple">Ingeniería de Sistemas</span> en la{" "}
            <span className="purple">Universidad Nacional del Centro del Perú (UNCP)</span>.
            <br />
            Me apasiona el desarrollo web Full-Stack y la creación de aplicaciones móviles, enfocándome en construir herramientas de gestión logística y explorar la integración de IA.
            <br />
            <br />
            Además de programar, me encanta realizar actividades que me mantienen
            creativo y motivado:
          </p>

          <ul>
            <li className="about-activity">
              <ImPointRight /> Jugar al baloncesto 
            </li>
            <li className="about-activity">
              <ImPointRight /> Editar Videos y  contenido
            </li>
            <li className="about-activity">
              <ImPointRight /> Asesorias personalizadas para empresas 
            </li>
          </ul>

          <p style={{ color: "rgb(155 126 172)" }}>
            "La tecnología es mejor cuando optimiza la vida de las personas."{" "}
          </p>
          <footer className="blockquote-footer">Jhordan</footer>
        </blockquote>
      </Card.Body>
    </Card>
  );
}

export default AboutCard;