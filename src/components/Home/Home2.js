import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import myImg from "../../Assets/avatar.svg";
import Tilt from "react-parallax-tilt";

function Home2() {
  return (
    <Container fluid className="home-about-section" id="about">
      <Container>
        <Row>
          <Col md={8} className="home-about-description">
            <h1 style={{ fontSize: "2.6em" }}>
              PERMÍTEME <span className="purple"> PRESENTARME </span>
            </h1>
            <p className="home-about-body">
              Soy un estudiante de Ingeniería de Sistemas al que le apasiona transformar ideas en
              productos confiables y escalables. Con el tiempo, he explorado varias
              tecnologías y descubrí mi vocación en el desarrollo web Full-Stack y en la creación de aplicaciones móviles.
              <br />
              <br />
              Tengo experiencia sólida trabajando con
              <i>
                <b className="purple">
                  {" "}
                  PHP, Dart, JavaScript, Python y SQL{" "}
                </b>
              </i>
              — y disfruto diseñando tanto la lógica del backend como la interfaz del frontend.
              <br />
              <br />
              Mis principales áreas de interés incluyen el desarrollo de
              <i>
                <b className="purple">
                  {" "}
                  Aplicaciones Web, Soluciones Móviles,{" "}
                </b>
              </i>
              y la exploración de cómo integrar <b className="purple">modelos de IA</b> para optimizar procesos y datos.
              <br />
              <br />
              Siempre que es posible, me encanta construir proyectos utilizando
              frameworks y herramientas modernas como{" "}
              <i>
                <b className="purple">Laravel, React.js</b> y{" "}
                <b className="purple">Flutter</b>.
              </i>
            </p>
          </Col>
          <Col md={4} className="myAvtar">
            <Tilt>
              <img src={myImg} className="img-fluid" alt="avatar" />
            </Tilt>
          </Col>
        </Row>
      </Container>
    </Container>
  );
}
export default Home2;
