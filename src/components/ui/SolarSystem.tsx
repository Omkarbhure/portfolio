import { useState, type PointerEvent } from "react";

const planets = [
  { name: "Mercury", orbitClass: "solar-orbit-mercury", planetClass: "solar-planet-mercury", duration: 8 },
  { name: "Venus", orbitClass: "solar-orbit-venus", planetClass: "solar-planet-venus", duration: 12 },
  { name: "Earth", orbitClass: "solar-orbit-earth", planetClass: "solar-planet-earth", duration: 16 },
  { name: "Mars", orbitClass: "solar-orbit-mars", planetClass: "solar-planet-mars", duration: 21 },
  { name: "Jupiter", orbitClass: "solar-orbit-jupiter", planetClass: "solar-planet-jupiter", duration: 30 },
  { name: "Saturn", orbitClass: "solar-orbit-saturn", planetClass: "solar-planet-saturn", duration: 38 },
  { name: "Uranus", orbitClass: "solar-orbit-uranus", planetClass: "solar-planet-uranus", duration: 48 },
  { name: "Neptune", orbitClass: "solar-orbit-neptune", planetClass: "solar-planet-neptune", duration: 60 },
];

export function SolarSystem() {
  const [orbitPhases] = useState(() => planets.map(() => Math.random()));

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse") return;

    const bounds = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;

    event.currentTarget.style.setProperty("--scene-rotate-x", `${-y * 8}deg`);
    event.currentTarget.style.setProperty("--scene-rotate-y", `${x * 8}deg`);
  };

  const resetPointerTilt = (event: PointerEvent<HTMLDivElement>) => {
    event.currentTarget.style.setProperty("--scene-rotate-x", "0deg");
    event.currentTarget.style.setProperty("--scene-rotate-y", "0deg");
  };

  return (
    <figure
      className="solar-system-card order-first flex w-full opacity-0 animate-fade-in-up stagger-2 lg:order-last"
      aria-label="Animated three-dimensional model of the Sun and eight planets"
    >
      <div
        className="solar-system-scene"
        aria-hidden="true"
        onPointerMove={handlePointerMove}
        onPointerLeave={resetPointerTilt}
      >
        {planets.map((planet, index) => (
          <div key={planet.name} className={`solar-orbit ${planet.orbitClass}`}>
            <div className="solar-orbit-track" />
            <span
              className={`solar-planet ${planet.planetClass}`}
              style={{
                animationDelay: `${-planet.duration * orbitPhases[index]}s`,
                offsetDistance: `${orbitPhases[index] * 100}%`,
              }}
            />
          </div>
        ))}
        <div className="solar-system-sun" aria-hidden="true" />
      </div>
    </figure>
  );
}
