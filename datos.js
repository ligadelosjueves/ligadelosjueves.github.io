// ============================================================
//  DATOS DE LA LIGA — lo único que se edita cada semana.
//  Agrega la jornada nueva al final de JORNADAS y listo:
//  la tabla, el goleo, las tarjetas y los castigados se calculan solos.
// ============================================================
const LIGA = {
  nombre: "Liga de los Jueves",
  temporada: "Otoño 2026",
  puntos: { victoria: 3, empate: 1, derrota: 0 }
};

const EQUIPOS = {
  MIL: { nombre: "Millonarios LP",         logo: "millonarios.jpg" },
  LEN: { nombre: "Leñeros",                logo: "leneros.jpg" },
  BAC: { nombre: "Bacachondos",            logo: "bacachondos.jpg" },
  LQN: { nombre: "Lo Que Nos Convenga FC", logo: "lqnc.jpg" },
  REF: { nombre: "Reffinos",               logo: "reffinos.jpg" }
};

// goles: [equipo, "#dorsal Nombre", cantidad]
// amarillas / rojas: [equipo, "#dorsal Nombre"]
const JORNADAS = [
  { num: "1", fecha: "2026-10-22", descansa: "BAC", partidos: [
    { cancha: 1, local: "MIL", visita: "REF", gl: 3, gv: 0,
      goles: [], amarillas: [["MIL", "Rodríguez Deras Marco Claudio"]], rojas: [] },
    { cancha: 2, local: "LEN", visita: "LQN", gl: 4, gv: 1,
      goles: [],
      amarillas: [["LEN", "Nozully Yunue Ulloa Del Hoyo"], ["LEN", "Rodríguez Teodoro Luis Alberto"], ["LEN", "Zepeda Villalobos Diego Emmanuel"]],
      rojas: [["LEN", "Zepeda Villalobos Diego Emmanuel"]] }
  ]},
  { num: "2", fecha: "2026-10-29", descansa: "LQN", partidos: [
    { cancha: 1, local: "BAC", visita: "MIL", gl: 1, gv: 1,
      goles: [["BAC", "#11 Armando Galeana", 1], ["MIL", "#2 Taver", 1]],
      amarillas: [["BAC", "#7 Axelle"], ["BAC", "#99 Castañón"], ["BAC", "#30 Vilchis"], ["BAC", "#26 Uriel"], ["BAC", "#1 Toledano"]],
      rojas: [["BAC", "#22 Fernando Bruja"], ["MIL", "#33 Abel"]] },
    { cancha: 2, local: "REF", visita: "LEN", gl: 0, gv: 1,
      goles: [["LEN", "#69 Gabo", 1]],
      amarillas: [["REF", "#12 Barbara"], ["LEN", "#69 Gabo"], ["LEN", "#7 Darién"]], rojas: [] }
  ]},
  // Jornadas 3 y 4: no llegaron las imágenes. Los marcadores salen de restar
  // las jornadas 1, 2 y 5 a la tabla oficial de la jornada 5 (cuadran los 5 equipos).
  { num: "3 y 4", fecha: null, sinDetalle: true, partidos: [
    { cancha: null, local: "MIL", visita: "LEN", gl: 3, gv: 1, goles: [], amarillas: [], rojas: [] },
    { cancha: null, local: "BAC", visita: "LQN", gl: 2, gv: 1, goles: [], amarillas: [], rojas: [] },
    { cancha: null, local: "LEN", visita: "BAC", gl: 6, gv: 2, goles: [], amarillas: [], rojas: [] },
    { cancha: null, local: "LQN", visita: "REF", gl: 10, gv: 2, goles: [], amarillas: [], rojas: [] }
  ]},
  { num: "5", fecha: "2026-11-19", descansa: "LEN", partidos: [
    { cancha: 1, local: "BAC", visita: "REF", gl: 2, gv: 0,
      goles: [["BAC", "#11 Armando Galeana", 1], ["BAC", "#27 Felipe Villafuerte", 1]],
      amarillas: [["BAC", "#22 Fernando Santiago"], ["BAC", "#19 Mar Rodríguez"]],
      rojas: [["BAC", "#30 Vilchis"]] },
    { cancha: 2, local: "MIL", visita: "LQN", gl: 6, gv: 4,
      goles: [["MIL", "#10 Marcos Acosta", 1], ["MIL", "#7 Aletia", 1], ["MIL", "#8 Alexis Hernández", 4],
              ["LQN", "#18 Ricardo Ruiz", 1], ["LQN", "#92 Francisco Bahena", 2], ["LQN", "#22 Aldair Mejía", 1]],
      amarillas: [], rojas: [] }
  ]}
];
