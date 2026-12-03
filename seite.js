// Reicht die Rückkehr von der Bank an die App auf diesem Gerät weiter. Kein Netzzugriff, kein Speichern.
(() => {
  const APP = 'de.hoeltkemeier.finanzen:/rueckkehr';
  const frage = location.search;
  const zurueck = document.getElementById('zurueck');
  const kopieren = document.getElementById('kopieren');
  if (!/[?&](code|error)=/.test(frage) || frage.length > 6000) {
    document.getElementById('titel').textContent = 'Hier gibt es nichts zu tun';
    document.getElementById('text').textContent = 'Diese Seite wird nur nach einer Freigabe bei der Bank gebraucht.';
    return;
  }
  const ziel = APP + frage;
  // Der Code soll weder in der Adresszeile noch im Verlauf stehen bleiben.
  history.replaceState(null, '', location.pathname);
  zurueck.href = ziel;
  zurueck.hidden = false;
  kopieren.hidden = false;
  kopieren.addEventListener('click', () => {
    navigator.clipboard.writeText(ziel).then(() => { document.getElementById('hinweis').hidden = false; }).catch(() => undefined);
  });
  // Gleich versuchen, in die App zu wechseln. Der Browser fragt vorher nach.
  location.href = ziel;
})();
