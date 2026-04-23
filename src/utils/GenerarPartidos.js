export function generarPartidos(equipos) {
  const partidos = [];

  for (let i = 0; i < equipos.length; i++) {
    for (let j = i + 1; j < equipos.length; j++) {
      partidos.push({
        id: `${equipos[i].id}-${equipos[j].id}`,
        local: equipos[i],
        visitante: equipos[j],
        golesLocal: null,
        golesVisitante: null
      });
    }
  }

  return partidos;
}