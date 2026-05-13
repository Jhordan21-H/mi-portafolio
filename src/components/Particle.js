import React from "react";
import Particles from "react-tsparticles";

function Particle() {
  return (
    <Particles
      id="tsparticles"
      params={{
        particles: {
          number: {
            value: 80, // Reducimos de 160 a 80 para que la red no se vea saturada
            density: {
              enable: true,
              value_area: 1500,
            },
          },
          color: {
            value: "#c770f0", // 💜 Tu color morado principal para los puntos
          },
          line_linked: {
            enable: true, // 🕸️ ¡ACTIVADO! Esto crea las líneas entre los puntos
            color: "#b279d8", // Morado un poco más claro para las conexiones
            opacity: 0.4,
            width: 1.5,
            distance: 150, // Qué tan cerca deben estar para conectarse
          },
          move: {
            enable: true,
            direction: "none", // Movimiento orgánico en todas direcciones (no solo a la derecha)
            speed: 1, // Un poco más rápido y dinámico
            out_mode: "bounce", // Rebotan en los bordes de la pantalla
          },
          size: {
            value: 3, // Puntos un poco más grandes para que destaquen
            random: true, // Algunos puntos grandes y otros pequeños
          },
          opacity: {
            value: 0.7,
            random: true,
          },
        },
        interactivity: {
          events: {
            onhover: {
              enable: true,
              mode: "grab", // 🖱️ EFECTO MAGNÉTICO: Las partículas se conectan al mouse
            },
            onclick: {
              enable: true,
              mode: "push",
            },
          },
          modes: {
            grab: {
              distance: 200,
              line_linked: {
                opacity: 0.8, // Las líneas brillan más cuando pasas el mouse
              },
            },
            push: {
              particles_nb: 3, // Agrega 3 partículas nuevas al hacer clic en lugar de 1
            },
          },
        },
        retina_detect: true,
      }}
    />
  );
}

export default Particle;