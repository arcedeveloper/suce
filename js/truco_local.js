// =====================================================================
// truco_local.js — Truco de PRÁCTICA contra la casa. Todo pasa en tu navegador:
// no se juegan fichas, no se guarda nada en el servidor y no cambia tu resultado.
// Usa las mismas reglas que el Truco 1 contra 1 del servidor (mazo español de 40, a 15 puntos, sin flor)
// y devuelve el estado con la misma forma que `truco_estado`, así la pantalla es la misma.
// Tú sos "c" (creador) y la casa es "o".
// =====================================================================
const TrucoLocal = (() => {
  const otro = (w) => (w === "c" ? "o" : "c");
  const fuerza = (c) => {
    const n = c % 100;
    if (c === 1) return 14; if (c === 101) return 13; if (c === 7) return 12; if (c === 207) return 11;
    if (n === 3) return 10; if (n === 2) return 9; if (n === 1) return 8;
    if (n === 12) return 7; if (n === 11) return 6; if (n === 10) return 5;
    if (n === 7) return 4; if (n === 6) return 3; if (n === 5) return 2; return 1;
  };
  const envidoValor = (cs) => {
    const v = cs.map((x) => (x % 100 >= 10 ? 0 : x % 100));
    let mejor = Math.max(...v);
    for (let i = 0; i < 2; i++) for (let j = i + 1; j < 3; j++) {
      if (Math.floor(cs[i] / 100) === Math.floor(cs[j] / 100)) mejor = Math.max(mejor, 20 + v[i] + v[j]);
    }
    return mejor;
  };
  const valorNivel = (n) => (n === 0 ? 1 : n);

  function nueva(usuario) {
    const s = { usuario: usuario || "Vos", estado: "jugando", puntos: { c: 0, o: 0 }, mano: Math.random() < 0.5 ? "c" : "o", mano_n: 0,
      orig_c: [], orig_o: [], cartas_c: [], cartas_o: [], jug_c: [], jug_o: [], bazas: [], turno: "c", nivel: 0, truco_ult: null,
      pend: null, envido_ok: false, log: [], ganador: null, motivo_fin: null, ult_mov: Date.now() };
    repartir(s);
    log(s, "Empieza la práctica. Mano: " + nombre(s, s.mano));
    return s;
  }
  const nombre = (s, w) => (w === "c" ? s.usuario : "La casa");
  function log(s, msg) { s.log.push(msg); if (s.log.length > 10) s.log = s.log.slice(-10); }
  function repartir(s) {
    const mz = [];
    for (let p = 0; p < 4; p++) for (const n of [1, 2, 3, 4, 5, 6, 7, 10, 11, 12]) mz.push(p * 100 + n);
    for (let i = mz.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [mz[i], mz[j]] = [mz[j], mz[i]]; }
    s.orig_c = mz.slice(0, 3); s.orig_o = mz.slice(3, 6); s.cartas_c = s.orig_c.slice(); s.cartas_o = s.orig_o.slice();
    s.jug_c = []; s.jug_o = []; s.bazas = []; s.nivel = 0; s.truco_ult = null; s.pend = null; s.envido_ok = false;
    s.turno = s.mano; s.mano_n += 1; s.ult_mov = Date.now();
  }
  function fin(s, w, motivo) {
    s.estado = "terminada"; s.ganador = w; s.motivo_fin = motivo; s.pend = null;
    log(s, nombre(s, w) + " ganó la partida");
  }
  function sumar(s, w, pts, finDeMano) {
    s.puntos[w] = Math.min(15, s.puntos[w] + pts);
    if (s.puntos.c >= 15) { fin(s, "c", "puntos"); return; }
    if (s.puntos.o >= 15) { fin(s, "o", "puntos"); return; }
    if (finDeMano) { s.mano = otro(s.mano); repartir(s); }
  }
  function ganarMano(s, w, pts, motivo) {
    log(s, nombre(s, w) + " ganó la mano (+" + pts + ") " + motivo);
    sumar(s, w, pts, true);
  }
  function resolverBaza(s) {
    const k = s.jug_c.length, fc = fuerza(s.jug_c[k - 1]), fo = fuerza(s.jug_o[k - 1]);
    const w = fc > fo ? "c" : fo > fc ? "o" : "p";
    s.bazas.push(w);
    const b = s.bazas; let hw = null;
    if (k === 2) {
      if (b[0] !== "p" && b[0] === b[1]) hw = b[0];
      else if (b[0] === "p" && b[1] !== "p") hw = b[1];
      else if (b[0] !== "p" && b[1] === "p") hw = b[0];
    } else if (k >= 3) {
      hw = b[2] !== "p" ? b[2] : b[0] !== "p" ? b[0] : s.mano;
    }
    if (hw) { ganarMano(s, hw, valorNivel(s.nivel), "por cartas"); return; }
    s.turno = w === "p" ? s.mano : w;
  }
  const exigirJugando = (s) => { if (s.estado !== "jugando") throw new Error("No estás jugando en esa mesa"); };

  function jugarCarta(s, yo, carta) {
    exigirJugando(s);
    if (s.pend) throw new Error("Primero hay que responder el canto");
    if (s.turno !== yo) throw new Error("No es tu turno");
    const mias = yo === "c" ? s.cartas_c : s.cartas_o;
    if (!mias.includes(carta)) throw new Error("Esa carta no está en tu mano");
    const resto = mias.filter((x) => x !== carta);
    if (yo === "c") { s.cartas_c = resto; s.jug_c.push(carta); } else { s.cartas_o = resto; s.jug_o.push(carta); }
    s.ult_mov = Date.now();
    if (s.jug_c.length === s.jug_o.length) resolverBaza(s); else s.turno = otro(yo);
  }
  function cantar(s, yo, canto) {
    exigirJugando(s);
    if (["envido", "real_envido", "falta_envido"].includes(canto)) {
      if (s.pend || s.turno !== yo) throw new Error("Ahora no podés cantar eso");
      const misJug = (yo === "c" ? s.jug_c : s.jug_o).length;
      if (s.envido_ok || s.nivel > 0 || s.bazas.length > 0 || misJug > 0) throw new Error("El envido solo se canta antes de tu primera carta");
      s.pend = { tipo: canto, de: yo };
      log(s, nombre(s, yo) + ": ¡" + (canto === "envido" ? "Envido" : canto === "real_envido" ? "Real envido" : "Falta envido") + "!");
    } else if (["truco", "retruco", "vale_cuatro"].includes(canto)) {
      let sig = { 0: "truco", 2: "retruco", 3: "vale_cuatro" }[s.nivel] || null;
      if (s.pend) {
        if (!["truco", "retruco"].includes(s.pend.tipo) || s.pend.de === yo) throw new Error("Ahora no podés cantar eso");
        s.nivel = s.pend.tipo === "truco" ? 2 : 3; s.truco_ult = s.pend.de;
        sig = s.nivel === 2 ? "retruco" : "vale_cuatro";
      } else if (s.turno !== yo || !sig || s.truco_ult === yo) throw new Error("Ahora no podés cantar eso");
      if (sig !== canto) throw new Error("Ahora corresponde cantar " + sig);
      s.pend = { tipo: canto, de: yo };
      log(s, nombre(s, yo) + ": ¡" + (canto === "truco" ? "Truco" : canto === "retruco" ? "Retruco" : "Vale cuatro") + "!");
    } else throw new Error("Canto inválido");
    s.ult_mov = Date.now();
  }
  function responder(s, yo, quiero) {
    exigirJugando(s);
    if (!s.pend || s.pend.de === yo) throw new Error("No hay nada para responder");
    const tipo = s.pend.tipo, de = s.pend.de; s.ult_mov = Date.now();
    if (["envido", "real_envido", "falta_envido"].includes(tipo)) {
      s.pend = null; s.envido_ok = true;
      if (!quiero) { log(s, nombre(s, yo) + ": no quiero (+1 para " + nombre(s, de) + ")"); sumar(s, de, 1, false); }
      else {
        const ec = envidoValor(s.orig_c), eo = envidoValor(s.orig_o);
        const w = ec > eo ? "c" : eo > ec ? "o" : s.mano;
        const lider = Math.max(s.puntos.c, s.puntos.o);
        const pts = tipo === "envido" ? 2 : tipo === "real_envido" ? 3 : 15 - lider;
        log(s, "Envido: " + nombre(s, "c") + " " + ec + " · " + nombre(s, "o") + " " + eo + " → gana " + nombre(s, w) + " (+" + pts + ")");
        sumar(s, w, pts, false);
      }
    } else if (quiero) {
      s.nivel = tipo === "truco" ? 2 : tipo === "retruco" ? 3 : 4; s.truco_ult = de; s.pend = null;
      log(s, nombre(s, yo) + ": ¡Quiero!");
    } else {
      const pts = tipo === "truco" ? 1 : tipo === "retruco" ? 2 : 3;
      s.pend = null; log(s, nombre(s, yo) + ": no quiero");
      ganarMano(s, de, pts, "porque no quisieron");
    }
  }
  function mazo(s, yo) {
    exigirJugando(s);
    if (s.pend || s.turno !== yo) throw new Error("Ahora no podés irte al mazo");
    log(s, nombre(s, yo) + " se fue al mazo");
    ganarMano(s, otro(yo), valorNivel(s.nivel), "porque se fue al mazo");
  }
  function rendirse(s, yo) { exigirJugando(s); fin(s, otro(yo), "rendicion"); }

  // ---------------------------------------------------------------- La casa (rival automático)
  // Juega "parejo": no hace trampa (no mira tus cartas), canta con buenas manos y a veces se tira un farol.
  function decidirCasa(s) {
    if (s.estado !== "jugando") return null;
    const quien = s.pend ? otro(s.pend.de) : s.turno;
    if (quien !== "o") return null;
    const mano = s.cartas_o, f = mano.map(fuerza), mejor = Math.max(...f), fuertes = f.filter((x) => x >= 10).length;
    const azar = Math.random();
    if (s.pend) {
      const tipo = s.pend.tipo;
      if (["envido", "real_envido", "falta_envido"].includes(tipo)) {
        const ev = envidoValor(s.orig_o), umbral = tipo === "envido" ? 25 : tipo === "real_envido" ? 27 : 29;
        return { fn: "responder", quiero: ev >= umbral || azar < 0.15 };
      }
      const quiero = mejor >= 11 || fuertes >= 2 || (mejor >= 9 && azar < 0.5) || azar < 0.15;
      if (quiero && tipo !== "vale_cuatro" && mejor >= 13 && Math.random() < 0.4) return { fn: "cantar", canto: tipo === "truco" ? "retruco" : "vale_cuatro" };
      return { fn: "responder", quiero };
    }
    const puedeEnvido = !s.envido_ok && s.nivel === 0 && s.bazas.length === 0 && s.jug_o.length === 0;
    if (puedeEnvido) {
      const ev = envidoValor(s.orig_o);
      if (ev >= 28 && azar < 0.65) return { fn: "cantar", canto: ev >= 31 && Math.random() < 0.4 ? "real_envido" : "envido" };
      if (ev >= 24 && azar < 0.12) return { fn: "cantar", canto: "envido" };
    }
    const sig = { 0: "truco", 2: "retruco", 3: "vale_cuatro" }[s.nivel];
    if (sig && s.truco_ult !== "o") {
      const p = mejor >= 13 ? 0.4 : mejor >= 11 ? 0.22 : 0.05;
      if (Math.random() < p) return { fn: "cantar", canto: sig };
    }
    const orden = mano.slice().sort((a, b) => fuerza(a) - fuerza(b));
    if (s.jug_c.length > s.jug_o.length) {
      const rival = fuerza(s.jug_c[s.jug_c.length - 1]);
      const gana = orden.find((c) => fuerza(c) > rival);
      return { fn: "jugar", carta: gana !== undefined ? gana : orden[0] };
    }
    if (s.bazas.length === 0) return { fn: "jugar", carta: mejor >= 12 && Math.random() < 0.5 ? orden[orden.length - 1] : orden[Math.floor(orden.length / 2)] };
    return { fn: "jugar", carta: orden[orden.length - 1] };
  }
  function moverCasa(s) {
    const d = decidirCasa(s); if (!d) return false;
    if (d.fn === "jugar") jugarCarta(s, "o", d.carta);
    else if (d.fn === "cantar") cantar(s, "o", d.canto);
    else responder(s, "o", d.quiero);
    return true;
  }

  function vista(s) {
    const yo = "c";
    const mi_turno = s.estado === "jugando" && !s.pend && s.turno === yo;
    const resp = s.estado === "jugando" && s.pend && s.pend.de !== yo ? s.pend.tipo : null;
    const sig = { 0: "truco", 2: "retruco", 3: "vale_cuatro" }[s.nivel] || null;
    const misJug = s.jug_c.length;
    return {
      mesa: "practica", estado: s.estado, apuesta: 0, yo, motivo_fin: s.motivo_fin, ganador: s.ganador, practica: true,
      creador: s.usuario, oponente: "La casa", puntos: { c: s.puntos.c, o: s.puntos.o }, mano: s.mano, turno: s.turno, nivel: s.nivel,
      mis_cartas: s.cartas_c.slice(), cartas_rival: s.cartas_o.length, jug_c: s.jug_c.slice(), jug_o: s.jug_o.slice(), bazas: s.bazas.slice(),
      mi_envido: s.estado === "jugando" ? envidoValor(s.orig_c) : null,
      pend: s.pend, debo_responder: resp, esperando_respuesta: s.estado === "jugando" && !!s.pend && s.pend.de === yo,
      log: s.log.slice(), segundos_restantes: null,
      puede: {
        jugar: mi_turno,
        envido: mi_turno && !s.envido_ok && s.nivel === 0 && s.bazas.length === 0 && misJug === 0,
        truco: mi_turno && sig && s.truco_ult !== yo ? sig : null,
        subir: resp === "truco" ? "retruco" : resp === "retruco" ? "vale_cuatro" : null,
        mazo: mi_turno
      }
    };
  }

  // Interfaz con la misma forma que las funciones del servidor (así la pantalla no distingue)
  const PAUSA_CASA = 1100;   // la casa "piensa" un poco antes de jugar
  function rpc(s, fn, a = {}) {
    if (fn === "truco_estado") {
      if (s.estado === "jugando" && Date.now() - s.ult_mov >= PAUSA_CASA) { try { moverCasa(s); s.ult_mov = Date.now(); } catch (e) { /* jugada inválida: no hace nada */ } }
      return vista(s);
    }
    if (fn === "truco_jugar_carta") jugarCarta(s, "c", a.p_carta);
    else if (fn === "truco_cantar") cantar(s, "c", a.p_canto);
    else if (fn === "truco_responder") responder(s, "c", !!a.p_quiero);
    else if (fn === "truco_mazo") mazo(s, "c");
    else if (fn === "truco_rendirse") rendirse(s, "c");
    else throw new Error("Función no disponible en la práctica");
    return { ok: true };
  }
  return { nueva, rpc, vista, moverCasa, decidirCasa, jugarCarta, cantar, responder, mazo, rendirse, fuerza, envidoValor };
})();
if (typeof module !== "undefined") module.exports = TrucoLocal;
