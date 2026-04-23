import { useParams } from "react-router-dom";
import { generarTabla } from "../utils/generarTabla";

export default function TorneoPublico({ torneos }) {
  const { id } = useParams();

  const torneo = torneos.find(t => t.id === id);

  if (!torneo) return <p>Torneo no encontrado</p>;

  const tabla = generarTabla(
    torneo.equipos || [],
    torneo.partidos || []
  );

  return (
    <div className="container">
      <h1>{torneo.nombre}</h1>

      <h2>Tabla</h2>

      <table style={{ width: "100%" }}>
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

      <h2>Partidos</h2>

      {(torneo.partidos || []).map((p) => (
        <div key={p.id} className="card">
          {p.local.nombre} {p.golesLocal ?? "-"} vs{" "}
          {p.golesVisitante ?? "-"} {p.visitante.nombre}
        </div>
      ))}
    </div>
  );
}