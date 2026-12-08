"use client";

export default function TiltCard({ children, className = "" }) {
  function onMove(event) {
    const node = event.currentTarget;
    const rect = node.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    node.style.setProperty("--ry", `${px * 7}deg`);
    node.style.setProperty("--rx", `${py * -7}deg`);
  }

  function onLeave(event) {
    const node = event.currentTarget;
    node.style.setProperty("--ry", "0deg");
    node.style.setProperty("--rx", "0deg");
  }

  return (
    <div
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className={`tilt ${className}`}
    >
      {children}
    </div>
  );
}
