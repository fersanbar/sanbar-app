export function generarTabla(equipos, partidos) {
  const tabla = equipos.map((e) => ({
    ...e,
    pj: 0,
    pg: 0,
    pe: 0,
    pp: 0,
    gf: 0,
    gc: 0,
    puntos: 0,
  }));

  partidos.forEach((p) => {
    if (p.golesLocal == null || p.golesVisitante == null) return;

    const local = tabla.find(e => e.id === p.local.id);
    const visitante = tabla.find(e => e.id === p.visitante.id);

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