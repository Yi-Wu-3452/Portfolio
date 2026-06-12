import React from "react";

function Particle() {
  return (
    <div className="particles" aria-hidden="true">
      {Array.from({ length: 90 }, (_, index) => (
        <span
          className="particle-dot"
          key={index}
          style={{
            "--x": `${(index * 37) % 100}%`,
            "--y": `${(index * 61) % 100}%`,
            "--delay": `${(index % 18) * -0.7}s`,
            "--duration": `${14 + (index % 9)}s`,
            "--size": `${1 + (index % 3)}px`,
          }}
        />
      ))}
    </div>
  );
}

export default Particle;
