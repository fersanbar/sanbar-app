import { useState } from "react";
import TorneoCard from "../components/TorneoCard";

export default function Dashboard({ torneos, setTorneos }) {
  const [nombre, setNombre] = useState("");

  const crearTorneo = () => {
    if (!nombre.trim()) return;

    const nuevo = {
      id: nombre.toLowerCase().replace(/\s+/g, "-"),
      nombre,
      equipos: [],
      partidos: [],
    };

    setTorneos([...torneos, nuevo]);
    setNombre("");
  };

  return (
    <div className="container">
      <h1>Torneos</h1>

      {/* INPUT ARRIBA */}
      <input
        type="text"
        placeholder="Nombre del torneo"
        value={nombre}
        onChange={(e) => setNombre(e.target.value)}
        className="input"
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            crearTorneo();
          }
        }}
      />

      {/* BOTÓN JUSTO ABAJO */}
      <button className="button" onClick={crearTorneo}>
        Crear torneo
      </button>

      {/* LISTA */}
      {torneos.map((t) => (
        <TorneoCard key={t.id} torneo={t} />
      ))}
    </div>
  );
}
