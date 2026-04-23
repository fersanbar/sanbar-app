export function generarTabla(equipos, partidos) {
  const tabla = equipos.map((equipo) => ({
    ...equipo,
    puntos: 0,
    gf: 0,
    gc: 0,
    pj: 0,
    pg: 0,
    pe: 0,
    pp: 0,
  }));

  partidos.forEach((p) => {
    const local = tabla.find(e => e.id === p.local);
    const visitante = tabla.find(e => e.id === p.visitante);

    if (p.golesLocal == null) return;

    local.pj++;
    visitante.pj++;

    local.gf += p.golesLocal;
    local.gc += p.golesVisitante;

    visitante.gf += p.golesVisitante;
    visitante.gc += p.golesLocal;

    if (p.golesLocal > p.golesVisitante) {
      local.pg++;
      local.puntos += 3;
      visitante.pp++;
    } else if (p.golesLocal < p.golesVisitante) {
      visitante.pg++;
      visitante.puntos += 3;
      local.pp++;
    } else {
      local.pe++;
      visitante.pe++;
      local.puntos += 1;
      visitante.puntos += 1;
    }
  });

  return tabla.sort((a, b) => b.puntos - a.puntos);
}