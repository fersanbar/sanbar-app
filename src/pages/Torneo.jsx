import { useParams } from "react-router-dom";
import { useState } from "react";
import { generarPartidos } from "../utils/generarPartidos";
import { generarTabla } from "../utils/generarTabla";

export default function Torneo({ torneos, setTorneos }) {
  const { id } = useParams();

  // 🔹 Buscar torneo
  const torneo = torneos.find((t) => t.id === id);

  // 🔹 Estado local
  const [nombreEquipo, setNombreEquipo] = useState("");

  // 🔹 Validación (ANTES de usar torneo)
  if (!torneo) return <p>No existe torneo</p>;

  // 🔹 Tabla (ya seguro)
  const tabla = generarTabla(torneo.equipos || [], torneo.partidos || []);

  // 🔹 Agregar equipo
  const agregarEquipo = () => {
    if (!nombreEquipo.trim()) return;

    const nuevoEquipo = {
      id: Date.now(),
      nombre: nombreEquipo,
    };

    const nuevosTorneos = torneos.map((t) => {
      if (t.id === id) {
        return {
          ...t,
          equipos: [...t.equipos, nuevoEquipo],
        };
      }
      return t;
    });

    setTorneos(nuevosTorneos);
    setNombreEquipo("");
  };

  // 🔹 Generar partidos
  const crearPartidos = () => {
    if ((torneo.equipos || []).length < 2) return;
    if ((torneo.partidos || []).length > 0) return; // evitar duplicados

    const nuevosPartidos = generarPartidos(torneo.equipos);

    const nuevosTorneos = torneos.map((t) => {
      if (t.id === id) {
        return {
          ...t,
          partidos: nuevosPartidos,
        };
      }
      return t;
    });

    setTorneos(nuevosTorneos);
  };

  // 🔹 Actualizar resultados
  const actualizarResultado = (partidoId, campo, valor) => {
    const nuevosTorneos = torneos.map((t) => {
      if (t.id !== id) return t;

      const nuevosPartidos = (t.partidos || []).map((p) => {
        if (p.id !== partidoId) return p;

        return {
          ...p,
          [campo]: valor === "" ? null : Number(valor),
        };
      });

      return {
        ...t,
        partidos: nuevosPartidos,
      };
    });

    setTorneos(nuevosTorneos);
  };

  return (
    <div className="container">
      <h1>{torneo.nombre}</h1>

      <button
        className="button"
        onClick={() => {
          navigator.clipboard.writeText(
            `${window.location.origin}/public/${torneo.id}`,
          );
          alert("Link copiado");
        }}
      >
        Copiar link público
      </button>

      {/* ================= EQUIPOS ================= */}
      <h2>Equipos</h2>

      <input
        type="text"
        className="input"
        placeholder="Nombre del equipo"
        value={nombreEquipo}
        onChange={(e) => setNombreEquipo(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") agregarEquipo();
        }}
      />

      <button
        className="button"
        onClick={agregarEquipo}
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            agregarEquipo();
          }
        }}
      >
        Agregar equipo
      </button>

      {(torneo.equipos || []).map((eq) => (
        <div key={eq.id} className="card">
          {eq.nombre}
        </div>
      ))}

      {/* ================= PARTIDOS ================= */}
      <button
        className="button"
        onClick={crearPartidos}
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            crearPartidos();
          }
        }}
      >
        Generar partidos
      </button>

      <h2>Partidos</h2>

      {(torneo.partidos || []).map((p) => (
        <div key={p.id} className="card">
          <span>{p.local.nombre}</span>
          <input
            type="number"
            className="input"
            style={{
              width: "60px",
              display: "inline-block",
              margin: "0 5px",
            }}
            value={p.golesLocal ?? ""}
            onChange={(e) =>
              actualizarResultado(p.id, "golesLocal", e.target.value)
            }
          />
          vs
          <input
            type="number"
            className="input"
            style={{
              width: "60px",
              display: "inline-block",
              margin: "0 5px",
            }}
            value={p.golesVisitante ?? ""}
            onChange={(e) =>
              actualizarResultado(p.id, "golesVisitante", e.target.value)
            }
          />
          <span>{p.visitante.nombre}</span>
        </div>
      ))}

      {/* ================= TABLA ================= */}
      <h2>Tabla</h2>

      <table style={{ width: "100%", marginTop: "10px" }}>
        <thead>
          <tr>
            <th>Equipo</th>
            <th>Pts</th>
            <th>PJ</th>
            <th>GF</th>
            <th>GC</th>
          </tr>
        </thead>
        <tbody>
          {tabla.map((e) => (
            <tr key={e.id}>
              <td>{e.nombre}</td>
              <td>{e.puntos}</td>
              <td>{e.pj}</td>
              <td>{e.gf}</td>
              <td>{e.gc}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
