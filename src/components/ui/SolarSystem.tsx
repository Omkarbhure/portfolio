const planets = [
  { name: "Mercury", orbitClass: "solar-orbit-mercury", planetClass: "solar-planet-mercury" },
  { name: "Venus", orbitClass: "solar-orbit-venus", planetClass: "solar-planet-venus" },
  { name: "Earth", orbitClass: "solar-orbit-earth", planetClass: "solar-planet-earth" },
  { name: "Mars", orbitClass: "solar-orbit-mars", planetClass: "solar-planet-mars" },
  { name: "Jupiter", orbitClass: "solar-orbit-jupiter", planetClass: "solar-planet-jupiter" },
  { name: "Saturn", orbitClass: "solar-orbit-saturn", planetClass: "solar-planet-saturn" },
  { name: "Uranus", orbitClass: "solar-orbit-uranus", planetClass: "solar-planet-uranus" },
  { name: "Neptune", orbitClass: "solar-orbit-neptune", planetClass: "solar-planet-neptune" },
];

export function SolarSystem() {
  return (
    <figure
      className="solar-system-card order-first flex w-full opacity-0 animate-fade-in-up stagger-2 lg:order-last"
      aria-label="Animated three-dimensional model of the Sun and eight planets"
    >
      <div className="solar-system-scene" aria-hidden="true">
        {planets.map((planet) => (
          <div key={planet.name} className={`solar-orbit ${planet.orbitClass}`}>
            <div className="solar-orbit-track" />
            <span className={`solar-planet ${planet.planetClass}`} />
          </div>
        ))}
        <div className="solar-system-sun" aria-hidden="true" />
      </div>
    </figure>
  );
}
