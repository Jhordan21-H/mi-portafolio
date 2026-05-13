import React from "react";
import GitHubCalendar from "react-github-calendar";
import { Row } from "react-bootstrap";

function Github() {
  return (
    <Row
      style={{
        justifyContent: "center",
        paddingBottom: "10px",
        color: "white",
      }}
    >
      <h1 className="project-heading pb-4" style={{ paddingBottom: "20px" }}>
        Días que <strong className="purple">Programo</strong>
      </h1>
      <GitHubCalendar
        username="Jhordan21-H" // ⚠️ CAMBIA ESTO por tu usuario real
        blockSize={15} // Sugerencia: Bajé el tamaño a 15 para que quepa mejor en móviles
        blockMargin={5}
        color="#c084f5" // Mantiene el tono morado de la plantilla
        fontSize={16}
      />
    </Row>
  );
}

export default Github;