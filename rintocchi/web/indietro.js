// Il tasto «indietro» del telefono, o il gesto dal bordo: torna alla schermata prima invece di uscire dal gioco.
// Nella cronologia si tiene una piccola scorta di gradini, uno per tocco: il browser salta quelli messi senza un tocco,
// e con la scorta si può tornare indietro più volte di fila. Lo stesso file sta in tutti i giochi.
// dietro(): c'è una schermata a cui tornare? torna(): ci va. intero(): siamo a schermo intero perché l'ha voluto il gioco?
'use strict';
function INDIETRO({ dietro, torna, intero = () => false, salta = () => false }) {
  const SCORTA = 8, qui = () => (history.state && history.state.gradino) | 0;
  let pos = qui(), riavvolge = 0, ultimo = 0;
  const sali = () => { try { history.pushState({ gradino: pos + 1 }, ''); pos++; } catch (e) { /* troppi in poco tempo, o cronologia vietata */ } };
  // Nella prima schermata non resta niente da togliere: da lì «indietro» esce davvero.
  const azzera = () => { if (!pos || riavvolge) return; riavvolge = setTimeout(() => { riavvolge = 0; }, 800); history.go(-pos); };
  const allinea = () => { if (!dietro()) azzera(); else if (pos < SCORTA && !riavvolge) sali(); };
  const vai = () => { ultimo = Date.now(); if (dietro()) torna(); if (!dietro()) azzera(); else if (!pos) sali(); };
  document.addEventListener('click', () => setTimeout(allinea), true);
  addEventListener('popstate', () => {
    const n = qui(), giu = n < pos; pos = n; if (salta()) return;
    if (riavvolge) { clearTimeout(riavvolge); riavvolge = 0; return; } if (giu) vai();
  });
  // Su Android, a schermo intero, il primo «indietro» toglie solo lo schermo intero e non arriva alla pagina: lo si conta lo stesso.
  document.addEventListener('fullscreenchange', () => {
    if (document.fullscreenElement || !/Android/i.test(navigator.userAgent) || !intero()) return;
    setTimeout(() => { if (document.visibilityState === 'visible' && !document.fullscreenElement && Date.now() - ultimo > 600) vai(); }, 200);
  });
}
